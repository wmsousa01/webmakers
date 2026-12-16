import React from "react";
import { faqs } from "./data/siteData";

// As objeções do dono de PME diante de "IA": controle, dados, troca de
// sistema e preço. <details> nativo: abre sem JS e é acessível por teclado.
const Faq = () => {
  return (
    <section id="duvidas" className="max-w-[860px] mx-auto px-4 md:px-8 pt-20 md:pt-24 pb-10">
      <div className="text-center">
        <div className="eyebrow mb-[14px]">Dúvidas</div>
        <h2 className="section-title mb-10" style={{ textWrap: "balance" }}>
          Perguntas que todo dono de negócio faz
        </h2>
      </div>

      <div className="border border-line rounded-[18px] bg-white divide-y divide-line">
        {faqs.map((f) => (
          <details key={f.q} className="group px-6 py-5">
            <summary className="flex justify-between items-center gap-4 cursor-pointer list-none font-display font-bold text-[18px] text-brand-900">
              {f.q}
              <span
                aria-hidden="true"
                className="flex-none text-brand-600 text-2xl leading-none transition-transform duration-200 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="text-base text-ink-subtle mt-3 mb-0">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
};

export default Faq;
