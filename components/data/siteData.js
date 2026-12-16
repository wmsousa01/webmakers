import {
  AiOutlineMessage,
  AiOutlineRise,
  AiOutlineDeploymentUnit,
} from "react-icons/ai";

// Os três pilares do reposicionamento (docs/reposicionamento-ia.md §4).
// Cada um traz um exemplo do comércio local: o dono entende pelo exemplo,
// não pela tecnologia.
export const solutions = [
  {
    icon: AiOutlineMessage,
    title: "Atender",
    short: "Atendente de IA no WhatsApp e no site.",
    long: "Um atendente que responde na hora, até de madrugada: tira dúvida, passa preço e prazo, agenda e só chama você quando precisa de você.",
    example:
      "A loja fecha às 18h. O WhatsApp continua respondendo preço, prazo e horário, e agenda a visita.",
    color: "#39B6EB",
    tint: "#E4F5FC",
  },
  {
    icon: AiOutlineRise,
    title: "Vender e aparecer",
    short: "Instagram, vídeo, anúncios e site no automático.",
    long: "A IA monta a pauta, cria as artes e corta os seus vídeos; você aprova e ela publica no horário certo. Com anúncios medidos e um site que converte.",
    example:
      "Você grava um vídeo de 20 minutos. Na semana, ele vira 5 reels com legenda, postados no horário certo.",
    color: "#6554C0",
    tint: "#EEECFB",
  },
  {
    icon: AiOutlineDeploymentUnit,
    title: "Organizar a operação",
    short: "Seus sistemas conversando, sem digitação dupla.",
    long: "Estoque, caixa, nota fiscal, planilhas e relatórios ligados entre si. A sua equipe para de copiar dado de um lugar para outro.",
    example:
      "Vendeu no balcão, o estoque baixa, a nota sai e o financeiro já sabe. Ninguém digita duas vezes.",
    color: "#00A3BF",
    tint: "#E3F6F9",
  },
];

// "Como a gente trabalha": o modo de trabalho do Posiciona e do Contenta
// (FRAMEWORK.md), traduzido para o dono do negócio. Ver §6 do reposicionamento.
export const methodSteps = [
  {
    t: "A gente vai até você",
    d: "Sentamos no seu balcão, no seu escritório ou na sua cozinha e vemos como o trabalho é feito hoje.",
  },
  {
    t: "Você aprova o plano antes",
    d: "Em uma página: o que vai mudar, quanto custa e como vamos saber que deu certo. Nada é feito sem o seu ok.",
  },
  {
    t: "Entregamos em etapas curtas",
    d: "Cada etapa já resolve alguma coisa. Você não espera três meses para ver resultado.",
  },
  {
    t: "Você só decide o que importa",
    d: "Quando precisamos de você, a pergunta já vem com as opções e a nossa recomendação.",
  },
  {
    t: "Você vê tudo num painel",
    d: "O que está pronto, o que está andando e o que depende de você, sem precisar perguntar.",
  },
  {
    t: "Nada vai ao ar sem a sua aprovação",
    d: "Post, anúncio ou mensagem: a IA prepara, você aprova.",
  },
];

export const faqs = [
  {
    q: "Preciso entender de IA?",
    a: "Não. Você entende do seu negócio; a gente entende de IA. Explicamos tudo sem palavra difícil.",
  },
  {
    q: "E se a IA errar?",
    a: "Ela prepara, você aprova. Nada vai para o seu cliente sem passar por você, até você decidir que pode.",
  },
  {
    q: "Os dados dos meus clientes ficam seguros?",
    // D7: a frase "não usamos seus dados para treinar IA" só entra depois de
    // fechar as respostas de AssemblyAI, Gemini e Modal (handoff do hub v2).
    a: "Ficam guardados com proteção e são usados só para o seu negócio. O plano por escrito diz onde cada dado fica e quem tem acesso.",
  },
  {
    q: "Vou ter que trocar meus sistemas?",
    a: "Quase nunca. A gente faz o que você já usa conversar entre si.",
  },
  {
    q: "Quanto custa?",
    a: "O diagnóstico é grátis. Depois você recebe o plano por escrito, com o preço, antes de decidir qualquer coisa.",
  },
  {
    q: "O que é o engenheiro de IA residente?",
    a: "Um engenheiro com horas fixas por mês só para a sua empresa. Ele vai até você quando precisa, acompanha os resultados num painel e melhora o que a IA faz a cada mês. O valor sai sob proposta, depois do diagnóstico.",
  },
  {
    q: "Vocês são daqui mesmo?",
    a: "Somos de Mogi Guaçu. Dá para tomar um café e conversar.",
  },
];

// Preços definidos a partir do benchmark regional (jul/2026):
// sites institucionais R$ 1.500-5.000, e-commerce R$ 4.000-12.000,
// manutenção R$ 100-600/mês, automação/integração R$ 700-1.500/mês.
export const plans = [
  {
    name: "Web Start",
    tag: "Presença digital para começar",
    pricePrefix: "",
    priceMonthly: "R$ 149",
    priceSetup: "Implantação única de R$ 1.997",
    popular: false,
  },
  {
    name: "Web Boost",
    tag: "Para vender e atender mais",
    pricePrefix: "",
    priceMonthly: "R$ 349",
    priceSetup: "Implantação única de R$ 4.497",
    popular: true,
  },
  {
    name: "Web Mastery",
    tag: "Implantação de IA sob medida",
    pricePrefix: "a partir de",
    priceMonthly: "R$ 997",
    priceSetup: "Projeto sob escopo",
    popular: false,
  },
];

