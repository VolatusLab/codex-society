import Image from "next/image";

import { CONTATO } from "../conteudo";
import emblema from "../../public/codex-society.png";

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-fundo/80 backdrop-blur-md">
      <nav
        aria-label="Principal"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
      >
        <a href="#inicio" className="flex items-center gap-3">
          <Image
            src={emblema}
            alt=""
            width={32}
            height={32}
            className="mascara-circular"
            priority
          />
          <span className="font-display text-lg tracking-wide whitespace-nowrap text-texto">
            Codex Society
          </span>
        </a>

        <div className="hidden items-center gap-8 sm:flex">
          <a
            href="#manifesto"
            className="text-sm text-texto-suave transition-colors hover:text-bronze-claro"
          >
            Manifesto
          </a>
          <a
            href="#areas"
            className="text-sm text-texto-suave transition-colors hover:text-bronze-claro"
          >
            Áreas
          </a>
        </div>

        {/* A 360px o rótulo completo quebra em duas linhas e amassa a barra. */}
        <a
          href={`mailto:${CONTATO}`}
          className="botao-secundario whitespace-nowrap"
        >
          <span className="sm:hidden">Convite</span>
          <span className="hidden sm:inline">Acesso por convite</span>
        </a>
      </nav>
    </header>
  );
}
