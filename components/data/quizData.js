// Teste "Qual o nível de IA da sua empresa?" (/nivel-de-ia).
//
// Por que existe: a pesquisa de mercado (docs/pesquisa-mercado-ia-2026-12.md) mostrou que
// a barreira nº 1 do pequeno empresário é não saber o que a IA faz no negócio dele, e que
// "diagnóstico grátis" já virou commodity na região. O teste é a porta de entrada lúdica:
// o empresário descobre o próprio nível em 2 minutos, vê oportunidades com exemplos do
// segmento dele, e a gente recebe as respostas estruturadas como lead (origem-quiz).
//
// Regras de copy (docs/reposicionamento-ia.md): sem jargão (nunca FDE, LLM, agente, API),
// sem número que não foi medido. O único número externo é o do Sebrae/FGV, com fonte.

// Pilares = os 3 de components/data/siteData.js (solutions) + o hábito de uso no dia a dia.
export const PILLARS = {
  habito: { label: "IA no dia a dia", short: "Dia a dia" },
  atender: { label: "Atender clientes", short: "Atender" },
  aparecer: { label: "Vender e aparecer", short: "Aparecer" },
  organizar: { label: "Organizar a operação", short: "Organizar" },
};

export const SEGMENTS = [
  { id: "comercio", label: "Loja / comércio", emoji: "🛍️" },
  { id: "servicos", label: "Serviços (salão, clínica, oficina…)", emoji: "✂️" },
  { id: "alimentacao", label: "Alimentação", emoji: "🍔" },
  { id: "industria", label: "Indústria / distribuição", emoji: "🏭" },
  { id: "outro", label: "Outro", emoji: "✨" },
];

