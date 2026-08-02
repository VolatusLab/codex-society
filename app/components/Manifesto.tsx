import { PILARES } from "../conteudo";

export function Manifesto() {
  return (
    <section id="manifesto" className="px-6 py-28 sm:py-40">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-center font-display text-4xl leading-[1.15] font-light text-balance text-texto sm:text-5xl">
          O conhecimento só alcança seu valor pleno
          <br className="hidden sm:block" /> quando é transformado em{" "}
          <span className="destaque">algo que as pessoas possam usar.</span>
        </h2>

        <p className="mx-auto mt-8 max-w-xl text-center text-base leading-relaxed text-pretty text-texto-suave">
          Ideias, sozinhas, valem pouco. Documentação sem execução está
          incompleta. A tecnologia muda continuamente; os princípios permanecem.
        </p>

        {/*
          Ocupa o lugar que a referência de design reserva a números de prova
          social. A Sociedade não tem números para exibir — tem princípios.
        */}
        <dl className="mt-24 grid gap-12 sm:grid-cols-3 sm:gap-0">
          {PILARES.map((pilar, indice) => (
            <div
              key={pilar.nome}
              className={
                indice > 0
                  ? "sm:border-l sm:border-white/10 sm:px-8"
                  : "sm:pr-8"
              }
            >
              <dt className="font-display text-3xl font-light text-bronze-claro">
                {pilar.nome}
              </dt>
              <dd className="mt-4 text-sm leading-relaxed text-pretty text-texto-suave">
                {pilar.texto}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
