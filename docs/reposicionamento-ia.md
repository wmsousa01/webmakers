# Reposicionamento: Web Makers como empresa de serviços de IA

**Data:** 2026-12-16 · **Status:** **aprovado pelo dono em 2026-12-16** (todas as recomendações da seção 9). Onda 1 (site) feita no mesmo dia; ver seção 12.
**Fontes:** `posiciona/` (README, FRAMEWORK, decisoes, specs, SERVICOS_E_CUSTOS), `ai-video-editor/` (Contenta AI:
README, FRAMEWORK, decisoes, handoff do hub v2), `atende-ai/` (FENIXX), `kit-framework-agentes/`,
`docs/pesquisa-mercado-mogi-guacu.md`, `docs/clientes/renan-camargo/` e o site atual (`components/data/siteData.js`).

---

## 1. A tese em 5 linhas

1. **A Web Makers já trabalha como uma empresa de IA. O site ainda vende como agência de sites.**
2. O que a casa entrega de verdade é **engenharia que entra na operação do cliente**: o PDV e o estoque da FENIXX, o
   corte de vídeo com IA do Contenta, o Instagram no automático do Posiciona, o console de campanhas do Renan.
3. Site virou commodity: o Wix custa R$ 15/mês. Integração e automação são **o único espaço em branco** entre os
   concorrentes locais (pesquisa de jul/2026), e 44% das MPEs já usam IA.
4. O modelo que o mercado de tecnologia chama de **FDE (forward deployed engineer)** é exatamente isso: um engenheiro
   que vai até a empresa, entende o trabalho e coloca a tecnologia para rodar lá dentro.
5. Para o dono de negócio de Mogi Guaçu, isso se diz assim: **"Um engenheiro de IA trabalhando na sua empresa, sem
   você precisar contratar um."**

---

## 2. O que já existe (a prova, projeto por projeto)

| Projeto | O que é | O que prova para o cliente local |
|---|---|---|
| **Contenta AI** (`ai-video-editor`) | SaaS em produção: vídeo longo vira cortes prontos (transcrição, escolha de trechos com IA, enquadramento no rosto em GPU, legenda), com cobrança por crédito, Stripe e PIX | A Web Makers **constrói e opera produto de IA de verdade**, com cliente pagando, não só "configura chatbot" |
| **Posiciona** (`posiciona`) | Do posicionamento da marca à postagem automática no Instagram: briefing → perfil → pauta do mês → arte com IA → aprovação → publicação | IA que faz o **marketing do pequeno negócio** sem tirar o dono do controle: nada publica sem o clique dele |
| **FENIXX Uniformes** (`atende-ai`) | Site, catálogo, estoque com grade, PDV no balcão, fiscal (NF-e), etiqueta, financeiro, CRM | O FDE em estado puro: **engenheiro dentro da loja**, até a impressora de cupom do caixa. 285 checagens provando que o estoque e o caixa fecham |
| **Renan Camargo** (`docs/clientes/`) | Console de campanhas e criativos com IA, com custo por peça medido | A IA entra **onde dá retorno**: o vídeo real do cliente vale mais que o gerado, e a proposta diz isso |
| **Canaã Pallets** e Google Ads | Gestão de anúncios pela MCC, com API própria | Mídia paga com medição, e franqueza sobre o que não rende (search local é fio de água) |
| **Growth Kit** (`scripts/growth/`) | Fábrica de criativos e anúncios dep-free, com gate humano | A própria Web Makers usa IA na operação dela |

### O método é o ativo mais vendável

Posiciona e Contenta rodam no mesmo modo de trabalho (FRAMEWORK.md dos dois, empacotado em `kit-framework-agentes/`):
spec aprovada antes de construir, entrega em ondas, um time de agentes de IA por especialidade (backend, frontend,
design, marketing, comercial, dados), um tech lead que integra e verifica em produção, e **o dono entrando em só três
pontos**: aprova o plano, responde as perguntas que já vêm com opções, confirma a próxima etapa. Tudo visível num
painel.

Isso explica **como uma empresa pequena entrega o que antes pedia uma equipe**, e é a resposta para a objeção número
um do cliente ("vocês dão conta?"). Traduzido, vira a seção "Como a gente trabalha" (seção 6).

---

## 3. FDE em linguagem de empresário

