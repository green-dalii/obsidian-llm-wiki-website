import type { ScenariosTranslation } from './types';

export const pt: ScenariosTranslation = {
  scenarios: [
    {
      id: 'daily-life',
      label: 'Vida diária',
      icon: 'heart',
      filename: 'sleep-hygiene.md',
      sourceNoteContext: 'Um artigo de saúde que você salvou em janeiro, passou os olhos uma vez e nunca abriu de novo. Fases do sono, dívida de sono e o que muda alguma coisa na prática.',
      sourceNote: `# Por Que Dormimos: O Que Ficou

Autor: Matthew Walker, neurocientista do sono em Stanford.

Dormir é a coisa mais eficaz que existe para resetar o cérebro e o corpo.

## Arquitetura do Sono
- NREM estágio 3 (sono profundo): recuperação física, sistema imunológico
- REM: processamento emocional, criatividade, consolidação da memória
- Cada ciclo dura uns 90 min; o ideal são 4 a 5 por noite

## O Preço da Dívida de Sono
- Uma semana dormindo 6h por noite: o desempenho cognitivo equivale a 0,05% de álcool no sangue
- Dívida crônica de sono ligada ao Alzheimer — a limpeza do sistema glinfático cai 60%
- 5h de sono → a testosterona cai 10–15% em homens jovens e saudáveis

## Higiene do Sono Que Funciona
- Quarto entre 18 e 19°C
- Nada de luz azul 90 min antes de dormir — a melanopsina é mais sensível em 480nm
- Meia-vida da cafeína: 6h. Último café antes das 14h
- Acordar sempre no mesmo horário importa mais do que deitar sempre no mesmo horário

## Perguntas em Aberto
- Cochilo compensa a noite mal dormida? As evidências se contradizem
- Melatonina: 0,3mg funciona tanto quanto 3mg. Quase todo suplemento é superdosado.`,
      extractedItems: [
        { name: 'Matthew Walker', type: 'entity', lineIdx: 0 },
        { name: 'Sistema Glinfático', type: 'entity', lineIdx: 0 },
        { name: 'Arquitetura do Sono', type: 'concept', lineIdx: 0 },
        { name: 'Dívida de Sono', type: 'concept', lineIdx: 0 },
        { name: 'Cafeína', type: 'entity', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Sistema Glinfático', path: 'wiki/entities/glymphatic-system.md', tags: ['Neurociência', 'Cérebro'], summary: 'O sistema que o cérebro usa para tirar o resíduo, e que trabalha principalmente durante o sono profundo. Com privação crônica de sono a limpeza cai até 60%, o que liga sono ruim a risco de Alzheimer.' },
        { title: 'Matthew Walker', path: 'wiki/entities/matthew-walker.md', tags: ['Cientista', 'Autor'], summary: 'Neurocientista e pesquisador do sono, autor de "Por Que Dormimos". Mostrou o papel do sono profundo na limpeza glinfática e o custo cognitivo que a dívida de sono acumula.' },
        { title: 'Arquitetura do Sono', path: 'wiki/concepts/sleep-architecture.md', tags: ['Neurociência', 'Sono'], summary: 'A estrutura dos ciclos de sono: NREM estágio 3 para recuperação física e sistema imunológico, REM para processamento emocional e consolidação da memória. Cada ciclo dura uns 90 minutos, e o ideal são 4 a 5 por noite.' },
        { title: 'Dívida de Sono', path: 'wiki/concepts/sleep-debt.md', tags: ['Saúde', 'Cognição'], summary: 'O que se acumula quando você dorme pouco. Depois de uma semana a 6h por noite, o desempenho cognitivo equivale a 0,05% de álcool no sangue. Aparece junto com desequilíbrio hormonal, perda de sensibilidade à insulina e desgaste do córtex pré-frontal.' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 3 }, { from: 1, to: 0 }, { from: 1, to: 3 },
        { from: 2, to: 3 }, { from: 2, to: 4 }, { from: 3, to: 5 },
      ],
      chatQuestion: 'Como a privação crônica de sono afeta a saúde do cérebro a longo prazo?',
      chatAnswerLead: { text: '[[Privação crônica de sono]] prejudica o [[sistema glinfático]] — o mecanismo que limpa o resíduo do cérebro e que só trabalha no sono profundo. Com sono ruim por muito tempo, essa limpeza cai até 60%, e daí vem a ligação direta com o risco de doenças neurodegenerativas.' },
      chatAnswerDetail: 'Além disso, a dívida de sono mexe com a produção de testosterona (queda de 10–15% com 5h de sono), piora a sensibilidade à insulina e desgasta o córtex pré-frontal — a área que toma as decisões e freia os impulsos.',
      chatSource: 'sleep-hygiene.md',
    },

    {
      id: 'reading',
      label: 'Leitura profunda',
      icon: 'book-open',
      filename: 'thinking-fast-and-slow.md',
      sourceNoteContext: 'Suas próprias notas de Rápido e Devagar, escritas ao longo de uma semana. Principalmente as partes que mudaram o seu jeito de decidir.',
      sourceNote: `# Rápido e Devagar — notas de leitura

O modelo de dois sistemas de Kahneman. A tese: a gente acredita que é racional,
mas quem manda é um Sistema 1 intuitivo que erra sempre do mesmo jeito.

## Sistema 1 e Sistema 2
- Sistema 1: rápido, automático, sem esforço. Reconhece rosto, percebe hostilidade
  na voz, responde 2+2. Nunca desliga.
- Sistema 2: lento, deliberado, custa esforço. Faz 17×24, preenche imposto de renda,
  confere se um argumento fecha. Na dúvida, entrega para o Sistema 1.

O problema central: o Sistema 2 é preguiçoso. Ele aceita o julgamento instantâneo do
Sistema 1 sem conferir. É daí que vem a maior parte dos vieses cognitivos.

## Heurísticas e vieses que importam

**Disponibilidade**
A gente mede frequência pela facilidade com que lembra de exemplos. Ataque de tubarão
parece mais comum do que complicação de diabetes porque a mídia mostra um e esconde
o outro — e a diabetes mata 200 mil vezes mais gente por ano.

**Ancoragem**
Um número na sua frente ancora o que vem depois. Corretores de imóvel que veem um
preço de anúncio 15% mais alto avaliam 15% mais alto, mesmo jurando que a âncora não
pesou. O efeito é inconsciente.

**Aversão à perda**
A dor de perder é umas duas vezes maior do que o prazer de ganhar o mesmo tanto. Por isso:
- as pessoas seguram a ação que caiu e vendem a que subiu (efeito de disposição)
- "frete grátis" vende mais do que "US$ 5 de desconto"
- corte de salário revolta, mesmo quando o salário corrigido pela inflação subiu

## Teoria das Perspectivas (o insight do Nobel)
A utilidade depende de um ponto de referência. A gente avalia o resultado em relação
a onde estava, não em termos absolutos. Um bônus de US$ 1.000 parece ótimo; um bônus
de US$ 1.000 quando o colega recebeu US$ 2.000 parece prejuízo.

## O que eu levo disso
- Antes de uma decisão grande, force o Sistema 2: escreva o problema, liste os vieses
  que podem estar no meio, durma em cima.
- Reunião: nunca mostre um número primeiro, a menos que queira ancorar a conversa.
- Dinheiro: automatize as decisões para o Sistema 1 proteger a poupança do gasto por
  impulso. Configura uma vez e esquece.

## O que eu ainda estou pensando
- Dá para treinar o Sistema 1? O reconhecimento de padrão dos grandes mestres de xadrez sugere que sim.
- Existe área em que o Sistema 1 ganha do Sistema 2? (Blink ou deliberação?)
- Como isso conversa com LLM? LLM é Sistema 2 puro, ou consegue simular a intuição do Sistema 1?`,
      extractedItems: [
        { name: 'Daniel Kahneman', type: 'entity', lineIdx: 0 },
        { name: 'Sistema 1', type: 'concept', lineIdx: 0 },
        { name: 'Sistema 2', type: 'concept', lineIdx: 0 },
        { name: 'Disponibilidade', type: 'concept', lineIdx: 0 },
        { name: 'Ancoragem', type: 'concept', lineIdx: 0 },
        { name: 'Aversão à Perda', type: 'concept', lineIdx: 0 },
        { name: 'Teoria das Perspectivas', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Daniel Kahneman', path: 'wiki/entities/daniel-kahneman.md', tags: ['Psicólogo', 'Nobel'], summary: 'Psicólogo israelense-americano que ganhou o Nobel de Economia de 2002 pela Teoria das Perspectivas. Com Amos Tversky, fundou a economia comportamental e mostrou os vieses sistemáticos que governam a decisão humana.' },
        { title: 'Sistema 1', path: 'wiki/concepts/system-1.md', tags: ['Cognição', 'Psicologia'], summary: 'O pensamento rápido, automático e sem esforço, que não para nunca. Reconhece padrão, julga na hora e depende da intuição. É a origem da maioria dos vieses cognitivos porque trabalha abaixo da consciência.' },
        { title: 'Sistema 2', path: 'wiki/concepts/system-2.md', tags: ['Cognição', 'Psicologia'], summary: 'O pensamento lento, deliberado e caro, que faz o raciocínio complexo, a análise lógica e a decisão consciente. É preguiçoso por construção e muitas vezes aceita o julgamento do Sistema 1 sem conferir.' },
        { title: 'Efeito de Ancoragem', path: 'wiki/concepts/anchoring-effect.md', tags: ['Viés', 'Decisão'], summary: 'O viés em que um número inicial puxa desproporcionalmente todos os julgamentos seguintes. Funciona inconscientemente: até um especialista que jura não ter sido influenciado mostra o efeito inteiro em experimento controlado.' },
        { title: 'Teoria das Perspectivas', path: 'wiki/concepts/prospect-theory.md', tags: ['Economia comportamental', 'Psicologia'], summary: 'Desenvolvida por Kahneman e Tversky, mostra que as pessoas avaliam o resultado em relação a um ponto de referência, não em termos absolutos. O mesmo resultado parece diferente dependendo do enquadramento.' },
      ],
      links: [
        { from: 0, to: 1 }, { from: 0, to: 4 }, { from: 1, to: 2 }, { from: 1, to: 3 },
        { from: 3, to: 4 }, { from: 0, to: 5 }, { from: 4, to: 5 },
      ],
      chatQuestion: 'Como o Sistema 1 e o Sistema 2 trabalham juntos na hora de decidir?',
      chatAnswerLead: { text: '[[Sistema 1]] produz intuição e julgamento instantâneo o tempo todo, e na maior parte do tempo o [[Sistema 2]] só referenda o que ele já decidiu, sem conferir nada. Para decidir bem é preciso forçar o [[Sistema 2]] a entrar: escrever o problema, listar os vieses que podem estar no meio e dormir em cima antes de agir.' },
      chatAnswerDetail: 'O ponto central de Kahneman é que o Sistema 2 não é uma checagem confiável do Sistema 1. Ele só liga com esforço consciente e, no mais das vezes, apenas dá uma justificativa para o que o Sistema 1 já tinha decidido.',
      chatSource: 'thinking-fast-and-slow.md',
    },

    {
      id: 'inspiration',
      label: 'Inspiração',
      icon: 'scissors',
      filename: 'thinking-clippings.md',
      sourceNoteContext: 'Seis meses de recortes: ensaios, entrevistas, um post escrito às 2 da manhã. Todos parecem falar da mesma coisa, e você nunca descobriu qual é.',
      sourceNote: `# Modelos Mentais e Pensamento — Recortes

Coleção solta. Vou acrescentando sempre que um modelo mental aparece em mais de um
livro ou conversa.

## Sobre fatos e crenças
> Recorte do James Clear
"A gente precisa de uma visão do mundo razoavelmente correta para circular nele. Mas
'correta' não é a única coisa que a nossa cabeça prioriza. Se o cérebro antevê uma
recompensa por adotar uma crença, ele adota na hora. O resultado é que crença falsa
se sustenta não porque é verdadeira, mas porque serve para alguma coisa social — ela
ajuda a gente a ficar junto do grupo."

## Como pensar por conta própria
> Recorte do Paul Graham
"Tem trabalho que só sai bem se você pensar diferente dos seus pares. A
dificuldade é que as pessoas quase sempre erram a própria posição nessa escala. Quem
é mais convencional tem certeza de que é independente; quem é de fato independente se
preocupa em não ser independente o suficiente."

## Pensamento de segunda ordem
> Recorte do Farnam Street
"Pensamento de primeira ordem é raso e todo mundo dá conta. Pensamento de segunda
ordem é o exercício de seguir a corrente de consequências que sai de uma decisão.
Muito resultado fora do comum vem de decisões que são negativas de primeira ordem e
positivas de segunda ordem."

## Inversão
> Recorte do Farnam Street
"A ideia central da inversão é não atacar um problema difícil por um lado só. Olhe para
frente e para trás. Charlie Munger: 'Só quero saber onde vou morrer, para nunca ir
lá.'"

## Sobre previsão
> Recorte do Morgan Housel
"A maioria dos problemas é mais complicada do que parece, mas a maioria das soluções
deveria ser mais simples do que é. Leia menos previsão e mais história. Estude mais
fracasso e menos sucesso."

## O que eu quero ligar
- Fatos x crenças → mecanismo de vínculo social?
- Segunda ordem + inversão → as duas premiam profundidade, não amplitude
- A escala do Graham → independência de pensamento se treina? Como sei em que ponto
  estou de verdade?`,
      extractedItems: [
        { name: 'James Clear', type: 'entity', lineIdx: 0 },
        { name: 'Paul Graham', type: 'entity', lineIdx: 0 },
        { name: 'Charlie Munger', type: 'entity', lineIdx: 0 },
        { name: 'Pensamento de Segunda Ordem', type: 'concept', lineIdx: 0 },
        { name: 'Inversão', type: 'concept', lineIdx: 0 },
        { name: 'Independência de Pensamento', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'James Clear', path: 'wiki/entities/james-clear.md', tags: ['Autor', 'Hábitos'], summary: 'Autor de "Hábitos Atômicos" e escritor sobre decisão, hábito e comportamento humano. O trabalho dele explora por que a gente sustenta crença falsa e como a identidade social molda o que parece convincente.' },
        { title: 'Paul Graham', path: 'wiki/entities/paul-graham.md', tags: ['Fundador', 'Ensaísta'], summary: 'Um dos fundadores da Y Combinator e ensaísta influente sobre startup, tecnologia e pensamento. O ensaio "How to Think for Yourself" separa a independência de pensamento em três partes: escrúpulo com a verdade, resistência à conformidade e curiosidade.' },
        { title: 'Pensamento de Segunda Ordem', path: 'wiki/concepts/second-order-thinking.md', tags: ['Modelo mental', 'Decisão'], summary: 'O exercício de seguir a corrente de consequências para além do resultado imediato. Muito resultado fora do comum vem de decisões que são negativas de primeira ordem e positivas de segunda. A pergunta que faz o trabalho: "e depois?"' },
        { title: 'Inversão', path: 'wiki/concepts/inversion.md', tags: ['Modelo mental', 'Decisão'], summary: 'Um jeito de resolver problema olhando para frente e para trás. Em vez de perguntar como chegar a um resultado, pergunte como garantir o contrário — e depois fuja disso. "Evitar a burrice é mais fácil do que buscar a genialidade."' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 1, to: 3 }, { from: 2, to: 3 }, { from: 0, to: 1 },
        { from: 1, to: 4 }, { from: 0, to: 5 }, { from: 3, to: 4 },
      ],
      chatQuestion: 'Qual é o fio que liga o Pensamento de Segunda Ordem e a Inversão?',
      chatAnswerLead: { text: '[[Pensamento de Segunda Ordem]] e [[Inversão]] premiam profundidade, não amplitude, e cobram a mesma coisa: resistir à intuição imediata do Sistema 1. A segunda ordem segue a consequência para frente; a inversão segue o fracasso para trás. Nas duas, o óbvio é o ponto de partida, nunca o de chegada.' },
      chatAnswerDetail: 'Onde elas se separam: segunda ordem soma (o que mais acontece?), inversão subtrai (o que eu preciso evitar?). Juntas, viram um jeito de decidir — primeiro a inversão tira as opções ruins, depois a segunda ordem avalia as que sobraram.',
      chatSource: 'thinking-clippings.md',
    },

    {
      id: 'creation',
      label: 'Criação de conteúdo',
      icon: 'mic',
      filename: 'podcast-episode-plan.md',
      sourceNoteContext: 'Um documento de preparação de podcast. Quem é o convidado, as perguntas que você não pode esquecer e o formato que você quer para o episódio.',
      sourceNote: `# The Knowledge Stack — plano do episódio 12

Convidado: Dr. Andy Matuschak (pesquisador independente, ex-Apple, ex-Khan Academy)
Tema: "Ferramentas para o pensamento e o futuro da leitura"

## Quem é o convidado
- Liderou P&D na Khan Academy em algoritmos de aprendizado por domínio
- Trabalhou na Apple nas primeiras iniciativas de educação para iPad
- Hoje toca um laboratório de pesquisa independente sobre ferramentas para o pensamento
- Conhecido por: método das "evergreen notes" e pela prática de "pesquisar em público"
- O ensaio "Why books don't work" virou uma discussão grande na comunidade PKM

## Perguntas centrais
1. Você escreveu que "livros não funcionam" — a maioria das pessoas esquece 90% do
   que lê. Como seria um meio que funcionasse para transferir conhecimento?
2. Seu sistema de evergreen notes aposta em atomicidade e em resumo progressivo. No
   que ele é diferente do jeito tradicional de anotar?
3. Você fala bastante do abismo entre a pesquisa em ferramentas para o pensamento e o
   uso pelo público geral. Qual é o maior obstáculo?
4. Com um LLM respondendo na hora a pergunta sobre qualquer livro, qual é o papel da
   leitura humana em 2026?
5. Sua pesquisa é aberta ao extremo: você publica pensamento inacabado todo dia. Isso
   não vira ruído? Como você equilibra profundidade e velocidade?

## Referências para citar
- Matuschak, A. (2019). "Why books don't work"
- Nielsen, M. (2018). "Augmenting human intellect"
- Douglas Engelbart (1962), "Augmenting Human Intellect" — a mãe de todas as demos

## Depois da entrevista
- Preciso ler o ensaio completo de evergreen notes do Andy antes de gravar?
- Vou querer um segundo convidado para fazer contraponto?
- Gravação: mensagem de voz assíncrona ou vídeo ao vivo?`,
      extractedItems: [
        { name: 'Andy Matuschak', type: 'entity', lineIdx: 0 },
        { name: 'Khan Academy', type: 'entity', lineIdx: 0 },
        { name: 'Douglas Engelbart', type: 'entity', lineIdx: 0 },
        { name: 'Evergreen Notes', type: 'concept', lineIdx: 0 },
        { name: 'Ferramentas para o Pensamento', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Andy Matuschak', path: 'wiki/entities/andy-matuschak.md', tags: ['Pesquisador', 'PKM'], summary: 'Pesquisador independente que estuda ferramentas para o pensamento. Já passou pela Khan Academy e pela Apple. Ficou conhecido pelo ensaio "Why books don\'t work" e pelo método de evergreen notes, para um conhecimento atômico e ligado.' },
        { title: 'Khan Academy', path: 'wiki/entities/khan-academy.md', tags: ['Educação', 'Sem fins lucrativos'], summary: 'Plataforma de educação online fundada por Sal Khan. Ficou conhecida pelos algoritmos de aprendizado por domínio e pelo modelo de sala de aula invertida. Matuschak liderou P&D em sistemas adaptativos enquanto estava lá.' },
        { title: 'Evergreen Notes', path: 'wiki/concepts/evergreen-notes.md', tags: ['PKM', 'Método'], summary: 'Um jeito de anotar que aposta em atomicidade, em nomear pelo conceito e em resumir em camadas. A nota é escrita para servir para sempre e ser refinada aos poucos, em vez de guardar o pensamento do momento.' },
        { title: 'Ferramentas para o Pensamento', path: 'wiki/concepts/tools-for-thought.md', tags: ['Tecnologia', 'Cognição'], summary: 'Software e sistemas feitos para ampliar o pensamento, a memória e a criatividade. Começou com "Augmenting Human Intellect", do Engelbart, em 1962. O desafio continua o mesmo: levar o protótipo de pesquisa até o uso pelo público geral.' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 1 }, { from: 2, to: 3 }, { from: 1, to: 3 },
        { from: 0, to: 4 }, { from: 2, to: 5 }, { from: 4, to: 5 },
      ],
      chatQuestion: 'Qual é a diferença central entre evergreen notes e o jeito tradicional de anotar?',
      chatAnswerLead: { text: '[[Evergreen notes]] existem para servir para sempre e serem refinadas aos poucos, enquanto a nota tradicional guarda o pensamento do momento para lembrar depois. Evergreen notes trabalham com [[atomicidade]] (uma ideia por nota), [[nomear pelo conceito]] (o nome vem do conceito, não da fonte) e [[resumo progressivo]] (camadas de destilação).' },
      chatAnswerDetail: 'A virada é sair de "o que eu li?" para "no que eu acredito?". Nota tradicional é bibliográfica; evergreen note é epistêmica. Isso deixa as notas combináveis: dá para construir ideia nova ligando notas atômicas sem reler a fonte original.',
      chatSource: 'podcast-episode-plan.md',
    },

    {
      id: 'academic',
      label: 'Pesquisa acadêmica',
      icon: 'microscope',
      filename: 'attention-is-all-you-need.md',
      sourceNoteContext: 'Notas sobre Attention Is All You Need, escritas para o grupo de leitura de artigos, com os parágrafos que você teve que ler duas vezes marcados na margem.',
      sourceNote: `# Attention Is All You Need — notas

Vaswani et al., Google Brain, 2017.

O artigo que matou as RNNs e criou o Transformer.

## A ideia central
Em vez de processar token por token (jeito RNN), processa tudo em paralelo usando
"atenção": cada token olha para todos os outros e decide quais importam. O insight: o
processamento sequencial era o gargalo, não um recurso.

## Três mecanismos de atenção
- Self-Attention: cada palavra da frase atende a todas as outras. Isso captura
  dependência de longo alcance que a RNN perde depois de uns 50 tokens.
- Multi-Head Attention: roda 8 operações de atenção em paralelo, cada uma aprendendo
  um tipo de relação diferente (sintaxe, semântica, correferência). Junta os
  resultados no final. Cada cabeça se especializa em uma coisa.
- Scaled Dot-Product: a operação Q·K^T dividida por sqrt(d_k). Sem o fator de escala,
  o gradiente explode em dimensão alta.

## Positional Encoding
Sem recorrência, o modelo não faz ideia da ordem das palavras. A solução: somar ondas
de seno e cosseno de frequências diferentes ao embedding de entrada. O modelo ganha
posição sem ganhar parâmetro.

## Por que isso mudou tudo
- O treino virou paralelo (RNN treinava token a token; Transformer treina a sequência
  inteira de uma vez) → escala para conjunto de dados maior
- Dependência de longo alcance: RNN tinha memória de uns 50 tokens; Transformer não
  tem limite fixo (só a janela de contexto, que foi de 512 para mais de 1M)
- Este artigo levou direto a: BERT (2018), GPT (2018 em diante), todo LLM moderno

## Perguntas em aberto
- Atenção é a forma final? State Space Models (Mamba, S4) desafiam a complexidade
  quadrática da atenção
- Várias cabeças aprendem coisas distintas ou são redundantes?`,
      extractedItems: [
        { name: 'Vaswani et al.', type: 'entity', lineIdx: 0 },
        { name: 'Google Brain', type: 'entity', lineIdx: 0 },
        { name: 'BERT', type: 'entity', lineIdx: 0 },
        { name: 'Self-Attention', type: 'concept', lineIdx: 0 },
        { name: 'Multi-Head Attention', type: 'concept', lineIdx: 0 },
        { name: 'Positional Encoding', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Vaswani et al.', path: 'wiki/entities/vaswani-et-al.md', tags: ['IA', 'Pesquisadores'], summary: 'A equipe do Google Brain que publicou "Attention Is All You Need" em 2017 e apresentou a arquitetura Transformer. O trabalho aposentou as RNNs, viabilizou treino paralelo em escala e levou direto a BERT, GPT e a todo LLM moderno.' },
        { title: 'BERT', path: 'wiki/entities/bert.md', tags: ['IA', 'PLN'], summary: 'Bidirectional Encoder Representations from Transformers, publicado pelo Google em 2018. Construído em cima da pilha de encoders do Transformer, alcançou o estado da arte em 11 tarefas de PLN e mostrou o poder de pré-treinar e depois ajustar.' },
        { title: 'Self-Attention', path: 'wiki/concepts/self-attention.md', tags: ['IA', 'PLN'], summary: 'O mecanismo central do Transformer: cada token da sequência atende a todos os outros ao mesmo tempo, pesando as relações. Permite processar em paralelo e alcança dependência de longo alcance, além do limite de uns 50 tokens das RNNs.' },
        { title: 'Multi-Head Attention', path: 'wiki/concepts/multi-head-attention.md', tags: ['IA', 'PLN'], summary: 'Roda várias operações de atenção ao mesmo tempo (normalmente 8 cabeças), cada uma aprendendo um tipo de relação diferente (sintaxe, semântica, correferência). Os resultados são concatenados e projetados, o que permite atenção conjunta em subespaços diferentes.' },
        { title: 'Positional Encoding', path: 'wiki/concepts/positional-encoding.md', tags: ['IA', 'PLN'], summary: 'Como o Transformer processa todos os tokens em paralelo, ele não tem noção de ordem. O positional encoding soma ondas de seno e cosseno de frequências variadas ao embedding de entrada, codificando posição sem criar parâmetro treinável.' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 1 }, { from: 2, to: 3 }, { from: 2, to: 4 },
        { from: 3, to: 4 }, { from: 1, to: 5 },
      ],
      chatQuestion: 'A atenção é a forma final ou os State Space Models vão tomar o lugar dela?',
      chatAnswerLead: { text: '[[Atenção]] não é a forma final — os [[State Space Models]] (Mamba, S4) já estão batendo de frente com a complexidade O(n²) dela. Os SSMs chegam a um [[escalonamento linear]] com o tamanho da sequência e mantém desempenho competitivo em tarefa de contexto longo.' },
      chatAnswerDetail: 'Mesmo assim, a atenção tem uma vantagem de ecossistema enorme: todo LLM grande (GPT, Claude, Gemini) é construído em cima dela, e a GPU é otimizada para multiplicação de matriz. Para os SSMs tomarem o lugar inteiro, não basta ser eficiente na conta: precisa ser melhor na prática, em escala.',
      chatSource: 'attention-is-all-you-need.md',
    },

    {
      id: 'business',
      label: 'Negócios',
      icon: 'trending-up',
      filename: 'stripe-strategy.md',
      sourceNoteContext: 'Uma nota de estratégia escrita na véspera da reunião de conselho: como o negócio ganha dinheiro, de onde veio o crescimento e o que pode quebrar tudo.',
      sourceNote: `# A evolução estratégica da Stripe

## De ferramenta de desenvolvedor a infraestrutura econômica

A Stripe começou como "7 linhas de código para aceitar pagamento". O enquadramento
esconde a estratégia de verdade: eles não ganharam facilitando o pagamento — ganharam
fazendo do desenvolvedor o comprador.

## Movimentos estratégicos
- **Distribuição API-first**: todo desenvolvedor que integra a Stripe vira defensor
  interno. Não precisa de time de vendas no segmento SMB
- **Produto composto**: Pagamentos → Cobrança → Imposto → Tesouraria → Issuing. Cada
  produto usa o dado do anterior. O custo de troca cresce exponencialmente — dá para
  trocar o processador de pagamento, não dá para trocar a stack financeira inteira
- **Desvio da rede de cartões**: as integrações diretas da Stripe com Visa e Mastercard
  tiram o adquirente do meio. Estimativa de 15 a 25 bps de vantagem de margem sobre
  quem ainda passa por adquirente legado

## De onde vem a receita
- 2,9% + US$ 0,30 por transação (pagamento principal)
- Cobrança, Imposto e Radar: 0,4 a 0,8% a mais por transação
- Receita de produto fora do pagamento crescendo (Link, Capital, Atlas)
- Estimativa de US$ 1T+ de volume total de pagamento em 2023, o que dá uns US$ 14B+ de
  receita líquida

## Onde ela está na briga
- contra a Adyen: a Stripe ganha na experiência do desenvolvedor; a Adyen ganha no
  cliente grande
- contra a Square: Stripe é online primeiro, Square é maquininha primeiro. As duas
  estão convergindo
- ameaça: grandes comerciantes construindo por dentro (Shopify, DoorDash)

## Perguntas em aberto
- A Stripe cresce sem entrar em crédito ou em algo colado ao crédito?
- Expansão na China e no Sudeste Asiático ainda é mínima — barreira regulatória ou
  escolha?`,
      extractedItems: [
        { name: 'Stripe', type: 'entity', lineIdx: 0 },
        { name: 'Visa', type: 'entity', lineIdx: 0 },
        { name: 'Mastercard', type: 'entity', lineIdx: 0 },
        { name: 'Distribuição API-First', type: 'concept', lineIdx: 0 },
        { name: 'Produto Composto', type: 'concept', lineIdx: 0 },
        { name: 'Desvio da Rede de Cartões', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Stripe', path: 'wiki/entities/stripe.md', tags: ['Fintech', 'SaaS'], summary: 'Empresa de infraestrutura de pagamento fundada em 2010. A estratégia é distribuição API-first, com o desenvolvedor como comprador, e depois produto composto (Cobrança, Imposto, Tesouraria, Issuing). Estimativa de US$ 1T+ de volume e US$ 14B+ de receita líquida.' },
        { title: 'Visa & Mastercard', path: 'wiki/entities/visa-mastercard.md', tags: ['Fintech', 'Redes'], summary: 'As redes de cartão que processam a maior parte do pagamento do consumidor no mundo. O processador precisa conversar com a infraestrutura delas — a integração direta, sem adquirente, pode render de 15 a 25 bps de margem.' },
        { title: 'Distribuição API-First', path: 'wiki/concepts/api-first-distribution.md', tags: ['Estratégia', 'Go-to-market'], summary: 'Uma estratégia de entrada em que o produto chega por API, mirando o desenvolvedor. Cada integrador vira defensor interno e a adoção cresce de baixo para cima, sem time de vendas tradicional. A Stripe é o caso clássico.' },
        { title: 'Estratégia de Produto Composto', path: 'wiki/concepts/compound-product.md', tags: ['Estratégia', 'Produto'], summary: 'Construir produtos que se encaixam, cada camada usando o dado da anterior. O custo de troca cresce exponencialmente: trocar um produto é fácil, trocar a stack inteira é quase impossível.' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 1 }, { from: 2, to: 3 }, { from: 1, to: 3 },
        { from: 1, to: 4 }, { from: 3, to: 5 }, { from: 4, to: 5 },
      ],
      chatQuestion: 'A Stripe cresce sem entrar em crédito?',
      chatAnswerLead: { text: '[[Stripe]] está batendo num teto clássico: a margem de processamento de pagamento vem caindo (2,9% + US$ 0,30 já sofre com o build interno de Shopify e DoorDash). Ou ela entra em serviço adjacente de margem maior, como crédito e capital, ou aceita crescer menos.' },
      chatAnswerDetail: 'A resposta da Stripe é o produto composto: cada camada se apoia na anterior, o que deixa a stack inteira cada vez mais difícil de substituir. Só que crédito é o serviço financeiro de margem mais alta — e justamente o que a Stripe vem pisando com mais cuidado.',
      chatSource: 'stripe-strategy.md',
    },
  ],
};