// Cada opção vale 0–3 pontos no pilar da pergunta. `react` é o comentário descontraído
// que aparece depois da resposta — é ele que faz o teste parecer conversa, não formulário.
export const QUESTIONS = [
  {
    id: "imagem",
    pillar: "habito",
    q: "Quando alguém fala “IA”, o que vem primeiro à sua cabeça?",
    options: [
      { t: "Aqueles vídeos da cidade com neve 😄", p: 0, react: "Clássico! Mas ela faz bem mais do que vídeo engraçado." },
      { t: "O ChatGPT, pra escrever um texto", p: 1, react: "É por aí que quase todo mundo começa." },
      { t: "Uma ferramenta que já uso no trabalho", p: 2, react: "Opa, já está na rotina. Bom sinal." },
      { t: "Algo que já trabalha sozinho na minha empresa", p: 3, react: "Aí sim! Você está no grupo pequeno." },
    ],
  },
  {
    id: "frequencia",
    pillar: "habito",
    q: "Com que frequência você ou sua equipe usam ChatGPT, Gemini ou parecido?",
    options: [
      { t: "Nunca usei", p: 0, react: "Sem problema, todo mundo começa do zero." },
      { t: "Já testei umas vezes", p: 1, react: "Testou e parou? A maioria fica bem aí." },
      { t: "Toda semana", p: 2, react: "Já virou hábito. Agora é fazer render mais." },
      { t: "Todo dia, faz parte do trabalho", p: 3, react: "Uso diário? Você está na frente da maioria." },
    ],
  },
  {
    id: "sabado",
    pillar: "atender",
    q: "Sábado, 22h. Chega mensagem de cliente no WhatsApp. O que acontece?",
    options: [
      { t: "Ninguém vê até segunda", p: 0, react: "E na segunda ele já comprou do concorrente… 😬" },
      { t: "Eu respondo do sofá", p: 1, react: "Dedicação total. Mas e o seu descanso?" },
      { t: "Sai uma mensagem automática de ausência", p: 2, react: "Melhor que silêncio, mas o cliente ainda fica esperando." },
      { t: "A IA responde, tira dúvida e já agenda", p: 3, react: "Perfeito: a loja fechou, o WhatsApp não." },
    ],
  },
  {
    id: "repetidas",
    pillar: "atender",
    q: "“Qual o preço?”, “Tá aberto?”, “Faz entrega?”. Como você responde as perguntas de sempre?",
    options: [
      { t: "Digito uma por uma", p: 0, react: "Quantas vezes por dia você escreve a mesma coisa?" },
      { t: "Copio e colo de um bloco de notas", p: 1, react: "O famoso Ctrl+C, Ctrl+V. Funciona, mas cansa." },
      { t: "Uso as respostas rápidas do WhatsApp Business", p: 2, react: "Boa! É o passo antes da IA." },
      { t: "A IA responde com as informações do meu negócio", p: 3, react: "Show. E você só entra quando precisa." },
    ],
  },
  {
    id: "instagram",
    pillar: "aparecer",
    q: "E o Instagram da empresa, como anda?",
    options: [
      { t: "Quase não posto", p: 0, react: "Você não é o único. Falta tempo, né?" },
      { t: "Posto na mão, quando dá tempo", p: 1, react: "Quando dá tempo… que quase nunca dá." },
      { t: "Uso IA pra legenda ou arte", p: 2, react: "Já ganha tempo. Dá pra ir além." },
      { t: "Tem post planejado saindo toda semana", p: 3, react: "Constância é o que mais faz diferença. Parabéns!" },
    ],
  },
  {
    id: "video",
    pillar: "aparecer",
    q: "Vídeo curto (reels) do seu negócio: como é por aí?",
    options: [
      { t: "Morro de vergonha de gravar", p: 0, react: "Muita gente sente isso. Tem saída." },
      { t: "Gravo, mas editar dá preguiça", p: 1, react: "Editar é o que mais toma tempo mesmo." },
      { t: "Edito no celular, um por um", p: 2, react: "Trabalho bem feito, mas demorado." },
      { t: "1 vídeo vira vários cortes, quase sozinho", p: 3, react: "Esse é o jeito esperto de fazer." },
    ],
  },
  {
    id: "digitacao",
    pillar: "organizar",
    q: "Um pedido chega no WhatsApp. Em quantos lugares alguém digita ele de novo?",
    options: [
      { t: "Em 3 ou mais (caderno, planilha, sistema…)", p: 0, react: "Cada redigitação é uma chance de erro. 😅" },
      { t: "Em 2 lugares", p: 1, react: "Já é menos, mas ainda é trabalho dobrado." },
      { t: "Uma vez só, mas na mão", p: 2, react: "Organizado! Falta o resto se atualizar sozinho." },
      { t: "Uma vez, e o resto se atualiza sozinho", p: 3, react: "Ninguém digita duas vezes. É isso." },
    ],
  },
  {
    id: "numeros",
    pillar: "organizar",
    q: "Quanto você vendeu no mês passado e o que mais saiu?",
    options: [
      { t: "Sei mais ou menos, de cabeça", p: 0, react: "O feeling ajuda, mas número certo ajuda mais." },
      { t: "Tem uma planilha, quando eu lembro de atualizar", p: 1, react: "A planilha esquecida: um clássico das empresas." },
      { t: "O sistema me mostra quando eu pergunto", p: 2, react: "Já tem os dados. Falta virar resumo pronto." },
      { t: "Recebo um resumo pronto e peço análise à IA", p: 3, react: "Dono que decide com número. Excelente." },
    ],
  },
  {
    id: "meta",
    pillar: "atender",
    q: "Você sabia que o WhatsApp Business já tem uma IA da própria Meta?",
    options: [
      { t: "Nem sabia que existia", p: 0, react: "Pois é, chegou ao Brasil em 2026. Dá pra configurar bem." },
      { t: "Já ouvi falar", p: 1, react: "Ouvir falar é o começo. O segredo é configurar direito." },
      { t: "Testei, mas não ficou bom", p: 2, react: "Normal: sem as informações certas, ela erra." },
      { t: "Uso, e ela conhece meu negócio", p: 3, react: "Mandou bem. Poucos chegaram aí." },
    ],
  },
];

