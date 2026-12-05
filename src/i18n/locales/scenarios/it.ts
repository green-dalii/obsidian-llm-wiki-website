import type { ScenariosTranslation } from './types';

export const it: ScenariosTranslation = {
  scenarios: [
    {
      id: 'daily-life',
      label: 'Vita quotidiana',
      icon: 'heart',
      filename: 'sleep-hygiene.md',
      sourceNoteContext: 'Un pezzo sulla salute salvato a gennaio, letto di sfuggita e mai più aperto. Fasi del sonno, debito di sonno, e quali abitudini cambiano davvero le cose.',
      sourceNote: `# Perché dormiamo: cosa conta davvero

Note dal libro di Matthew Walker, più qualche controllo incrociato.

Il sonno è la cosa più efficace che possiamo fare per rimettere a posto cervello e corpo.

## Architettura del sonno
- NREM fase 3 (sonno profondo): recupero fisico, difese immunitarie
- REM: elaborazione delle emozioni, creatività, consolidamento della memoria
- Un ciclo dura ~90 minuti, l'ideale sono 4-5 cicli a notte

## Quanto costa il debito di sonno
- Dopo una settimana a 6h per notte: le prestazioni cognitive equivalgono a 0,05% di alcolemia
- Il debito cronico è associato all'Alzheimer: la pulizia del sistema glinfatico cala del 60%
- Con 5h di sonno il testosterone cala del 10–15% in uomini giovani e sani

## Igiene del sonno, in pratica
- Camera a 18–19°C
- Niente luce blu per 90 minuti prima di dormire: la melanopsina ha il picco a 480nm
- La caffeina ha un'emivita di 6 ore: l'ultima tazza prima delle 14
- Conta più svegliarsi sempre alla stessa ora che addormentarsi alla stessa ora

## Domande aperte
- I sonnellini compensano il debito notturno? Le prove sono contrastanti
- Melatonina: 0,3 mg funzionano quanto 3 mg. Quasi tutti gli integratori sono sovradosati.`,
      extractedItems: [
        { name: 'Matthew Walker', type: 'entity', lineIdx: 0 },
        { name: 'Sistema glinfatico', type: 'entity', lineIdx: 0 },
        { name: 'Architettura del sonno', type: 'concept', lineIdx: 0 },
        { name: 'Debito di sonno', type: 'concept', lineIdx: 0 },
        { name: 'Caffeina', type: 'entity', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Sistema glinfatico', path: 'wiki/entities/glymphatic-system.md', tags: ['Neuroscienze', 'Cervello'], summary: "Il sistema che smaltisce i rifiuti del cervello e lavora soprattutto nel sonno profondo. La privazione cronica di sonno riduce la pulizia glinfatica fino al 60%: è uno dei fili che legano il sonno scarso al rischio di Alzheimer." },
        { title: 'Matthew Walker', path: 'wiki/entities/matthew-walker.md', tags: ['Scienziato', 'Autore'], summary: 'Neuroscienziato e ricercatore del sonno, autore di "Why We Sleep". Ha mostrato quanto conta il sonno profondo per la pulizia glinfatica e quanto si accumula il costo cognitivo del debito di sonno.' },
        { title: 'Architettura del sonno', path: 'wiki/concepts/sleep-architecture.md', tags: ['Neuroscienze', 'Sonno'], summary: 'Com\'è organizzata una notte: NREM fase 3 per il recupero fisico e le difese immunitarie, REM per le emozioni e la memoria. Ogni ciclo dura circa 90 minuti, e l\'ideale sarebbe farne 4-5.' },
        { title: 'Debito di sonno', path: 'wiki/concepts/sleep-debt.md', tags: ['Salute', 'Cognizione'], summary: 'La somma di tutte le notti corte. Dopo una settimana a 6 ore per notte le prestazioni cognitive equivalgono a 0,05% di alcolemia. Si collega a squilibri ormonali, sensibilità insulinica ridotta e corteccia prefrontale sotto stress.' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 3 }, { from: 1, to: 0 }, { from: 1, to: 3 },
        { from: 2, to: 3 }, { from: 2, to: 4 }, { from: 3, to: 5 },
      ],
      chatQuestion: 'In che modo la privazione cronica di sonno influisce sulla salute del cervello a lungo termine?',
      chatAnswerLead: { text: 'La [[privazione cronica di sonno]] compromette il [[sistema glinfatico]], il meccanismo che smaltisce i rifiuti del cervello durante il sonno profondo. Con un sonno scarso che dura mesi la pulizia cala fino al 60%, ed è da lì che passa il legame con le malattie neurodegenerative.' },
      chatAnswerDetail: "Oltre alla parte glinfatica, il debito di sonno abbassa il testosterone (10–15% in meno con 5 ore per notte), peggiora la sensibilità all'insulina e mette sotto stress la corteccia prefrontale, cioè l'area che decide e che tiene a freno gli impulsi.",
      chatSource: 'sleep-hygiene.md',
    },

    {
      id: 'reading',
      label: 'Lettura profonda',
      icon: 'book-open',
      filename: 'thinking-fast-and-slow.md',
      sourceNoteContext: 'Le tue note su Pensieri lenti e veloci, scritte in una settimana. Soprattutto le parti che hanno cambiato il modo in cui decidi.',
      sourceNote: `# Pensieri lenti e veloci — note di lettura

Il modello a due processi di Kahneman. La tesi: ci crediamo razionali, ma a decidere
è un Sistema 1 intuitivo che sbaglia sempre negli stessi modi.

## Sistema 1 e Sistema 2
- Sistema 1: veloce, automatico, senza sforzo. Riconosce una faccia, sente l'ostilità
  in una voce, risponde a 2+2. Sempre acceso.
- Sistema 2: lento, deliberato, faticoso. Fa 17×24, compila la dichiarazione dei
  redditi, controlla se un ragionamento fila. Il guaio è che quasi sempre si limita
  ad approvare quello che ha già deciso il Sistema 1.

Il problema di fondo: il Sistema 2 è pigro. Approva i giudizi lampo del Sistema 1
senza verificarli, ed è da lì che vengono quasi tutti i bias.

## Euristiche e bias che contano

**Euristica della disponibilità**
Giudichiamo quanto è frequente una cosa da quanto è facile ricordarne un esempio.
Gli attacchi di squalo sembrano più comuni delle complicanze del diabete perché ne
parlano tutti, e il diabete uccide 200.000 volte più persone in un anno.

**Ancoraggio**
Un numero visto prima tira i giudizi che vengono dopo. Agli agenti immobiliari a cui
si mostra una richiesta alta la stima sale del 15% rispetto a quelli a cui se ne
mostra una bassa, anche quando giurano che il numero non li ha toccati. L'effetto è
inconscio.

**Avversione alla perdita**
Perdere pesa il doppio di quanto faccia piacere guadagnare la stessa cifra. Da
qui: si tengono le azioni in perdita e si vendono quelle in guadagno; "spedizione
gratuita" converte più di "5 € di sconto"; un taglio di stipendio fa rabbia anche
quando, al netto dell'inflazione, lo stipendio è salito.

## Teoria del prospetto (il Nobel)
L'utilità dipende dal punto di partenza, non dall'importo. Un bonus da 1.000 € è una
bella notizia; lo stesso bonus quando al collega ne hanno dato 2.000 è una perdita.

## Cosa me ne porto via
- Prima di una decisione grossa forzo il Sistema 2: scrivo il problema, elenco i bias
  che potrebbero entrare in gioco, ci dormo sopra.
- Riunioni: non dare mai il primo numero, se non vuoi ancorare tutti.
- Soldi: automatizzo (Sistema 1) quello che posso, così la spesa d'impulso non arriva
  al risparmio.

## Cose a cui sto ancora pensando
- Il Sistema 1 si può allenare? Il colpo d'occhio dei grandi maestri di scacchi dice
  di sì.
- Ci sono campi in cui il Sistema 1 batte il Sistema 2?
- E con gli LLM? Sono puro Sistema 2, o sanno simulare l'intuizione?`,
      extractedItems: [
        { name: 'Daniel Kahneman', type: 'entity', lineIdx: 0 },
        { name: 'Sistema 1', type: 'concept', lineIdx: 0 },
        { name: 'Sistema 2', type: 'concept', lineIdx: 0 },
        { name: 'Euristica della disponibilità', type: 'concept', lineIdx: 0 },
        { name: 'Ancoraggio', type: 'concept', lineIdx: 0 },
        { name: 'Avversione alla perdita', type: 'concept', lineIdx: 0 },
        { name: 'Teoria del prospetto', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Daniel Kahneman', path: 'wiki/entities/daniel-kahneman.md', tags: ['Psicologo', 'Nobel'], summary: "Psicologo israelo-americano, Nobel per l'economia nel 2002 con la teoria del prospetto. Il lavoro fatto con Amos Tversky ha fondato l'economia comportamentale e ha messo in fila i bias che governano le nostre decisioni." },
        { title: 'Sistema 1', path: 'wiki/concepts/system-1.md', tags: ['Cognizione', 'Psicologia'], summary: 'Il pensiero veloce, automatico, che non costa fatica e non si spegne mai. Riconosce gli schemi, spara giudizi, si fida dell\'intuito. È anche la fonte della maggior parte dei bias, perché lavora sotto la soglia della consapevolezza.' },
        { title: 'Sistema 2', path: 'wiki/concepts/system-2.md', tags: ['Cognizione', 'Psicologia'], summary: 'Il pensiero lento, deliberato, faticoso: ragionamento complesso, analisi logica, decisioni prese con la testa. È pigro per costruzione e spesso si limita ad approvare i giudizi del Sistema 1 senza verificarli.' },
        { title: 'Effetto ancoraggio', path: 'wiki/concepts/anchoring-effect.md', tags: ['Bias', 'Decisioni'], summary: "Il bias per cui il primo numero che vedi sposta tutti i giudizi che vengono dopo. Funziona anche quando sai che c'è: negli esperimenti controllati gli esperti che negano di esserne stati influenzati mostrano l'effetto per intero." },
        { title: 'Teoria del prospetto', path: 'wiki/concepts/prospect-theory.md', tags: ['Economia comportamentale', 'Psicologia'], summary: "Kahneman e Tversky: valutiamo gli esiti rispetto a un punto di riferimento, non in assoluto. L'utilità dipende dalla cornice, e lo stesso risultato cambia sapore a seconda di come ce lo raccontano." },
      ],
      links: [
        { from: 0, to: 1 }, { from: 0, to: 4 }, { from: 1, to: 2 }, { from: 1, to: 3 },
        { from: 3, to: 4 }, { from: 0, to: 5 }, { from: 4, to: 5 },
      ],
      chatQuestion: 'Come dialogano Sistema 1 e Sistema 2 quando devi decidere?',
      chatAnswerLead: { text: 'Il [[Sistema 1]] produce intuizioni e giudizi lampo di continuo, e il [[Sistema 2]] quasi sempre li approva senza controllare. Per decidere bene bisogna accendere il [[Sistema 2]] apposta: scrivere il problema, elencare i bias possibili, dormirci sopra.' },
      chatAnswerDetail: 'Il punto di Kahneman è che il Sistema 2 non è un controllo affidabile del Sistema 1: va acceso con uno sforzo cosciente e, quando si accende, spesso si limita a dare una forma ragionevole a quello che il Sistema 1 aveva già scelto.',
      chatSource: 'thinking-fast-and-slow.md',
    },

    {
      id: 'inspiration',
      label: 'Ispirazione',
      icon: 'scissors',
      filename: 'thinking-clippings.md',
      sourceNoteContext: 'Sei mesi di ritagli: saggi, interviste, un post scritto alle due di notte. Sembrano tutti parlare della stessa cosa, e non hai mai capito quale.',
      sourceNote: `# Modelli mentali e pensiero — raccolta di ritagli

Raccolta alla rinfusa. Aggiungo quando lo stesso modello mentale mi ricompare in due
libri o in due conversazioni diverse.

## Fatti e credenze
> Ritagliato da James Clear
"Per muoversi nel mondo serve un'idea abbastanza precisa di com'è fatto. Ma 'precisa'
non è l'unica cosa che interessa alla nostra testa: se adottare una credenza promette
una ricompensa, la adottiamo volentieri. Così una credenza falsa può restare in piedi
non perché è vera, ma perché ci serve a stare con i nostri."

## Pensare con la propria testa
> Ritagliato da Paul Graham
"Ci sono lavori che non puoi fare bene se pensi come pensano gli altri. Il guaio è
che quasi nessuno sa dire dove sta, in mezzo: chi è più conformista è sicuro di essere
indipendente, e chi lo è davvero teme di non esserlo abbastanza."

## Pensiero di secondo ordine
> Ritagliato da Farnam Street
"Il pensiero di primo ordine è quello che viene subito, e ci arriva quasi chiunque. Il
secondo ordine è seguire la catena di conseguenze di una decisione. Molti risultati
fuori misura nascono da decisioni che al primo ordine sembrano negative e al secondo
sono positive."

## Inversione
> Ritagliato da Farnam Street
"L'idea dell'inversione è non guardare un problema da una parte sola: giralo avanti e
indietro. Charlie Munger: 'Mi basta sapere dove morirò, così non ci vado.'"

## Previsioni
> Ritagliato da Morgan Housel
"Quasi tutti i problemi sono più complicati di come sembrano, e quasi tutte le
soluzioni dovrebbero essere più semplici di come sono. Leggi meno previsioni e più
storia. Studia più fallimenti e meno successi."

## Cosa voglio collegare
- Fatti e credenze → serve a stare insieme agli altri?
- Secondo ordine + inversione → tutti e due premiano la profondità
- Lo spettro di Graham → come faccio a sapere dove sto io?`,
      extractedItems: [
        { name: 'James Clear', type: 'entity', lineIdx: 0 },
        { name: 'Paul Graham', type: 'entity', lineIdx: 0 },
        { name: 'Charlie Munger', type: 'entity', lineIdx: 0 },
        { name: 'Pensiero di secondo ordine', type: 'concept', lineIdx: 0 },
        { name: 'Inversione', type: 'concept', lineIdx: 0 },
        { name: 'Indipendenza di pensiero', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'James Clear', path: 'wiki/entities/james-clear.md', tags: ['Autore', 'Abitudini'], summary: 'Autore di "Atomic Habits" e di molto altro sul comportamento umano. Gli interessa perché teniamo credenze false e quanto l\'identità di gruppo decida cosa ci convince.' },
        { title: 'Paul Graham', path: 'wiki/entities/paul-graham.md', tags: ['Fondatore', 'Saggista'], summary: 'Fondatore di Y Combinator e saggista. In "How to Think for Yourself" scompone il pensiero indipendente in tre pezzi: precisione verso i fatti, resistenza al conformismo, curiosità.' },
        { title: 'Pensiero di secondo ordine', path: 'wiki/concepts/second-order-thinking.md', tags: ['Modello mentale', 'Decisioni'], summary: 'Seguire le conseguenze di una decisione oltre il primo effetto. Molti risultati fuori misura vengono da scelte che al primo giro sembrano perdenti. La tecnica: chiedersi "e poi?" finché non finiscono le risposte.' },
        { title: 'Inversione', path: 'wiki/concepts/inversion.md', tags: ['Modello mentale', 'Decisioni'], summary: 'Guardare un problema anche al contrario. Invece di chiederti come ottenere un risultato, chiediti come essere sicuro di ottenere l\'opposto, e poi evita quelle cose. "È più facile evitare la stupidità che cercare il genio."' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 1, to: 3 }, { from: 2, to: 3 }, { from: 0, to: 1 },
        { from: 1, to: 4 }, { from: 0, to: 5 }, { from: 3, to: 4 },
      ],
      chatQuestion: "Che cosa hanno in comune il pensiero di secondo ordine e l'inversione?",
      chatAnswerLead: { text: "Il [[pensiero di secondo ordine]] e l'[[inversione]] premiano tutti e due la profondità, e tutti e due chiedono di resistere alla prima intuizione del [[Sistema 1]]. Il secondo ordine segue le conseguenze in avanti, l'inversione segue i fallimenti all'indietro." },
      chatAnswerDetail: "La differenza: il secondo ordine aggiunge (e poi che succede?), l'inversione toglie (cosa devo evitare?). Insieme fanno un buon metodo: prima butti via le opzioni sbagliate con l'inversione, poi valuti quelle che restano col secondo ordine.",
      chatSource: 'thinking-clippings.md',
    },

    {
      id: 'creation',
      label: 'Creazione di contenuti',
      icon: 'mic',
      filename: 'podcast-episode-plan.md',
      sourceNoteContext: "Il documento con cui prepari una puntata: chi è l'ospite, le domande da non dimenticare, la forma che vuoi dare alla conversazione.",
      sourceNote: `# The Knowledge Stack — puntata 12

Ospite: Andy Matuschak (ricercatore indipendente, ex Apple, ex Khan Academy)
Tema: "Strumenti per pensare e il futuro della lettura"

## Chi è l'ospite
- Ha guidato R&S in Khan Academy sugli algoritmi di apprendimento per padronanza
- In Apple ha lavorato alle prime iniziative educative per iPad
- Ora dirige un laboratorio indipendente sugli strumenti per pensare
- Noto per: le "evergreen notes" e la pratica di lavorare in pubblico
- Il suo saggio "Why books don't work" ha acceso un dibattito nel mondo PKM

## Le domande che contano
1. Hai scritto che "i libri non funzionano": quasi tutti dimenticano il 90% di quello
   che leggono. Che aspetto avrebbe un mezzo che funziona?
2. Le tue evergreen notes puntano su atomicità e sintesi progressiva. In cosa è diverso
   dal prendere appunti come si è sempre fatto?
3. Hai detto chiaro che tra la ricerca sugli strumenti per pensare e l'uso normale c'è
   un buco. Qual è l'ostacolo più grosso?
4. Adesso che un LLM risponde su qualsiasi libro in un secondo, che ruolo resta alla
   lettura umana nel 2026?
5. La tua ricerca è aperta fino in fondo, pubblichi pensieri a metà ogni giorno. Non fa
   rumore? Come tieni insieme profondità e velocità?

## Riferimenti da citare
- Matuschak, A. (2019). "Why books don't work"
- Nielsen, M. (2018). "Augmenting human intellect"
- Engelbart, D. (1962). "Augmenting Human Intellect" — la demo delle demo

## Da decidere dopo l'intervista
- Leggo tutto il saggio sulle evergreen notes di Andy prima di registrare?
- Serve un secondo ospite per il controcanto?
- Registriamo in audio asincrono o in video?`,
      extractedItems: [
        { name: 'Andy Matuschak', type: 'entity', lineIdx: 0 },
        { name: 'Khan Academy', type: 'entity', lineIdx: 0 },
        { name: 'Douglas Engelbart', type: 'entity', lineIdx: 0 },
        { name: 'Evergreen Notes', type: 'concept', lineIdx: 0 },
        { name: 'Strumenti per pensare', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Andy Matuschak', path: 'wiki/entities/andy-matuschak.md', tags: ['Ricercatore', 'PKM'], summary: 'Ricercatore indipendente che studia gli strumenti per pensare. Prima in Khan Academy, prima ancora in Apple. Lo conoscono per "Why books don\'t work" e per le evergreen notes, note atomiche e collegate tra loro.' },
        { title: 'Khan Academy', path: 'wiki/entities/khan-academy.md', tags: ['Istruzione', 'Non profit'], summary: "Piattaforma educativa online fondata da Sal Khan, nota per l'apprendimento per padronanza e per la flipped classroom. Matuschak ci ha diretto la R&S sui sistemi di apprendimento adattivo." },
        { title: 'Evergreen Notes', path: 'wiki/concepts/evergreen-notes.md', tags: ['PKM', 'Metodo'], summary: 'Un modo di prendere appunti che punta su atomicità, concetto e sintesi progressiva: una nota per idea, intitolata al concetto e non alla fonte, rifinita nel tempo invece di accumulare pensieri di passaggio.' },
        { title: 'Strumenti per pensare', path: 'wiki/concepts/tools-for-thought.md', tags: ['Tecnologia', 'Cognizione'], summary: "Software e sistemi che allargano il pensiero, la memoria e la creatività. La cosa comincia con Engelbart nel 1962. Il nodo ancora aperto: far uscire i prototipi dai laboratori." },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 1 }, { from: 2, to: 3 }, { from: 1, to: 3 },
        { from: 0, to: 4 }, { from: 2, to: 5 }, { from: 4, to: 5 },
      ],
      chatQuestion: "Che differenza c'è tra evergreen notes e prendere appunti come si è sempre fatto?",
      chatAnswerLead: { text: "Le [[evergreen notes]] sono scritte per restare utili ed essere rifinite nel tempo; gli appunti normali catturano un pensiero e servono a ricordarlo per poco. Le prime puntano su [[atomicità]] (un'idea per nota), [[concetto]] (il titolo è il concetto, non la fonte) e [[sintesi progressiva]] (più livelli di riassunto)." },
      chatAnswerDetail: 'Il salto è da "cosa ho letto" a "cosa penso io". Gli appunti normali registrano la fonte; le evergreen notes registrano quello che hai capito. Per questo si possono combinare: due note atomiche si collegano e nasce un\'idea nuova senza rileggere niente.',
      chatSource: 'podcast-episode-plan.md',
    },

    {
      id: 'academic',
      label: 'Ricerca accademica',
      icon: 'microscope',
      filename: 'attention-is-all-you-need.md',
      sourceNoteContext: 'Le note su Attention Is All You Need, scritte per il gruppo di lettura, con i paragrafi che hai dovuto leggere due volte segnati a margine.',
      sourceNote: `# Attention Is All You Need — note

L'articolo che ha chiuso i conti con le RNN e ha aperto la strada al Transformer.
Vaswani et al., 2017.

## L'idea
Invece di leggere i token uno dopo l'altro come una RNN, si elabora tutto in parallelo
con l'"attention": ogni token guarda tutti gli altri e decide quali contano.
L'intuizione: la sequenza era il collo di bottiglia, non una qualità.

## Tre pezzi di attenzione
- Self-Attention: ogni parola guarda tutte le altre parole della frase. È così che si
  tengono le dipendenze lunghe, quelle che una RNN perde dopo ~50 token.
- Multi-Head Attention: 8 attention in parallelo, ognuna impara un tipo di relazione
  (sintassi, significato, a cosa si riferisce un pronome). I risultati si concatenano.
  Ogni testa si specializza in qualcosa.
- Scaled Dot-Product: Q·K^T diviso per sqrt(d_k). Senza quello scaling i gradienti
  esplodono quando le dimensioni crescono.

## Positional Encoding
Senza ricorrenza il modello non sa in che ordine stanno le parole. Rimedio: si sommano
agli embedding onde seno e coseno a frequenze diverse. Così l'ordine c'è senza
aggiungere parametri.

## Perché ha cambiato tutto
- Si addestra in parallelo: le RNN andavano token per token, il Transformer prende la
  sequenza intera, e quindi si può scalare
- Dipendenze lunghe: la RNN si ricordava ~50 token, il Transformer non ha un limite
  fisso (lo decide la finestra di contesto, passata da 512 a oltre 1M)
- Da questo articolo arrivano BERT (2018), GPT (2018+) e ogni LLM di oggi

## Domande aperte
- L'attention è la forma definitiva? Gli State Space Model (Mamba, S4) attaccano il
  costo quadratico dell'attention
- Le teste multiple imparano cose diverse o si ripetono?`,
      extractedItems: [
        { name: 'Vaswani et al.', type: 'entity', lineIdx: 0 },
        { name: 'Google Brain', type: 'entity', lineIdx: 0 },
        { name: 'BERT', type: 'entity', lineIdx: 0 },
        { name: 'Self-Attention', type: 'concept', lineIdx: 0 },
        { name: 'Multi-Head Attention', type: 'concept', lineIdx: 0 },
        { name: 'Positional Encoding', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Vaswani et al.', path: 'wiki/entities/vaswani-et-al.md', tags: ['AI', 'Ricercatori'], summary: 'Il gruppo di Google Brain che nel 2017 ha pubblicato "Attention Is All You Need" e tirato fuori il Transformer. Da lì sono sparite le RNN, l\'addestramento è diventato parallelo e sono arrivati BERT, GPT e tutto il resto.' },
        { title: 'BERT', path: 'wiki/entities/bert.md', tags: ['AI', 'NLP'], summary: 'Bidirectional Encoder Representations from Transformers, Google 2018. Costruito sullo stack di encoder del Transformer, ha fatto il pieno di risultati su 11 task NLP e ha mostrato quanto rende pre-addestrare e poi rifinire.' },
        { title: 'Self-Attention', path: 'wiki/concepts/self-attention.md', tags: ['AI', 'NLP'], summary: 'Il meccanismo centrale: ogni token guarda tutti gli altri insieme e pesa le relazioni. È quello che permette di elaborare in parallelo e di tenere dipendenze più lunghe dei ~50 token di una RNN.' },
        { title: 'Multi-Head Attention', path: 'wiki/concepts/multi-head-attention.md', tags: ['AI', 'NLP'], summary: 'Più attention in parallelo (di solito 8 teste), ognuna su un tipo di relazione diverso: sintassi, significato, coreferenze. Gli output si concatenano e si proiettano, così il modello guarda più sottospazi insieme.' },
        { title: 'Positional Encoding', path: 'wiki/concepts/positional-encoding.md', tags: ['AI', 'NLP'], summary: "Il Transformer non ha un ordine interno, perché elabora tutto insieme. Il positional encoding aggiunge agli embedding onde seno e coseno a frequenze diverse: l'ordine entra senza parametri da addestrare." },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 1 }, { from: 2, to: 3 }, { from: 2, to: 4 },
        { from: 3, to: 4 }, { from: 1, to: 5 },
      ],
      chatQuestion: "L'attention è la forma definitiva, o gli State Space Model la sostituiranno?",
      chatAnswerLead: { text: "L'[[attention]] non è l'ultima parola: gli [[State Space Model]] (Mamba, S4) stanno già attaccando il suo costo O(n²). Gli SSM crescono in modo [[lineare]] con la lunghezza della sequenza e restano competitivi sul contesto lungo." },
      chatAnswerDetail: "Però l'attention ha un vantaggio che non si butta via: ogni LLM serio (GPT, Claude, Gemini) è costruito così, e le GPU sono ottimizzate per moltiplicare matrici. Gli SSM devono dimostrare superiorità pratica su larga scala, non solo efficienza teorica.",
      chatSource: 'attention-is-all-you-need.md',
    },

    {
      id: 'business',
      label: 'Business',
      icon: 'trending-up',
      filename: 'stripe-strategy.md',
      sourceNoteContext: "Una nota di strategia scritta la sera prima del consiglio: come fa soldi l'azienda, da dove è arrivata la crescita e cosa potrebbe romperla.",
      sourceNote: `# Come è cambiata la strategia di Stripe

## Da strumento per sviluppatori a infrastruttura dell'economia

Stripe è partita come "7 righe di codice per accettare pagamenti". Ma detta così la
strategia non si vede: non hanno vinto rendendo i pagamenti più facili, hanno vinto
facendo dello sviluppatore il compratore.

## Le mosse
- Distribuzione API-first: ogni sviluppatore che integra Stripe diventa un sostenitore
  interno. Per le PMI non serve un team di vendita
- Prodotto composto: Payments → Billing → Tax → Treasury → Issuing. Ogni pezzo usa i
  dati di quello prima. Il costo di cambiare cresce in fretta: un processore di
  pagamenti lo sostituisci, il tuo stack finanziario intero no
- Salto del circuito delle carte: le integrazioni dirette con Visa e Mastercard
  tagliano fuori gli acquirer. Si stimano 15–25 bps di margine in più rispetto a chi
  passa dagli acquirer vecchi

## Come entrano i soldi
- 2,9% + $0.30 per transazione (pagamenti base)
- Billing, Tax e Radar: un altro 0,4–0,8% per transazione
- Una fetta di ricavo che cresce, dai prodotti che non sono pagamenti (Link, Capital,
  Atlas)
- Volume totale stimato oltre 1.000 miliardi di dollari (2023), che vuol dire oltre 14
  miliardi di ricavo netto

## Posizione competitiva
- contro Adyen: Stripe vince sull'esperienza per gli sviluppatori, Adyen
  sull'enterprise
- contro Square: Stripe è nata online, Square al punto vendita. Le due si stanno
  avvicinando
- minaccia: i merchant grandi che si costruiscono il pagamento in casa (Shopify,
  DoorDash)

## Domande aperte
- Stripe può crescere senza entrare nel credito?
- Cina e Sud-Est asiatico sono ancora fermi: barriera regolatoria o scelta?`,
      extractedItems: [
        { name: 'Stripe', type: 'entity', lineIdx: 0 },
        { name: 'Visa', type: 'entity', lineIdx: 0 },
        { name: 'Mastercard', type: 'entity', lineIdx: 0 },
        { name: 'Distribuzione API-first', type: 'concept', lineIdx: 0 },
        { name: 'Prodotto composto', type: 'concept', lineIdx: 0 },
        { name: 'Economia dei circuiti di carte', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Stripe', path: 'wiki/entities/stripe.md', tags: ['Fintech', 'SaaS'], summary: 'Infrastruttura di pagamento fondata nel 2010. La strategia: distribuzione API-first che punta sugli sviluppatori come compratori, poi prodotti che si incastrano (Billing, Tax, Treasury, Issuing). Volume stimato oltre 1.000 miliardi di dollari e più di 14 miliardi di ricavo netto.' },
        { title: 'Visa & Mastercard', path: 'wiki/entities/visa-mastercard.md', tags: ['Fintech', 'Circuiti'], summary: "I due circuiti di carte che passano la maggior parte dei pagamenti dei consumatori. Chi processa pagamenti deve passarci: un'integrazione diretta che salta gli acquirer può valere 15–25 bps di margine in più." },
        { title: 'Distribuzione API-first', path: 'wiki/concepts/api-first-distribution.md', tags: ['Strategia', 'Go-to-market'], summary: "Andare al mercato dall'API, puntando agli sviluppatori. Ogni integratore diventa un sostenitore dentro la sua azienda, e l'adozione sale dal basso senza squadre di vendita. Stripe è il caso da manuale." },
        { title: 'Strategia di prodotto composto', path: 'wiki/concepts/compound-product.md', tags: ['Strategia', 'Prodotto'], summary: 'Costruire prodotti che si tengono: ogni pezzo nuovo usa i dati di quello prima. Il costo di cambiare cresce in fretta. Sostituire un pezzo è facile, sostituire tutto lo stack è quasi impossibile.' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 1 }, { from: 2, to: 3 }, { from: 1, to: 3 },
        { from: 1, to: 4 }, { from: 3, to: 5 }, { from: 4, to: 5 },
      ],
      chatQuestion: 'Stripe può continuare a crescere senza entrare nel credito?',
      chatAnswerLead: { text: '[[Stripe]] ha davanti un tetto classico: i margini sul processing si stringono (2,9% + $0.30 è già sotto pressione per via di chi si costruisce i pagamenti in casa, come Shopify e DoorDash). O allarga in servizi vicini con margini più alti (credito, capital), o accetta di crescere meno.' },
      chatAnswerDetail: 'La risposta di Stripe è la strategia di prodotto composto: ogni livello si appoggia a quello prima, e più lo stack cresce più è difficile sostituirlo. Però il credito è il servizio finanziario con i margini più alti, ed è quello in cui Stripe si è mossa con più cautela.',
      chatSource: 'stripe-strategy.md',
    },
  ],
};
