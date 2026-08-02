import { CONTATO } from "../conteudo";

export function Convite() {
  return (
    <section
      id="convite"
      className="border-t border-white/5 bg-fundo-elevado px-6 py-28 sm:py-36"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="rotulo">Acesso</p>

        <h2 className="mt-6 font-display text-4xl leading-tight font-light text-balance text-texto sm:text-5xl">
          Um grupo <span className="destaque">fechado</span>, por escolha
        </h2>

        <p className="mt-8 text-base leading-relaxed text-pretty text-texto-suave">
          A entrada é por convite. Não há inscrição aberta, formulário nem lista
          de espera — e nenhum dado seu é armazenado por este site.
        </p>

        <p className="mt-4 text-base leading-relaxed text-pretty text-texto-suave">
          Se você constrói e quer construir junto, escreva.
        </p>

        <a
          href={`mailto:${CONTATO}?subject=${encodeURIComponent("Codex Society — solicitação de convite")}`}
          className="botao-primario mt-10"
        >
          Solicitar convite
        </a>

        <p className="mt-6 font-mono text-xs text-texto-tenue">{CONTATO}</p>
      </div>
    </section>
  );
}
