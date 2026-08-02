import Image from "next/image";

import { CONTATO } from "../conteudo";
import emblema from "../../public/codex-society.png";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden px-6 pt-40 pb-28 sm:pt-48 sm:pb-36"
    >
      {/*
        O emblema é um render sem canal alfa: o fundo preto está embutido na
        imagem. A vinheta radial dissolve a borda quadrada contra a página.
      */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(176,141,87,0.10),transparent_65%)]"
      />

      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <Image
          src={emblema}
          alt="Emblema da Codex Society: selo circular em bronze com um monólito central marcado pelo símbolo de código"
          width={280}
          height={280}
          priority
          sizes="(max-width: 640px) 200px, 280px"
          className="mascara-circular mb-12 h-[200px] w-[200px] sm:h-[280px] sm:w-[280px]"
        />

        <p className="rotulo mb-8">Ex Codice, Aedificamus</p>

        <h1 className="font-display text-5xl leading-[1.08] font-light text-balance text-texto sm:text-7xl">
          Conhecimento <span className="destaque">preservado.</span>
          <br />
          Engenharia <span className="destaque">aplicada.</span>
        </h1>

        <p className="mt-8 max-w-xl text-base leading-relaxed text-pretty text-texto-suave">
          A Codex Society é uma comunidade de engenharia dedicada a preservar
          conhecimento e transformá-lo em software, automação, inteligência
          artificial e infraestrutura.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a href={`mailto:${CONTATO}`} className="botao-primario">
            Solicitar convite
          </a>
          <a href="#manifesto" className="botao-secundario">
            Ler o manifesto
          </a>
        </div>
      </div>
    </section>
  );
}
