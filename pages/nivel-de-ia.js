import React, { useEffect, useMemo, useRef, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import axios from "axios";
import { FaWhatsapp, FaArrowLeft, FaArrowRight, FaShareAlt, FaCheck } from "react-icons/fa";

import WhatsAppLink from "../components/WhatsAppLink";
import {
  QUESTIONS,
  SEGMENTS,
  BLOCKER_Q,
  BLOCKER_ANSWERS,
  LEVELS,
  computeResult,
  answersDigest,
} from "../components/data/quizData";
import { trackEvent, trackLead } from "../lib/track";

const PAGE_URL = "https://webmakers.dev.br/nivel-de-ia";

// Segmento do teste → mesmo rótulo do chat de triagem, para a label segmento-* do Jira
// ser a mesma venha o lead de onde vier.
const JIRA_SEGMENT = {
  comercio: "Comércio / Loja",
  servicos: "Serviços",
  alimentacao: "Alimentação",
  industria: "Indústria",
  outro: "Outro",
};

const formatPhone = (v) => {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
};

// Total de passos com barra de progresso: segmento + perguntas + travamento.
const TOTAL = QUESTIONS.length + 2;

export default function NivelDeIA() {
  // stage: intro → segment → q (índice em qIndex) → blocker → result
  const [stage, setStage] = useState("intro");
  const [qIndex, setQIndex] = useState(0);
  const [segment, setSegment] = useState(null);
  const [answers, setAnswers] = useState({});
  const [blocker, setBlocker] = useState(null);
  const topRef = useRef(null);

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [stage, qIndex]);

  const result = useMemo(
    () => (stage === "result" ? computeResult(answers, segment) : null),
    [stage, answers, segment]
  );

  const start = () => {
    trackEvent("quiz_start", { quiz: "nivel-ia" });
    setStage("segment");
  };

  const step =
    stage === "segment" ? 1 : stage === "q" ? qIndex + 2 : stage === "blocker" ? TOTAL : 0;

  const goBack = () => {
    if (stage === "q" && qIndex === 0) setStage("segment");
    else if (stage === "q") setQIndex(qIndex - 1);
    else if (stage === "blocker") {
      setStage("q");
      setQIndex(QUESTIONS.length - 1);
    }
  };

  const next = () => {
    if (qIndex < QUESTIONS.length - 1) setQIndex(qIndex + 1);
    else setStage("blocker");
  };

  const finish = (id) => {
    setBlocker(id);
    const r = computeResult(answers, segment);
    trackEvent("quiz_complete", { quiz: "nivel-ia", level: r.level.n, score: r.pct, segment });
    setStage("result");
  };

  const restart = () => {
    setAnswers({});
    setSegment(null);
    setBlocker(null);
    setQIndex(0);
    setStage("intro");
  };

  return (
    <div className="bg-surface-tint min-h-screen pt-[96px] pb-20">
      <Head>
        <title>Qual o nível de IA da sua empresa? Teste grátis em 2 minutos | Web Makers</title>
        <meta
          name="description"
          content="Responda 11 perguntas rápidas e descubra em que nível a inteligência artificial está no seu negócio, com 3 oportunidades práticas para o seu segmento. Grátis, sem cadastro para ver o resultado."
        />
        <meta property="og:title" content="Qual o nível de IA da sua empresa?" />
        <meta
          property="og:description"
          content="Teste grátis em 2 minutos. Descubra seu nível e onde a IA pode trabalhar no seu negócio."
        />
        <meta property="og:url" content={PAGE_URL} />
        <link rel="canonical" href={PAGE_URL} />
        <link rel="icon" href="/assets/wm-circle.png" />
      </Head>

      <div ref={topRef} className="max-w-[760px] mx-auto px-4 md:px-8 scroll-mt-[96px]">
        {stage === "intro" && <Intro onStart={start} />}

        {step > 0 && (
          <Progress step={step} total={TOTAL} onBack={stage === "segment" ? null : goBack} />
        )}

        {stage === "segment" && (
          <Card key="segment">
            <h1 className="font-display text-[26px] md:text-[32px] font-extrabold leading-tight mb-6">
              Primeiro: seu negócio é de qual tipo?
            </h1>
            <div className="grid sm:grid-cols-2 gap-3">
              {SEGMENTS.map((s) => (
                <OptionButton
                  key={s.id}
                  selected={segment === s.id}
                  onClick={() => {
                    setSegment(s.id);
                    setStage("q");
                    setQIndex(0);
                  }}
                >
                  <span className="text-xl mr-2" aria-hidden>
                    {s.emoji}
                  </span>
                  {s.label}
                </OptionButton>
              ))}
            </div>
          </Card>
        )}

        {stage === "q" && (
          <QuestionCard
            key={QUESTIONS[qIndex].id}
            question={QUESTIONS[qIndex]}
            selected={answers[QUESTIONS[qIndex].id]}
            onSelect={(i) => setAnswers({ ...answers, [QUESTIONS[qIndex].id]: i })}
            onNext={next}
            isLast={qIndex === QUESTIONS.length - 1}
          />
        )}

        {stage === "blocker" && (
          <Card key="blocker">
            <h2 className="font-display text-[24px] md:text-[30px] font-extrabold leading-tight mb-6">
              {BLOCKER_Q.q}
            </h2>
            <div className="grid gap-3">
              {BLOCKER_Q.options.map((o) => (
                <OptionButton key={o.id} selected={blocker === o.id} onClick={() => finish(o.id)}>
                  {o.t}
                </OptionButton>
              ))}
            </div>
          </Card>
        )}

        {stage === "result" && result && (
          <Result
            result={result}
            segment={segment}
            blocker={blocker}
            answers={answers}
            onRestart={restart}
          />
        )}
      </div>
    </div>
  );
}

