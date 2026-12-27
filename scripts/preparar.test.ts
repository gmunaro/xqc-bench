import { afterAll, describe, expect, test } from "bun:test";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { RAIZ, acharJogo, listarJogos, montarPrompt, preparar } from "./preparar";

const SECOES = [
  "## O pedido",
  "## As fotos",
  "## O todo",
  "## Precisa funcionar",
  "## Onde esse tipo de jogo quebra",
  "## Você decide",
];
const temporaria = mkdtempSync(join(tmpdir(), "xqc-bench-"));
afterAll(() => rmSync(temporaria, { recursive: true, force: true }));

function fotosDe(jogo: string): string[] {
  return readdirSync(join(RAIZ, "jogos", jogo, "fotos")).sort();
}

describe.each(listarJogos())("%s", (jogo) => {
  const pedido = readFileSync(join(RAIZ, "jogos", jogo, "PEDIDO.md"), "utf8");

  test("tem as seções na ordem e seis itens obrigatórios", () => {
    const posicoes = SECOES.map((s) => pedido.indexOf(`\n${s}\n`));
    expect(posicoes.every((p) => p > 0)).toBe(true);
    expect(posicoes).toEqual([...posicoes].sort((a, b) => a - b));
    expect(pedido.match(/^\d\. /gm)?.length).toBe(6);
  });

  test("cita e credita exatamente as fotos que existem", () => {
    const creditos = readFileSync(join(RAIZ, "CREDITOS.md"), "utf8");
    const fotos = fotosDe(jogo);
    const citadas = [...pedido.matchAll(/^- `(.+?\.jpg)`/gm)].map((m) => m[1]);
    expect(fotos.length).toBeGreaterThanOrEqual(2);
    expect(citadas.sort()).toEqual(fotos);
    for (const foto of fotos) expect(creditos).toContain(`jogos/${jogo}/fotos/${foto}`);
  });
});

describe("preparar", () => {
  test("aceita o número, o nome e a pasta do jogo", () => {
    for (const busca of ["02", "cheese-wheel", "02-cheese-wheel"]) expect(acharJogo(busca)).toBe("02-cheese-wheel");
    expect(() => acharJogo("0")).toThrow("não encontrado");
  });

  test("cria uma pasta isolada, completa e sem expor os detalhes da máquina", () => {
    const destino = join(temporaria, "rodada");
    const pasta = preparar({ jogo: "02", modelo: "opus-5-6", bench: "abc1234", esforco: "max", destino });

    expect(readFileSync(join(pasta, "PROMPT.md"), "utf8")).toBe(montarPrompt("02-cheese-wheel"));
    expect(readdirSync(join(pasta, "fotos")).sort()).toEqual(fotosDe("02-cheese-wheel"));
    const entrega: unknown = JSON.parse(readFileSync(join(pasta, "entrega.json"), "utf8"));
    expect(entrega).toMatchObject({ jogo: "02-cheese-wheel", modelo: "opus-5-6", bench: "abc1234", esforco: "max", fps_medio: null });

    const git = Bun.spawnSync(["git", "-C", pasta, "status", "--porcelain", "--untracked-files=all"]);
    const visiveis = git.stdout.toString();
    expect(visiveis).toContain("PROMPT.md");
    expect(visiveis).not.toContain("MAQUINA.md");
    expect(existsSync(join(pasta, "MAQUINA.md"))).toBe(true);
  });

  test("não mexe em pasta que já tem arquivos", () => {
    const destino = mkdtempSync(join(temporaria, "ocupada-"));
    writeFileSync(join(destino, "meu.txt"), "não apague");
    expect(() => preparar({ jogo: "02", modelo: "opus-5-6", bench: "abc1234", destino })).toThrow("não está vazia");
    expect(readdirSync(destino)).toEqual(["meu.txt"]);
  });

  test("recusa nome de modelo que não serve para repositório", () => {
    expect(() => preparar({ jogo: "02", modelo: "Opus 5.6", bench: "abc1234" })).toThrow("letras minúsculas");
  });
});