O cliente local não sabe o que é FDE, LLM, agente, RAG, spec ou integração via API, e não precisa saber. Ele sabe o que
é perder a tarde respondendo WhatsApp, digitar a mesma coisa em dois sistemas e não ter tempo de postar.

**A promessa FDE, sem jargão:** a gente vai até o seu negócio, senta do seu lado, vê como o trabalho é feito hoje e
coloca a IA para fazer a parte repetitiva. Depois fica por perto, acompanhando e melhorando.

### Dicionário (usar a coluna da direita em tudo que o cliente lê)

| Não falar | Falar |
|---|---|
| Forward deployed engineer | engenheiro que vai até você / engenheiro de IA dedicado à sua empresa |
| Agente de IA | assistente que trabalha sozinho / funcionário digital |
| LLM, modelo, Gemini, GPT | a IA |
| Integração via API | fazer os seus sistemas conversarem / acabar com a digitação dupla |
| Automação de processos | tirar o trabalho repetitivo da mão da sua equipe |
| Spec, escopo | o plano por escrito, que você aprova antes |
| Ondas, sprints | etapas curtas, e cada uma já resolve alguma coisa |
| Dashboard, observabilidade | um painel onde você vê tudo sem precisar perguntar |
| Human-in-the-loop, gate | nada vai ao ar sem o seu ok |
| LGPD, DPA | os dados dos seus clientes ficam protegidos |
| Deploy, produção | está funcionando |
| Chatbot | atendente no WhatsApp que responde na hora, até de madrugada |

### Três regras de tom

1. **Resultado antes da tecnologia.** "Responder o cliente em 1 minuto, até às 23h" antes de "atendimento com IA".
2. **IA que ajuda, não que substitui.** O pequeno empresário tem medo de perder o controle e de demitir quem é de
   confiança. A IA tira o trabalho chato do caminho da equipe dele.
3. **Exemplo do comércio da cidade, não do Vale do Silício.** Loja de uniforme, clínica, oficina, imobiliária,
   restaurante, escritório de contabilidade.

---

## 4. Posicionamento

**Para** donos de pequenas e médias empresas de Mogi Guaçu e região **que** sabem que a IA pode ajudar mas não têm
tempo nem equipe para descobrir como, **a Web Makers** é a empresa de IA da cidade que **vai até o seu negócio,
entende como você trabalha e coloca a IA para fazer o trabalho repetitivo**. **Diferente** de curso, ferramenta pronta
ou agência de site, **a gente não entrega um software e some**: um engenheiro acompanha, mede e melhora, e você só
decide o que importa.

### Big idea

A atual, *"Coloque seu negócio para trabalhar online"*, evolui sem quebrar a marca:

| Opção | Frase | Leitura |
|---|---|---|
| **A (recomendada)** | **Coloque a IA para trabalhar no seu negócio.** | Mantém a estrutura e o verbo da marca; troca "online" (2015) por "IA" (2026) |
| B | Seu negócio com um engenheiro de IA. Sem contratar um. | Mais FDE, mais concreta; boa como subtítulo da A |
| C | A IA que entende o seu negócio, porque a gente foi até lá. | Bonita, mas longa para anúncio |

**Recomendação:** A como título, B como subtítulo.

### Os três pilares (o que a Web Makers faz)

1. **Atender:** atendente no WhatsApp e no site que responde na hora, agenda, tira dúvida e passa para você só o
   que precisa de você.
2. **Vender e aparecer:** Instagram no automático (Posiciona), vídeos que viram cortes (Contenta), anúncios com
   medição, site que converte.
3. **Organizar a operação:** os sistemas conversando entre si, estoque, caixa, nota e planilhas sem digitação dupla,
   relatório que chega pronto (o caso FENIXX).

---

## 5. A oferta, em degraus

| Degrau | Nome sugerido | O que é | Como cobra | De onde vem |
|---|---|---|---|---|
| **0 · Entrada** | **Diagnóstico de IA grátis** | 1 h no seu negócio (ou por vídeo): mapeamos onde se perde tempo e dinheiro e entregamos por escrito 3 lugares onde a IA ajuda, com o que custa e o que devolve | grátis, sem compromisso | evolui o "Diagnóstico digital grátis" de hoje |
| **1 · Pronto para usar** | **Soluções Web Makers** | produtos próprios, com mensalidade fixa: Posiciona (Instagram), Contenta (vídeo), Atendente no WhatsApp, Site | mensal, preço de tabela | Posiciona e Contenta já existem; o atendente é o próximo produto a empacotar |
| **2 · Sob medida** | **Implantação de IA** | um projeto fechado: integrar sistemas, automatizar um processo, criar uma ferramenta interna | implantação + mensalidade de manutenção | FENIXX, console do Renan, plano Web Mastery |
| **3 · Dedicado** | **Engenheiro de IA residente** | o FDE de verdade: um engenheiro com horas fixas por mês para a sua empresa, presencial quando precisa, com painel e reunião mensal de resultado | mensalidade, contrato mínimo | o modelo de trabalho do Posiciona e do Contenta, vendido como serviço |

