import { CONTATO } from "../conteudo";

const ANO = 2026;

export function Rodape() {
  return (
    <footer className="px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <p className="font-display text-lg tracking-wide text-texto-suave">
          Codex Society
        </p>

        <p className="text-xs text-texto-tenue">
          © {ANO} Codex Society — VolatusLab. Todos os direitos reservados.
        </p>

        <a
          href={`mailto:${CONTATO}`}
          className="font-mono text-xs text-texto-tenue transition-colors hover:text-bronze-claro"
        >
          {CONTATO}
        </a>
      </div>
    </footer>
  );
}