export const planRows = [
  { label: "Site profissional", values: ["Até 5 páginas", "Até 10 páginas ou loja virtual", "Completo e personalizado"] },
  { label: "Google Perfil de Empresa", values: ["Configuração completa", "Configuração + SEO local", "SEO local contínuo"] },
  { label: "Hospedagem e manutenção", values: ["Inclusas", "Inclusas + relatório mensal", "Sustentação dedicada"] },
  { label: "Atendente de IA no WhatsApp", values: ["—", "Atendimento automático", "IA integrada aos seus sistemas"] },
  { label: "Integração de sistemas", values: ["—", "Básica", "Integração total"] },
  { label: "Automação de processos", values: ["—", "Processos simples", "Automação avançada"] },
  { label: "Suporte técnico", values: ["E-mail e WhatsApp", "Prioritário", "Premium + consultoria contínua"] },
];

// Só número que dá para provar. O "+18h economizadas por semana" saiu: não
// tinha fonte. Um resultado medido de cliente entra aqui com autorização (D5).
export const heroStats = [
  { k: "1 h", v: "de diagnóstico no seu negócio" },
  { k: "2", v: "produtos de IA nossos, em uso" },
  // Responsividade é commodity (todo concorrente promete). Ser de Mogi Guaçu não é:
  // metade dos "concorrentes locais" no Google é operação remota de outra região.
  { k: "DDD 19", v: "agência local, atendimento presencial" },
];

// Sem url, o nome aparece sem link (a FENIXX ainda não tem domínio próprio no ar).
export const logos = [
  { name: "FENIXX Uniformes" },
  { name: "Contenta AI", url: "https://www.contentaai.com.br/" },
  { name: "PFC TV", url: "https://www.pfctv.com.br/" },
  { name: "Canaã Pallets", url: "https://www.canaapallets.com.br/" },
];

// Casos reais (D5 autorizada pelo dono em 2026-12-16). Só o que está
// funcionando hoje: a nota fiscal da FENIXX fica de fora até a emissão em
// produção estar confirmada, e nenhum número entra sem medição.
export const cases = [
  {
    tag: "Organizar a operação",
    name: "FENIXX Uniformes",
    place: "Mogi Guaçu",
    text: "Loja de uniformes profissionais. Estoque por tamanho e cor, caixa do balcão, etiquetas, financeiro e cadastro de clientes passaram a viver num sistema só, ligado ao catálogo do site.",
    quote: "Vendeu no balcão, o estoque baixa e o financeiro já sabe. Ninguém digita duas vezes.",
  },
  {
    tag: "Vender e aparecer",
    name: "Contenta AI",
    place: "produto nosso",
    text: "Transforma um vídeo longo, como podcast, live ou aula, em cortes prontos para o Instagram, o TikTok e o YouTube, com legenda e o rosto sempre enquadrado.",
    quote: "A IA que a Web Makers construiu e mantém no ar, em contentaai.com.br.",
    url: "https://www.contentaai.com.br/",
  },
  {
    tag: "Vender e aparecer",
    name: "Instagram no automático",
    place: "produto nosso, em piloto",
    text: "Do posicionamento da marca ao post agendado: a IA monta a pauta do mês, cria as artes e escreve as legendas, e o dono aprova antes de qualquer coisa ir ao ar.",
    quote: "Nada é publicado sem o clique do dono.",
  },
];

export const bullets = [
  "Um engenheiro que conhece o seu negócio, não um software que some depois da venda.",
  "IA que tira o trabalho repetitivo da sua equipe, sem tirar o seu controle.",
  "Seus sistemas, site e WhatsApp conversando entre si.",
  "Acompanhamento com painel e melhoria todo mês.",
];

export const bandStats = [
  { k: "1 h", v: "de diagnóstico grátis, no seu negócio" },
  { k: "1 dia", v: "útil para receber o plano por escrito" },
  { k: "3 áreas", v: "atender, vender e organizar a operação" },
  { k: "PMEs", v: "foco total em pequenas e médias empresas" },
];

export const contactPoints = [
  { t: "Resposta rápida", d: "Proposta em até 1 dia útil." },
  { t: "Sem compromisso", d: "Converse antes de decidir." },
  { t: "Atendimento humano", d: "Fale direto com quem executa." },
];

export const WHATSAPP_NUMBER = "5519989331908";

const WA_DEFAULT =
  "Olá! Vim do site da Web Makers e quero o diagnóstico de IA grátis para o meu negócio.";

/**
 * Monta o link de WhatsApp com a mensagem já preenchida.
 * Mensagem contextual importa: o lead chega dizendo de onde veio e o que quer,
 * o que corta uma rodada de ida e volta antes da qualificação.
 */
export const waHref = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message || WA_DEFAULT
  )}`;

export const waPlanHref = (planName) =>
  waHref(
    `Olá! Vim do site da Web Makers. Tenho interesse no plano ${planName} e queria entender melhor o que está incluso.`
  );

// Mantido para compatibilidade com imports antigos.
export const WHATSAPP_URL = waHref();