function Intro({ onStart }) {
  return (
    <div className="text-center pt-6 md:pt-10">
      <div className="eyebrow mb-4">Teste grátis · 2 minutos</div>
      <h1
        className="font-display font-extrabold text-[36px] sm:text-[48px] md:text-[56px] leading-[1.05] mb-5"
        style={{ textWrap: "balance" }}
      >
        Qual o nível de IA da sua empresa?
      </h1>
      <p className="text-lg md:text-xl text-ink-subtle max-w-[560px] mx-auto mb-8">
        11 perguntas rápidas, sem termo técnico. No final você vê o seu nível e 3 lugares onde a
        IA pode trabalhar no seu negócio.
      </p>

      <button type="button" onClick={onStart} className="btn-primary text-lg px-9">
        Começar o teste <FaArrowRight aria-hidden />
      </button>
      <p className="text-sm text-ink-faint mt-4">Sem cadastro para ver o resultado.</p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-12 text-left">
        {LEVELS.map((l) => (
          <div key={l.n} className="card p-4">
            <div className="text-2xl mb-1" aria-hidden>
              {l.emoji}
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-ink-faint">
              Nível {l.n}
            </div>
            <div className="font-display font-extrabold text-lg">{l.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Progress({ step, total, onBack }) {
  const pct = Math.round((step / total) * 100);
  return (
    <div className="mb-5">
      <div className="flex items-center justify-between text-sm text-ink-soft mb-2 h-6">
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 font-semibold hover:text-ink"
          >
            <FaArrowLeft aria-hidden /> Voltar
          </button>
        ) : (
          <span />
        )}
        <span className="font-semibold">
          {step} de {total}
        </span>
      </div>
      <div
        className="h-2.5 rounded-full bg-white border border-line overflow-hidden"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full bg-brand-600 rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

const Card = ({ children }) => (
  <div className="card shadow-form p-6 md:p-9 animate-wmslideup">{children}</div>
);

const OptionButton = ({ selected, onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={selected}
    className={`w-full text-left rounded-[12px] border-2 px-4 py-3.5 text-[16px] font-semibold transition-all duration-150 flex items-center ${
      selected
        ? "border-brand-600 bg-brand-50 text-ink"
        : "border-line bg-white text-ink-subtle hover:border-brand-300 hover:text-ink"
    }`}
  >
    <span className="flex-1">{children}</span>
    {selected && <FaCheck className="text-brand-600 ml-2 flex-none" aria-hidden />}
  </button>
);

function QuestionCard({ question, selected, onSelect, onNext, isLast }) {
  const answered = selected != null;
  return (
    <Card>
      <h2
        className="font-display text-[24px] md:text-[30px] font-extrabold leading-tight mb-6"
        style={{ textWrap: "balance" }}
      >
        {question.q}
      </h2>
      <div className="grid gap-3">
        {question.options.map((o, i) => (
          <OptionButton key={o.t} selected={selected === i} onClick={() => onSelect(i)}>
            {o.t}
          </OptionButton>
        ))}
      </div>

      <div className="min-h-[96px] mt-5" aria-live="polite">
        {answered && (
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 animate-wmpop">
            <div className="flex-1 rounded-[12px] bg-surface-tint border border-brand-100 px-4 py-3 text-[15px] text-ink">
              {question.options[selected].react}
            </div>
            <button type="button" onClick={onNext} className="btn-primary flex-none">
              {isLast ? "Última pergunta" : "Próxima"} <FaArrowRight aria-hidden />
            </button>
          </div>
        )}
      </div>
    </Card>
  );
}

function Gauge({ pct }) {
  // Semicírculo animado: o arco enche até a % de capacidade aproveitada.
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setShown(pct), 150);
    return () => clearTimeout(t);
  }, [pct]);
  const r = 80;
  const len = Math.PI * r;
  return (
    <svg viewBox="0 0 200 120" className="w-[220px] md:w-[260px]" aria-hidden>
      <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="#D6EFF9" strokeWidth="16" strokeLinecap="round" />
      <path
        d="M20 100 A80 80 0 0 1 180 100"
        fill="none"
        stroke="#39B6EB"
        strokeWidth="16"
        strokeLinecap="round"
        strokeDasharray={len}
        strokeDashoffset={len - (len * shown) / 100}
        style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.22, 1, 0.36, 1)" }}
      />
      <text x="100" y="92" textAnchor="middle" className="font-display" fontWeight="800" fontSize="34" fill="#0B3448">
        {pct}%
      </text>
    </svg>
  );
}

function Result({ result, segment, blocker, answers, onRestart }) {
  const { pct, level, pillars, opportunities } = result;
  const waMessage = `Olá! Fiz o teste de nível de IA no site da Web Makers: deu nível ${level.n} (${level.name}, ${pct}%). Quero o diagnóstico grátis para ver por onde começar.`;
  const shareText = `Fiz o teste e minha empresa está no nível ${level.n} de IA (${level.name} ${level.emoji}). Faz o seu, leva 2 minutos: ${PAGE_URL}`;

  const share = async () => {
    trackEvent("quiz_share", { quiz: "nivel-ia", level: level.n });
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: "Qual o nível de IA da sua empresa?", text: shareText, url: PAGE_URL });
        return;
      } catch (err) {
        if (err?.name === "AbortError") return; // a pessoa fechou o menu de compartilhar
        // outro erro do compartilhamento nativo: cai no WhatsApp
      }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="grid gap-6 animate-wmslideup">
      <div className="card shadow-form p-6 md:p-9 text-center">
        <div className="eyebrow mb-3">Seu resultado</div>
        <div className="text-5xl mb-2" aria-hidden>
          {level.emoji}
        </div>
        <h1 className="font-display font-extrabold text-[30px] md:text-[40px] leading-tight mb-1">
          Nível {level.n}: {level.name}
        </h1>
        <p className="text-lg font-semibold text-ink-subtle mb-5">{level.headline}</p>

        <div className="flex justify-center">
          <Gauge pct={pct} />
        </div>
        <p className="text-sm text-ink-soft -mt-1 mb-5">da capacidade da IA que sua empresa já aproveita</p>

        <p className="text-[16px] text-ink-subtle max-w-[560px] mx-auto">{level.text}</p>

        {/* Escada de níveis: mostra onde a pessoa está e o próximo degrau. */}
        <ol className="grid grid-cols-4 gap-2 mt-7 text-left">
          {LEVELS.map((l) => {
            const here = l.n === level.n;
            const done = l.n < level.n;
            return (
              <li
                key={l.n}
                className={`rounded-[12px] border-2 p-2.5 md:p-3 ${
                  here ? "border-brand-600 bg-brand-50" : done ? "border-brand-100 bg-white" : "border-line bg-white opacity-70"
                }`}
              >
                <div className="text-lg" aria-hidden>
                  {l.emoji}
                </div>
                <div className="text-[11px] md:text-xs font-bold text-ink">{l.name}</div>
                {here && <div className="text-[10px] md:text-[11px] font-bold text-brand-700">você está aqui</div>}
              </li>
            );
          })}
        </ol>

        <p className="text-xs text-ink-faint mt-5">
          No Brasil, só cerca de 1 em cada 6 pequenos negócios usa IA com frequência (Sebrae/FGV, 2026).
        </p>
      </div>

      <div className="card p-6 md:p-8">
        <h2 className="font-display font-extrabold text-[22px] md:text-[26px] mb-5">Como está cada área</h2>
        <div className="grid gap-4">
          {pillars.map((p) => (
            <div key={p.id}>
              <div className="flex justify-between text-[15px] font-semibold mb-1.5">
                <span>{p.label}</span>
                <span className="text-ink-soft">{p.pct}%</span>
              </div>
              <div className="h-3 rounded-full bg-surface-tint overflow-hidden">
                <div
                  className="h-full rounded-full bg-brand-600 transition-all duration-1000"
                  style={{ width: `${Math.max(p.pct, 3)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-6 md:p-8">
        <h2 className="font-display font-extrabold text-[22px] md:text-[26px] mb-1">
          3 lugares onde a IA pode trabalhar pra você
        </h2>
        <p className="text-ink-soft mb-5">Começando pelo que hoje está mais fraco no seu negócio.</p>
        <div className="grid gap-4">
          {opportunities.map((o, i) => (
            <div key={o.pillar} className="flex gap-4 rounded-[14px] border border-line p-4 md:p-5">
              <span className="flex-none w-9 h-9 rounded-full bg-brand-600 text-white font-display font-extrabold inline-flex items-center justify-center">
                {i + 1}
              </span>
              <div>
                <div className="font-display font-extrabold text-[18px] leading-snug">{o.title}</div>
                <p className="text-[15px] text-ink-subtle mt-1 mb-2">{o.text}</p>
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-700 bg-brand-50 rounded-full px-3 py-1">
                  {o.offer}
                </span>
              </div>
            </div>
          ))}
        </div>
        {blocker && BLOCKER_ANSWERS[blocker] && (
          <div className="mt-5 rounded-[12px] bg-surface-tint border border-brand-100 px-4 py-3 text-[15px]">
            <strong>Sobre o que te trava: </strong>
            {BLOCKER_ANSWERS[blocker]}
          </div>
        )}
      </div>

      <LeadForm result={result} segment={segment} blocker={blocker} answers={answers} />

      <div className="card p-6 md:p-8 text-center">
        <h2 className="font-display font-extrabold text-[22px] mb-2">Prefere conversar agora?</h2>
        <p className="text-ink-subtle mb-5">Manda seu resultado no WhatsApp e a gente te responde.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <WhatsAppLink message={waMessage} context="quiz-resultado"
            className="btn bg-[#25D366] text-white hover:bg-[#1EBE5B]"
          >
            <FaWhatsapp aria-hidden /> Mandar meu resultado
          </WhatsAppLink>
          <button type="button" onClick={share} className="btn-secondary">
            <FaShareAlt aria-hidden /> Desafiar outro empresário
          </button>
        </div>
        <button type="button" onClick={onRestart} className="text-sm text-ink-soft underline mt-5">
          Refazer o teste
        </button>
      </div>
    </div>
  );
}

function LeadForm({ result, segment, blocker, answers }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | done | error

  const phoneOk = phone.replace(/\D/g, "").length >= 10;
  const canSend = name.trim().length >= 2 && phoneOk && status !== "sending";

  const submit = async (e) => {
    e.preventDefault();
    if (!canSend) return;
    setStatus("sending");
    const { level, pct, opportunities } = result;
    const detail = [
      `Teste de nível de IA: nível ${level.n} (${level.name}), ${pct}% de aproveitamento.`,
      `Oportunidades: ${opportunities.map((o) => o.offer).join(" · ")}`,
      answersDigest(answers, segment, blocker),
    ].join("\n");
    try {
      await axios.post("/api/send-to-jira", {
        name: name.trim(),
        phone,
        email: email.trim(),
        service: opportunities[0]?.service,
        segment: JIRA_SEGMENT[segment],
        detail,
        source: "quiz",
      });
      trackLead("quiz", { context: `nivel-${level.n}` });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div className="card shadow-form p-6 md:p-8 text-center border-brand-600">
        <div className="text-4xl mb-2" aria-hidden>
          🎉
        </div>
        <h2 className="font-display font-extrabold text-[24px] mb-2">Recebido, {name.split(" ")[0]}!</h2>
        <p className="text-ink-subtle">
          Um engenheiro da Web Makers vai te chamar no WhatsApp com o seu plano e para marcar o
          diagnóstico grátis.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card shadow-form p-6 md:p-8 border-2 border-brand-600">
      <div className="eyebrow mb-2">Diagnóstico de IA grátis</div>
      <h2 className="font-display font-extrabold text-[22px] md:text-[26px] leading-snug mb-2">
        Quer ver isso funcionando na sua empresa?
      </h2>
      <p className="text-ink-subtle mb-5">
        Deixe seu contato e a gente leva esse resultado até você: olha o seu dia a dia e mostra por
        onde começar. Sem compromisso.
      </p>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="q-name" className="field-label">Seu nome</label>
          <input id="q-name" className="field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
        </div>
        <div>
          <label htmlFor="q-phone" className="field-label">WhatsApp</label>
          <input
            id="q-phone"
            className="field"
            inputMode="tel"
            placeholder="(19) 99999-9999"
            value={phone}
            onChange={(e) => setPhone(formatPhone(e.target.value))}
            autoComplete="tel"
            required
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="q-email" className="field-label">
            E-mail <span className="font-normal text-ink-faint">(opcional)</span>
          </label>
          <input id="q-email" type="email" className="field" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        </div>
      </div>
      <button type="submit" disabled={!canSend} className="btn-primary w-full mt-5 disabled:opacity-50 disabled:cursor-not-allowed">
        {status === "sending" ? "Enviando…" : "Quero meu diagnóstico grátis"}
      </button>
      {status === "error" && (
        <p className="text-sm text-red-600 mt-3" role="alert">
          Não conseguimos enviar agora. Tente de novo ou mande seu resultado pelo WhatsApp logo abaixo.
        </p>
      )}
      <p className="text-xs text-ink-faint mt-3">
        Usamos seu contato só para falar sobre o diagnóstico. Veja a{" "}
        <Link href="/politica-de-privacidade" className="underline">
          política de privacidade
        </Link>
        .
      </p>
    </form>
  );
}