**Site** deixa de ser a vitrine e vira **parte da base**: "toda IA precisa de uma casa". Continua nos degraus 1 e 2,
e os planos Web Start e Web Boost seguem vendendo para quem chega pedindo site.

### Preço (proposta; quem decide é o dono)

Referências que já temos: automação e integração local a R$ 700–1.500/mês (pesquisa de jul/2026), console do Renan a
R$ 2.490/mês, Web Mastery "a partir de R$ 997", custo do Posiciona de R$ 19 a 132 por cliente por mês entre 5 e 20
clientes. Com isso:

| Degrau | Faixa sugerida | Observação |
|---|---|---|
| Diagnóstico | R$ 0 | o funil de topo; limitar a 4 por semana para caber na agenda |
| Posiciona | R$ 197–497/mês | definir na POS-33; o custo é quase todo fixo, então margem cresce com volume |
| Atendente no WhatsApp | implantação R$ 1.500–3.000 + R$ 397–797/mês | inclui o custo da IA com teto; conversa acima do teto é cobrada à parte |
| Implantação de IA | a partir de R$ 4.900 + manutenção | sempre com o plano por escrito aprovado antes (seção 6) |
| Engenheiro residente | R$ 2.900–5.900/mês, mínimo 3 meses | o teto é a agenda: **no máximo 3 a 4 residentes ao mesmo tempo** com a equipe de hoje |

O custo que pesa não é a IA, é a hora humana (conclusão do estudo do Renan). Por isso o residente é o degrau mais caro,
e o produto de prateleira o mais barato.

---

## 6. "Como a gente trabalha" (o método, contado para o cliente)

Versão para o site e para a proposta. Cada passo é o FRAMEWORK dos projetos, traduzido.

1. **A gente vai até você.** Sentamos no seu balcão, no seu escritório ou na sua cozinha e vemos como o trabalho é
   feito hoje. *(diagnóstico; FDE)*
2. **Você aprova o plano antes.** Escrevemos em uma página o que vai mudar, quanto custa e como vamos saber que deu
   certo. Nada é construído sem o seu ok. *(spec aprovada)*
3. **Entregamos em etapas curtas.** Cada etapa já resolve alguma coisa. Você não espera três meses para ver
   resultado. *(ondas)*
4. **Você só decide o que importa.** Quando precisamos de você, a pergunta já vem com as opções e a nossa
   recomendação. *(owner-action com opções)*
5. **Você vê tudo num painel.** O que está pronto, o que está andando e o que depende de você, sem precisar
   perguntar. *(painel do dono)*
6. **Nada vai ao ar sem a sua aprovação.** Post, anúncio, mensagem: a IA prepara, você aprova. *(gate humano; ads
   pausados; Posiciona não publica sem o clique)*

**Frase de fechamento:** *"Uma equipe inteira de IA trabalhando para você, e um engenheiro de verdade respondendo por
ela."*

---

## 7. Texto para o site (pronto para o Marketing implementar)

**Hero**
- Título: **Coloque a IA para trabalhar no seu negócio.**
- Subtítulo: Um engenheiro de IA vai até a sua empresa, entende como você trabalha e tira o trabalho repetitivo da
  mão da sua equipe. Sem você precisar contratar ninguém.
- Botão: **Quero meu diagnóstico de IA grátis**
- Mensagem do WhatsApp: "Olá! Vim do site da Web Makers e quero o diagnóstico de IA grátis para o meu negócio."

**Números do hero** (trocar só por número que a gente consegue provar):
- "1 h" · para o diagnóstico no seu negócio
- "DDD 19" · empresa da cidade, atendimento presencial (mantém, é o diferencial real)
- terceiro número: **um resultado medido de um cliente** (ex.: horas por semana economizadas na FENIXX), só com o
  número conferido. O "+18h economizadas por semana" de hoje não tem fonte nos projetos; tirar até ter.