// Perguntas que não pontuam: servem para personalizar o resultado e qualificar o lead.
export const BLOCKER_Q = {
  id: "trava",
  q: "Pra fechar: o que mais te trava pra usar IA no negócio?",
  options: [
    { id: "comeco", t: "Não sei por onde começar" },
    { id: "tempo", t: "Falta tempo pra aprender" },
    { id: "medo", t: "Medo de errar com cliente ou com meus dados" },
    { id: "custo", t: "Acho que deve ser caro" },
    { id: "equipe", t: "Minha equipe não ia usar" },
  ],
};

export const BLOCKER_ANSWERS = {
  comeco: "A gente começa por você: vai até a sua empresa, olha o dia a dia e aponta onde a IA rende primeiro.",
  tempo: "Você não precisa aprender a mexer em nada técnico. A gente monta, testa e te entrega funcionando.",
  medo: "Nada vai pro cliente sem você aprovar antes, e seus dados ficam com você.",
  custo: "Tem solução pronta com preço aberto no site, e o diagnóstico é grátis e sem compromisso.",
  equipe: "A gente treina a equipe com as tarefas dela mesma. Ferramenta que ninguém usa não serve pra nada.",
};

const MAX_PER_QUESTION = 3;

export const LEVELS = [
  {
    n: 1,
    name: "Curioso",
    emoji: "🌱",
    min: 0,
    headline: "A IA ainda está do lado de fora da sua empresa",
    text: "Você conhece a IA, mas ela ainda não trabalha pra você. A boa notícia: é aqui que o primeiro passo rende mais, porque tem muito trabalho repetitivo pra tirar das suas mãos.",
  },
  {
    n: 2,
    name: "Experimentador",
    emoji: "🧪",
    min: 30,
    headline: "Você já testou, mas a IA ainda não virou rotina",
    text: "Você já usou a IA aqui e ali, mas ela ainda não faz parte do dia a dia da empresa. É o ponto em que a maioria dos pequenos negócios para, e onde dá pra ganhar mais tempo rápido.",
  },
  {
    n: 3,
    name: "Usuário",
    emoji: "⚡",
    min: 55,
    headline: "A IA já ajuda, mas em pedaços soltos",
    text: "A IA já está na sua rotina, mas cada ferramenta trabalha separada. O próximo salto é ligar uma coisa na outra, pra informação não precisar passar pela mão de ninguém.",
  },
  {
    n: 4,
    name: "Integrado",
    emoji: "🚀",
    min: 80,
    headline: "A IA já trabalha dentro do seu negócio",
    text: "Você está à frente da grande maioria das empresas. Agora o jogo é medir, ajustar e achar os próximos processos, e ter alguém cuidando disso de perto faz diferença.",
  },
];

