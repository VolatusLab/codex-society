/**
 * Faixa full-bleed que encerra a página, no lugar que a referência de design
 * reserva ao bloco de chamada final. Aqui o bronze aparece como superfície e
 * não como texto, o que resolve o contraste: o corpo é escuro sobre bronze.
 */
export function Lema() {
  return (
    <section className="bg-bronze px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl text-center text-fundo">
        <h2 className="font-display text-4xl leading-[1.15] font-light text-balance sm:text-6xl">
          <em className="not-italic">Ex Codice,</em>{" "}
          <em className="italic">Aedificamus.</em>
        </h2>

        <p className="mt-6 font-display text-xl italic sm:text-2xl">
          Do códice nasce aquilo que construímos.
        </p>

        {/* 85% de opacidade rende 5,23:1 sobre o bronze; 75% reprovava a 4,37:1. */}
        <p className="mx-auto mt-10 max-w-md text-sm leading-relaxed text-pretty text-fundo/85">
          Preservar conhecimento não é o objetivo final. Construir a partir dele
          é.
        </p>
      </div>
    </section>
  );
}