**Seção "O que a IA faz no seu negócio"** (os três pilares da seção 4, com um exemplo do comércio local em cada)
- Atender: "A loja fecha às 18h. O WhatsApp continua respondendo preço, prazo e horário, e agenda a visita."
- Vender e aparecer: "Você grava um vídeo de 20 minutos. Na semana, ele vira 5 reels com legenda, postados no
  horário certo."
- Organizar: "Vendeu no balcão, o estoque baixa, a nota sai e o financeiro já sabe. Ninguém digita duas vezes."

**Seção "Quem já tem a IA trabalhando"** (cases; ver decisão D5)
- FENIXX Uniformes: do estoque no caderno ao PDV com nota e etiqueta, no balcão da loja.
- Contenta AI: o produto de vídeo com IA que a própria Web Makers construiu e opera.
- Posiciona: o Instagram de pequenas marcas, do posicionamento ao post agendado.

**FAQ novo**
- *Preciso entender de IA?* Não. Você entende do seu negócio; a gente entende de IA.
- *E se a IA errar?* Ela prepara, você aprova. Nada vai para o seu cliente sem passar por você, até você decidir que
  pode.
- *Os dados dos meus clientes ficam seguros?* Ficam na sua conta, protegidos, e usados só para o seu negócio.
  *(antes de publicar a frase "não usamos para treinar IA", fechar as perguntas de LGPD do handoff do hub v2:
  AssemblyAI, Gemini pago, Modal)*
- *Vou ter que trocar meus sistemas?* Quase nunca. A gente faz o que você já usa conversar entre si.
- *Quanto custa?* O diagnóstico é grátis. Depois, você recebe o plano por escrito com o preço antes de decidir.
- *Vocês são daqui mesmo?* Somos de Mogi Guaçu. Dá para tomar um café e conversar.

---

## 8. O que muda dentro de casa

| Onde | Mudança | Projeto no Jira |
|---|---|---|
| `components/data/siteData.js`, `Hero.jsx`, `Solutions.jsx`, `Faq.jsx` | copy da seção 7, pilares no lugar das 4 áreas, seção "Como a gente trabalha" | WMS |
| `config/brand/tokens.json` | `tagline` e `offer` novos (mantém paleta e voz) | WMS |
| `components/gpt/ChatGptChat.jsx` + `pages/api/send-to-jira.js` | triagem com os novos serviços (`servico-atendimento-ia`, `servico-posiciona`, `servico-implantacao-ia`, `servico-residente`) para as labels do LEAD baterem com a oferta | WMS |
| Google Ads (`config/google-ads/pesquisa-local.json`) | testar termos de IA ("automação whatsapp", "inteligência artificial para empresas") ao lado dos de site; o search local continua fio de água, então orçamento baixo | WMS |
| Growth Kit (`briefs/`) | briefs novos: "engenheiro de IA na sua empresa", "WhatsApp que responde de madrugada", "vídeo vira 5 reels" | WMS |
| Instagram orgânico | série "IA no comércio de Mogi Guaçu": um processo local por semana, antes e depois | WMS |
| Portfólio `WM` | Epic de iniciativa "Reposicionamento IA" com as issues acima, label `bu-webmakers` | WM |
| Kit de agentes | empacotar `kit-framework-agentes/` como a "metodologia" que entra na proposta do degrau 2 e 3 | OPS |

---

## 9. Decisões do dono

**Respondido em 2026-12-16: "aprovo as recomendações".** Vale a coluna Recomendação de cada linha.

| # | Pergunta | Opções | Recomendação |
|---|---|---|---|
| **D1** | Big idea | A "Coloque a IA para trabalhar no seu negócio" · B "Seu negócio com um engenheiro de IA" · C "A IA que entende o seu negócio" | **A** no título, **B** no subtítulo |
| **D2** | Nome do degrau 3 (FDE) | A "Engenheiro de IA residente" · B "Engenheiro de IA dedicado" · C "IA de plantão" | **A**: "residente" diz que ele vem até você |
| **D3** | Preço do residente | A R$ 2.900/mês (meio período leve) · B R$ 4.500/mês · C só sob proposta | **C no site, A como âncora na conversa**, até ter 2 residentes e medir as horas reais |
| **D4** | Site na vitrine | A some da home, vira página interna · B fica como um dos produtos de prateleira · C continua como hoje | **B** |
| **D5** | Cases públicos | A FENIXX com nome e números (pedir autorização) · B FENIXX anônima ("loja de uniformes de Mogi Guaçu") · C só produtos próprios | **A**, com B como reserva se a FENIXX não autorizar |
| **D6** | Posiciona no site com o nome provisório? | A sim, com selo "novo" · B como "Instagram no automático", sem nome · C esperar o nome definitivo | **B** até o nome sair |
| **D7** | Promessa de dados ("não treinamos IA com seus dados") | A publicar já · B publicar depois de fechar as respostas de AssemblyAI, Gemini e Modal | **B** |

