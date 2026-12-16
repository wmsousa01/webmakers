import React from "react";
import { methodSteps } from "./data/siteData";
import WhatsAppLink from "./WhatsAppLink";

// O modo de trabalho do Posiciona e do Contenta (spec aprovada, ondas, dono
// decidindo em poucos pontos, painel, gate humano), contado para o dono do
// negócio. É a resposta para "vocês dão conta?". Ver docs/reposicionamento-ia.md §6.
const Method = () => {
  return (
    <section id="como-trabalhamos" className="max-w-[1200px] mx-auto px-4 md:px-8 pt-20 md:pt-24 pb-10">
      <div className="max-w-[720px] mx-auto text-center">
        <div className="eyebrow mb-[14px]">Como a gente trabalha</div>
        <h2 className="section-title mb-4" style={{ textWrap: "balance" }}>
          Uma equipe de IA trabalhando para você, e um engenheiro respondendo por ela
        </h2>
        <p className="text-lg md:text-[19px] text-ink-subtle">
          É o mesmo jeito de trabalhar que usamos nos nossos próprios produtos
          de IA, o Contenta AI e o Instagram no automático para pequenas marcas.
        </p>
      </div>

      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
        {methodSteps.map((step, i) => (
          <li key={step.t} className="border border-line rounded-[18px] p-7 bg-white">
            <span className="inline-flex w-9 h-9 rounded-full bg-brand-50 text-brand-700 font-display font-extrabold items-center justify-center mb-4">
              {i + 1}
            </span>
            <h3 className="font-display font-bold text-[19px] text-brand-900 mb-2">
              {step.t}
            </h3>
            <p className="text-base text-ink-subtle m-0">{step.d}</p>
          </li>
        ))}
      </ol>

      {/* Degrau 3 da oferta (FDE). Preço só sob proposta (D3). */}
      <div className="mt-10 rounded-[20px] bg-surface-tint border border-[#B6E3F6] p-7 md:p-9 flex flex-col md:flex-row md:items-center gap-6">
        <div className="flex-1">
          <div className="font-display font-extrabold text-[22px] text-brand-900 mb-2">
            Engenheiro de IA residente
          </div>
          <p className="text-base text-ink-subtle m-0 max-w-[42em]">
            Para quem quer ir além de um projeto: um engenheiro com horas fixas
            por mês só para a sua empresa. Vai até você quando precisa,
            acompanha os resultados num painel e melhora o que a IA faz a cada
            mês. Valor sob proposta, depois do diagnóstico.
          </p>
        </div>
        <WhatsAppLink
          context="residente"
          message="Olá! Vim do site da Web Makers e quero entender como funciona o engenheiro de IA residente."
          className="btn-primary whitespace-nowrap text-center"
        >
          Quero conversar
        </WhatsAppLink>
      </div>
    </section>
  );
};

export default Method;
