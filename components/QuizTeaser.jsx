import React from "react";
import Link from "next/link";
import { LEVELS } from "./data/quizData";

// Chamada para o teste /nivel-de-ia na home. Fica logo depois das soluções: quem
// leu "o que a IA faz" e ainda não sabe se serve para ele ganha um próximo passo
// leve, sem precisar falar com ninguém.
const QuizTeaser = () => (
  <section className="max-w-[1200px] mx-auto px-4 md:px-8 mt-[72px]">
    <div className="relative overflow-hidden rounded-[24px] bg-brand-900 text-white px-6 py-10 md:px-12 md:py-12 grid lg:grid-cols-[1.2fr_1fr] gap-10 items-center">
      <div
        className="absolute -left-24 -bottom-24 w-[320px] h-[320px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(57,182,235,.45), transparent 70%)" }}
      />
      <div className="relative">
        <div className="text-[13px] font-bold uppercase tracking-[.12em] text-brand-300 mb-3">
          Teste grátis · 2 minutos
        </div>
        <h2 className="section-title text-white mb-4" style={{ textWrap: "balance" }}>
          Qual o nível de IA da sua empresa?
        </h2>
        <p className="text-lg text-[#B3C1DB] mb-7 max-w-[520px]">
          Responda umas perguntas rápidas, sem termo técnico, e veja onde a IA já
          ajuda e onde ela pode trabalhar pra você.
        </p>
        <Link href="/nivel-de-ia" className="btn-primary">
          Fazer o teste
        </Link>
      </div>
      <div className="relative grid grid-cols-2 gap-3">
        {LEVELS.map((l) => (
          <div key={l.n} className="bg-white/[.06] border border-white/[.12] rounded-2xl p-5">
            <div className="text-2xl mb-1" aria-hidden>
              {l.emoji}
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#9FB0CE]">Nível {l.n}</div>
            <div className="font-display font-extrabold text-xl">{l.name}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default QuizTeaser;