---

## 10. Riscos

1. **"IA" virou palavra vaga.** Todo mundo diz que faz IA. A defesa é falar de resultado e de processo concreto, nunca
   de tecnologia, e mostrar o que já roda.
2. **FDE não escala com uma pessoa.** O residente vende hora de engenheiro. Teto de 3 a 4 residentes; acima disso,
   empurrar para o produto de prateleira. O método com agentes é o que estica a capacidade, não o que a elimina.
3. **Promessa de dados sem lastro.** Ver D7. Uma frase de LGPD errada no site é risco legal, não de marketing.
4. **Custo de IA sem teto.** O Gemini varia 6× entre modelos e um modelo dobra de preço em 01/01/2027
   (SERVICOS_E_CUSTOS §5). Toda mensalidade com IA embutida precisa de teto de uso no contrato.
5. **Meta Pixel ainda não instalado.** Campanha paga da nova oferta no Meta continua gastando sem sinal. Instalar
   antes de anunciar.
6. **Contenta e Posiciona têm Jira e marca próprios.** No site da Web Makers eles aparecem como prova ("a gente
   constrói produto de IA"), sem confundir o cliente do Contenta, que é criador de conteúdo do Brasil todo.

---

## 11. Próximos passos, em ondas

| Onda | O quê |
|---|---|
| **0** | Dono responde D1 a D7. Pedir à FENIXX autorização e um número medido (D5) |
| **1** | Site: hero, pilares, método, FAQ, triagem do chat com os novos serviços, tokens da marca |
| **2** | Empacotar o Atendente no WhatsApp como produto de prateleira (spec no modelo do kit) e a proposta-padrão do residente |
| **3** | Conteúdo: série orgânica no Instagram, briefs do Growth Kit, termos de IA no Google Ads com orçamento baixo |
| **4** | Meta Pixel instalado e a primeira campanha paga da oferta "Diagnóstico de IA grátis", criada pausada |

---

## 12. Registro de execução

| Data | O quê |
|---|---|
| 2026-12-16 | Dono aprovou D1–D7 com as recomendações |
| 2026-12-16 | **Onda 1 no site (local, sem deploy):** hero com a big idea nova (D1); 3 pilares com exemplo local (`Solutions`); seção nova "Como a gente trabalha" com o card do engenheiro de IA residente, preço sob proposta (`Method`, D2, D3); FAQ novo (`Faq`, sem a promessa de treino, D7); planos mantidos como prateleira (D4); faixa escura, navbar, mega menu, rodapé, título e descrição da página; o "+18h" saiu do hero e do cartão ilustrativo; triagem do chat com os serviços novos (`servico-atendente-no-whatsapp`, `servico-instagram-no-automatico`, `servico-automatizar-um-processo`, `servico-engenheiro-de-ia-dedicado`, `servico-site-ou-loja-virtual`); `tokens.json` com big idea, tagline, pitch, oferta e regra de copy novos. Posiciona aparece como "Instagram no automático", sem o nome (D6). FENIXX ainda não aparece no site: depende da autorização (D5) |
| 2026-12-16 | **Bug corrigido no caminho:** `ChatGptChat.jsx` importava `tailwindcss/tailwind.css`, uma segunda cópia do Tailwind cujo reset vinha depois do `globals.css`. No site no ar o `h1` do hero renderiza com 16px por causa disso. Import removido |
| 2026-12-16 | **D5 liberada pelo dono:** a FENIXX entra na faixa de clientes (sem link: o domínio próprio não responde) e numa seção nova "Quem já tem a IA trabalhando" (`Cases`), ao lado do Contenta AI e do Instagram no automático. A nota fiscal da FENIXX fica fora do texto até a emissão em produção estar confirmada |

**Pendente:** um número medido de resultado da FENIXX (ex.: horas por semana economizadas) para o terceiro número do hero.
