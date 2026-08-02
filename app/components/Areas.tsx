import { AREAS } from "../conteudo";

export function Areas() {
  return (
    <section id="areas" className="border-t border-white/5 px-6 py-28 sm:py-40">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="rotulo">Domínios</p>
          <h2 className="mt-6 font-display text-4xl leading-tight font-light text-balance text-texto sm:text-5xl">
            Onde a Sociedade <span className="destaque">constrói</span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-pretty text-texto-suave">
            A Sociedade se concentra na aplicação prática da tecnologia — não na
            discussão dela.
          </p>
        </div>

        <ul className="mt-20 grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map((area) => (
            <li key={area.nome}>
              <h3 className="font-display text-2xl font-light text-texto">
                {area.nome}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-pretty text-texto-suave">
                {area.texto}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