// Oportunidade por pilar, com exemplo do segmento. `offer` amarra na oferta do site.
const OPPORTUNITIES = {
  habito: {
    title: "Fazer a IA virar rotina, não curiosidade",
    offer: "Diagnóstico de IA grátis",
    service: "Ainda não sei",
    bySegment: {
      default: "Num encontro, a gente mostra 3 usos de IA com as suas tarefas de verdade: orçamento, mensagem pra cliente, legenda, planilha.",
    },
  },
  atender: {
    title: "Atender o cliente na hora, mesmo fora do horário",
    offer: "Atendente de IA no WhatsApp",
    service: "Atendente no WhatsApp",
    bySegment: {
      comercio: "Uma IA que responde preço, estoque e horário no WhatsApp e te passa o cliente pronto pra fechar.",
      servicos: "Uma IA que marca horário sozinha no WhatsApp e confirma com o cliente na véspera.",
      alimentacao: "Uma IA que recebe o pedido no WhatsApp, confirma com o cliente e manda direto pra cozinha.",
      industria: "Uma IA que responde orçamento e status de pedido para clientes e revendedores, a qualquer hora.",
      default: "Uma IA que responde as perguntas de sempre no WhatsApp e só te chama quando precisa de você.",
    },
  },
  aparecer: {
    title: "Aparecer toda semana sem perder seu tempo",
    offer: "Instagram no automático + vídeo com IA",
    service: "Instagram no automático",
    bySegment: {
      default: "Posts prontos toda semana com a cara do seu negócio, pra você só aprovar. E 1 vídeo gravado vira vários reels.",
      alimentacao: "O cardápio do dia vira post pronto toda manhã, e 1 vídeo da cozinha vira vários reels.",
      servicos: "Antes e depois, dicas e agenda aberta viram posts prontos toda semana, pra você só aprovar.",
    },
  },
  organizar: {
    title: "Ninguém digitar a mesma coisa duas vezes",
    offer: "Implantação de IA sob medida",
    service: "Automatizar um processo",
    bySegment: {
      comercio: "Vendeu no balcão ou no WhatsApp? O estoque e o caixa já ficam sabendo, sem ninguém redigitar.",
      servicos: "Agenda, ficha do cliente e cobrança conversando entre si, e um resumo do mês pronto pra você.",
      alimentacao: "Pedido, estoque de insumos e fechamento do dia se atualizando sozinhos.",
      industria: "Pedido vira ordem de produção e nota sem passar por três planilhas no meio do caminho.",
      default: "As informações passam de um sistema pro outro sozinhas, e você recebe o resumo pronto.",
    },
  },
};

/**
 * Calcula o resultado a partir das respostas.
 * @param {Record<string, number>} answers id da pergunta → índice da opção
 * @param {string} segment id do segmento
 */
export function computeResult(answers, segment) {
  const totals = {};
  const max = {};
  for (const q of QUESTIONS) {
    const idx = answers[q.id];
    const pts = idx == null ? 0 : q.options[idx].p;
    totals[q.pillar] = (totals[q.pillar] || 0) + pts;
    max[q.pillar] = (max[q.pillar] || 0) + MAX_PER_QUESTION;
  }

  const pillars = Object.keys(PILLARS).map((id) => ({
    id,
    ...PILLARS[id],
    pct: Math.round(((totals[id] || 0) / max[id]) * 100),
  }));

  const sum = Object.values(totals).reduce((a, b) => a + b, 0);
  const sumMax = Object.values(max).reduce((a, b) => a + b, 0);
  const pct = Math.round((sum / sumMax) * 100);
  const level = [...LEVELS].reverse().find((l) => pct >= l.min) || LEVELS[0];

  // As 3 oportunidades são os pilares mais fracos. Empate: a ordem de PILLARS decide.
  const opportunities = [...pillars]
    .sort((a, b) => a.pct - b.pct)
    .slice(0, 3)
    .map((p) => {
      const o = OPPORTUNITIES[p.id];
      return {
        pillar: p.id,
        title: o.title,
        offer: o.offer,
        service: o.service,
        text: o.bySegment[segment] || o.bySegment.default,
      };
    });

  return { pct, level, pillars, opportunities };
}

/** Texto legível das respostas, para a descrição do lead no Jira. */
export function answersDigest(answers, segment, blocker) {
  const seg = SEGMENTS.find((s) => s.id === segment)?.label || "—";
  const lines = [`Segmento: ${seg}`];
  for (const q of QUESTIONS) {
    const idx = answers[q.id];
    lines.push(`${q.q} → ${idx == null ? "—" : q.options[idx].t}`);
  }
  const b = BLOCKER_Q.options.find((o) => o.id === blocker)?.t || "—";
  lines.push(`${BLOCKER_Q.q} → ${b}`);
  return lines.join("\n");
}
