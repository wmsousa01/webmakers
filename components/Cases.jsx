import React from "react";
import { cases } from "./data/siteData";

// Prova social com o que já roda: um cliente da cidade e os dois produtos de IA
// da própria Web Makers. Ver docs/reposicionamento-ia.md §7 e D5.
const Cases = () => {
  return (
    <section id="casos" className="max-w-[1200px] mx-auto px-4 md:px-8 pt-16 md:pt-20 pb-10">
      <div className="max-w-[720px] mx-auto text-center">
        <div className="eyebrow mb-[14px]">Casos</div>
        <h2 className="section-title mb-4" style={{ textWrap: "balance" }}>
          Quem já tem a IA trabalhando
        </h2>
        <p className="text-lg md:text-[19px] text-ink-subtle">
          Um cliente aqui de Mogi Guaçu e dois produtos de IA que nós mesmos
          construímos e mantemos no ar.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
        {cases.map((c) => (
          <article
            key={c.name}
            className="flex flex-col border border-line rounded-[18px] p-8 bg-white"
          >
            <span className="self-start px-3 py-1 rounded-full bg-brand-50 text-brand-700 font-bold text-xs tracking-[.04em] mb-4">
              {c.tag}
            </span>
            <h3 className="font-display font-bold text-[22px] text-brand-900 m-0">
              {c.url ? (
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-600"
                >
                  {c.name}
                </a>
              ) : (
                c.name
              )}
            </h3>
            <div className="text-sm text-ink-soft mt-1 mb-4">{c.place}</div>
            <p className="text-base text-ink-subtle mb-5">{c.text}</p>
            <p className="mt-auto text-[15px] text-ink bg-surface-sunken rounded-xl px-4 py-3 italic mb-0">
              {c.quote}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Cases;
