// Prepara a pasta isolada de uma rodada: um jogo, um modelo, sem ver o trabalho dos outros.
// Uso: bun preparar <jogo> <modelo> [--esforco max] [--ambiente "T3 Code + Claude Code"] [--destino PASTA]
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { parseArgs } from "node:util";

export const RAIZ = resolve(import.meta.dir, "..");

export interface Rodada {
  jogo: string;
  modelo: string;
  /** Versão dos pedidos, gravada no resultado para só comparar o que foi pedido igual. */
  bench: string;
  esforco?: string;
  ambiente?: string;
  destino?: string;
}

export function listarJogos(): string[] {
  return readdirSync(join(RAIZ, "jogos")).sort();
}

export function acharJogo(busca: string): string {
  const achados = listarJogos().filter((j) => j === busca || j.startsWith(`${busca}-`) || j.slice(3) === busca);
  const [jogo] = achados;
  if (!jogo || achados.length > 1) {
    throw new Error(`Jogo "${busca}" não encontrado. Opções:\n  ${listarJogos().join("\n  ")}`);
  }
  return jogo;
}

export function montarPrompt(jogo: string): string {
  const pedido = readFileSync(join(RAIZ, "jogos", jogo, "PEDIDO.md"), "utf8").trim();
  const contrato = readFileSync(join(RAIZ, "CONTRATO.md"), "utf8").trim();
  return `${pedido}\n\n---\n\n${contrato}\n`;
}

function git(pasta: string, ...args: string[]): string {
  const r = Bun.spawnSync(["git", "-C", pasta, ...args]);
  if (r.exitCode !== 0) throw new Error(`git ${args.join(" ")}: ${r.stderr.toString().trim()}`);
  return r.stdout.toString().trim();
}

export function versaoDosPedidos(): string {
  const pendente = git(RAIZ, "status", "--porcelain", "--", "CONTRATO.md", "jogos");
  if (pendente) throw new Error(`Há pedidos alterados sem commit, e o resultado não teria versão:\n${pendente}`);
  return git(RAIZ, "rev-parse", "--short", "HEAD");
}

export function preparar(rodada: Rodada): string {
  if (!/^[a-z0-9][a-z0-9-]*$/.test(rodada.modelo)) {
    throw new Error(`Modelo "${rodada.modelo}": use letras minúsculas, números e hífen, como opus-5-6.`);
  }
  const jogo = acharJogo(rodada.jogo);
  const pasta = resolve(rodada.destino ?? join(RAIZ, "..", `xqc-${jogo.slice(3)}-${rodada.modelo}`));
  if (existsSync(pasta) && readdirSync(pasta).length > 0) {
    throw new Error(`${pasta} já existe e não está vazia. Nada foi alterado.`);
  }

  mkdirSync(pasta, { recursive: true });
  writeFileSync(join(pasta, "PROMPT.md"), montarPrompt(jogo));
  cpSync(join(RAIZ, "jogos", jogo, "fotos"), join(pasta, "fotos"), { recursive: true });

  const maquina = join(RAIZ, "maquina.md");
  const detalhes = existsSync(maquina) ? readFileSync(maquina, "utf8") : "# Esta máquina\n\nSem detalhes extras.\n";
  writeFileSync(join(pasta, "MAQUINA.md"), detalhes);
  writeFileSync(join(pasta, ".gitignore"), "/target/\n/MAQUINA.md\n/midia/vitrine.mp4\n");

  const entrega = {
    jogo,
    modelo: rodada.modelo,
    esforco: rodada.esforco ?? null,
    ambiente: rodada.ambiente ?? null,
    bench: rodada.bench,
    inicio: null,
    fim: null,
    tokens: null,
    skills: [],
    subagentes: null,
    fps_medio: null,
    fps_1pct: null,
    memoria_mb: null,
    linhas_rust: null,
    feito: [],
    faltou: [],
  };
  writeFileSync(join(pasta, "entrega.json"), `${JSON.stringify(entrega, null, 2)}\n`);
  git(pasta, "init", "--quiet");
  return pasta;
}

if (import.meta.main) {
  try {
    const { values, positionals } = parseArgs({
      args: Bun.argv.slice(2),
      allowPositionals: true,
      options: { esforco: { type: "string" }, ambiente: { type: "string" }, destino: { type: "string" } },
    });
    const [jogo, modelo] = positionals;
    if (!jogo || !modelo) {
      throw new Error(`Uso: bun preparar <jogo> <modelo> [--esforco max]\nJogos:\n  ${listarJogos().join("\n  ")}`);
    }
    const pasta = preparar({ jogo, modelo, bench: versaoDosPedidos(), ...values });
    console.log(`Pasta pronta: ${pasta}`);
    console.log(`Abra "${basename(pasta)}" como projeto, escolha o modelo e envie:\n`);
    console.log("Leia PROMPT.md e MAQUINA.md inteiros, abra cada imagem de fotos/ e faça o que o pedido diz, até o fim.");
  } catch (erro) {
    console.error(erro instanceof Error ? erro.message : erro);
    process.exit(1);
  }
}
