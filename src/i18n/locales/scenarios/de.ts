import type { ScenariosTranslation } from './types';

export const de: ScenariosTranslation = {
  scenarios: [
    {
      id: 'daily-life',
      label: 'Alltag',
      icon: 'heart',
      filename: 'sleep-hygiene.md',
      sourceNoteContext: 'Ein Gesundheitsartikel, im Januar gespeichert, einmal überflogen und nie wieder geöffnet. Schlafphasen, Schlafschuld und die Frage, welche Gewohnheiten wirklich etwas bringen.',
      sourceNote: `# Warum wir schlafen – Kernaussagen

Aus: Matthew Walker, „Why We Sleep“

Schlaf ist das Einzige, was Gehirn und Körper wirklich zurücksetzt.

## Schlafarchitektur
- NREM-Stadium 3 (Tiefschlaf): körperliche Erholung, Immunsystem
- REM: Gefühle verarbeiten, Erinnerungen festigen, kreativ werden
- Ein Zyklus dauert etwa 90 Min.; ideal sind 4–5 Zyklen pro Nacht

## Die Kosten von Schlafschuld
- Eine Woche mit 6 Std. pro Nacht: kognitive Leistung so schlecht wie mit 0,5 Promille im Blut
- Chronischer Schlafentzug wird mit Alzheimer in Verbindung gebracht
- Glymphatisches System: Müllabfuhr des Gehirns, arbeitet vor allem im Tiefschlaf; bei Schlafmangel bis zu 60 % weniger Clearance
- 5 Std. Schlaf: Testosteron sinkt bei gesunden jungen Männern um 10–15 %

## Praktische Schlafhygiene
- Schlafzimmer auf 18–19 °C
- 90 Min. vor dem Schlafen kein blaues Licht – Melanopsin ist bei 480 nm am empfindlichsten
- Koffein hat eine Halbwertszeit von 6 Std.; letzte Aufnahme vor 14 Uhr
- Immer zur gleichen Zeit aufstehen ist wichtiger als immer zur gleichen Zeit ins Bett

## Offene Fragen
- Gleichen Nickerchen die Schlafschuld der Nacht aus? Die Studienlage ist gemischt
- Melatonin: 0,3 mg wirkt so stark wie 3 mg. Die meisten Präparate sind überdosiert.`,
      extractedItems: [
        { name: 'Matthew Walker', type: 'entity', lineIdx: 0 },
        { name: 'Glymphatisches System', type: 'entity', lineIdx: 0 },
        { name: 'Schlafarchitektur', type: 'concept', lineIdx: 0 },
        { name: 'Schlafschuld', type: 'concept', lineIdx: 0 },
        { name: 'Koffein', type: 'entity', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Glymphatisches System', path: 'wiki/entities/glymphatic-system.md', tags: ['Neuroscience', 'Brain'], summary: 'Das Entsorgungssystem des Gehirns, das vor allem im Tiefschlaf arbeitet. Bei chronischem Schlafmangel sinkt seine Leistung um bis zu 60 % – daher der Zusammenhang zwischen schlechtem Schlaf und Alzheimer-Risiko.' },
        { title: 'Matthew Walker', path: 'wiki/entities/matthew-walker.md', tags: ['Scientist', 'Author'], summary: 'Schlafforscher und Neurowissenschaftler, Autor von „Why We Sleep“. Er hat gezeigt, wie wichtig Tiefschlaf für die glymphatische Clearance ist und was Schlafschuld kognitiv kostet.' },
        { title: 'Schlafarchitektur', path: 'wiki/concepts/sleep-architecture.md', tags: ['Neuroscience', 'Sleep'], summary: 'Der Aufbau der Schlafzyklen: NREM-Stadium 3 für körperliche Erholung und Immunsystem, REM für Gefühle und Gedächtnis. Ein Zyklus dauert etwa 90 Minuten, ideal sind vier bis fünf pro Nacht.' },
        { title: 'Schlafschuld', path: 'wiki/concepts/sleep-debt.md', tags: ['Health', 'Cognition'], summary: 'Was sich ansammelt, wenn über Wochen zu wenig Schlaf zusammenkommt. Nach einer Woche mit 6 Std. pro Nacht ist die kognitive Leistung etwa so schlecht wie mit 0,5 Promille im Blut. Dazu kommen hormonelle Störungen, schlechtere Insulinempfindlichkeit und Abbau im präfrontalen Kortex.' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 3 }, { from: 1, to: 0 }, { from: 1, to: 3 },
        { from: 2, to: 3 }, { from: 2, to: 4 }, { from: 3, to: 5 },
      ],
      chatQuestion: 'Was macht chronischer Schlafentzug langfristig mit dem Gehirn?',
      chatAnswerLead: { text: '[[Chronischer Schlafentzug]] lässt das glymphatische System im Tiefschlaf weniger arbeiten – bis zu 60 % weniger Clearance. Über Wochen wird daraus [[Schlafschuld]], und mit ihr steigt das Risiko für neurodegenerative Erkrankungen.' },
      chatAnswerDetail: 'Schlafschuld bleibt nicht beim Gehirn: Über Wochen drückt sie die Testosteronproduktion (10–15 % weniger bei 5 Std. Schlaf), macht die Zellen weniger empfindlich für Insulin und bremst den präfrontalen Kortex – die Stelle, an der Entscheidungen und Impulskontrolle sitzen.',
      chatSource: 'sleep-hygiene.md',
    },

    {
      id: 'reading',
      label: 'Lesen',
      icon: 'book-open',
      filename: 'thinking-fast-and-slow.md',
      sourceNoteContext: 'Deine eigenen Notizen zu „Thinking, Fast and Slow“, über eine Woche entstanden. Vor allem die Stellen, die deine Entscheidungen verändert haben.',
      sourceNote: `# Thinking, Fast and Slow – Lesenotizen

Daniel Kahnemans Modell mit zwei Systemen. Die These: Wir halten uns für rational,
aber das meiste steuert ein intuitives System 1, das systematisch danebenliegt.

## System 1 und System 2
- System 1: schnell, automatisch, mühelos. Erkennt Gesichter, hört Feindseligkeit
  aus einer Stimme, rechnet 2+2. Läuft immer.
- System 2: langsam, überlegt, anstrengend. Rechnet 17×24, füllt Steuerformulare
  aus, prüft, ob ein Argument logisch stimmt. Fällt gern auf System 1 zurück.

Das Kernproblem: System 2 ist faul. Es übernimmt die Schnellschüsse von System 1,
ohne sie zu prüfen. Daher kommen die meisten kognitiven Verzerrungen.

## Wichtige Heuristiken und Verzerrungen

**Verfügbarkeitsheuristik**
Wir schätzen Häufigkeiten danach, wie leicht uns Beispiele einfallen. Haiangriffe
wirken häufiger als Diabeteskomplikationen, weil die Medien sie lebhaft machen –
dabei sterben jährlich 200.000-mal mehr Menschen an Diabetes.

**Ankereffekt**
Eine einmal genannte Zahl verankert alle Urteile danach. Makler, denen man einen
hohen Preis zeigte, schätzten 15 % höher als die mit einem niedrigen – auch wenn
sie beschworen, der Anker habe nichts bewirkt. Der Effekt läuft unbewusst ab.

**Verlustaversion**
Verluste schmerzen etwa doppelt so stark, wie gleich große Gewinne guttun. Daher:
- Menschen halten Verlustpositionen und verkaufen Gewinner (Dispositionseffekt)
- „Kostenloser Versand“ wirkt besser als „5 € Rabatt“
- Lohnkürzungen lösen Empörung aus, selbst wenn inflationsbereinigt mehr gezahlt wird

## Prospekttheorie (dafür gab es den Nobelpreis)
Die Prospekttheorie sagt: Der Nutzen hängt vom Bezugspunkt ab. Wir bewerten
Ergebnisse relativ zu einem Referenzpunkt, nicht absolut. Ein Bonus von 1.000 €
fühlt sich großartig an. Wenn der Kollege 2.000 € bekommt, fühlt sich derselbe
Bonus wie ein Verlust an.

## Meine Erkenntnisse
- Vor jeder wichtigen Entscheidung System 2 einschalten: Problem aufschreiben,
  mögliche Verzerrungen notieren, eine Nacht darüber schlafen.
- Meetings: niemals als Erster eine Zahl nennen – außer du willst die Diskussion ankern.
- Persönliche Finanzen: Entscheidungen automatisieren (System 1), damit Ersparnisse
  impulsiven Käufen entgehen. Einmal einrichten, nie wieder anfassen.

## Fragen, die mich weiter beschäftigen
- Kann man System 1 trainieren? Schachgroßmeister mit ihrer Mustererkennung deuten auf ja.
- Gibt es Gebiete, in denen System 1 besser ist als System 2? (Blink vs. Deliberation?)
- Wie passt das zu LLM-Reasoning? Sind LLMs reines System 2, oder können sie
  System-1-Intuition simulieren?`,
      extractedItems: [
        { name: 'Daniel Kahneman', type: 'entity', lineIdx: 0 },
        { name: 'System 1', type: 'concept', lineIdx: 0 },
        { name: 'System 2', type: 'concept', lineIdx: 0 },
        { name: 'Verfügbarkeitsheuristik', type: 'concept', lineIdx: 0 },
        { name: 'Ankereffekt', type: 'concept', lineIdx: 0 },
        { name: 'Verlustaversion', type: 'concept', lineIdx: 0 },
        { name: 'Prospekttheorie', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Daniel Kahneman', path: 'wiki/entities/daniel-kahneman.md', tags: ['Psychologist', 'Nobel Laureate'], summary: 'Israelisch-US-amerikanischer Psychologe, 2002 Nobelpreis für Wirtschaftswissenschaften für die Prospekttheorie. Seine Arbeit mit Amos Tversky begründete die Verhaltensökonomie und zeigte, wie systematisch Menschen sich verschätzen.' },
        { title: 'System 1', path: 'wiki/concepts/system-1.md', tags: ['Cognition', 'Psychology'], summary: 'Das schnelle, automatische, mühelose Denken, das ständig läuft. Es erkennt Muster, fällt spontane Urteile, verlässt sich auf Intuition. Weil es unterhalb des Bewusstseins arbeitet, kommt von hier der größte Teil der kognitiven Verzerrungen.' },
        { title: 'System 2', path: 'wiki/concepts/system-2.md', tags: ['Cognition', 'Psychology'], summary: 'Das langsame, überlegte, anstrengende Denken: zuständig für schwierige Schlüsse, logische Prüfung, bewusste Entscheidungen. Von Natur aus faul – meistens übernimmt es ungeprüft, was System 1 schon entschieden hat.' },
        { title: 'Ankereffekt', path: 'wiki/concepts/anchoring-effect.md', tags: ['Bias', 'Decision-Making'], summary: 'Kognitive Verzerrung: Eine Zahl, die man einmal gehört hat, zieht alle Urteile danach in ihre Richtung. Der Effekt läuft unbewusst ab – selbst Fachleute, die jeden Einfluss bestreiten, zeigen ihn im Experiment in voller Stärke.' },
        { title: 'Prospekttheorie', path: 'wiki/concepts/prospect-theory.md', tags: ['Behavioral Economics', 'Psychology'], summary: 'Kahneman und Tversky haben gezeigt, dass Menschen Ergebnisse am Bezugspunkt messen, nicht absolut. Der Nutzen hängt vom Bezugspunkt ab – dasselbe Ergebnis fühlt sich je nach Darstellung anders an.' },
      ],
      links: [
        { from: 0, to: 1 }, { from: 0, to: 4 }, { from: 1, to: 2 }, { from: 1, to: 3 },
        { from: 3, to: 4 }, { from: 0, to: 5 }, { from: 4, to: 5 },
      ],
      chatQuestion: 'Wie spielen System 1 und System 2 bei einer Entscheidung zusammen?',
      chatAnswerLead: { text: '[[System 1]] wirft laufend Intuitionen und Schnellurteile ein, und [[System 2]] übernimmt sie meist ungeprüft. Für gute Entscheidungen musst du [[System 2]] bewusst einschalten: Problem aufschreiben, mögliche Verzerrungen notieren, eine Nacht darüber schlafen.' },
      chatAnswerDetail: 'Kahnemans wichtigste Einsicht: System 2 kontrolliert System 1 nicht zuverlässig. Du musst es bewusst einschalten, und meistens rationalisiert es nur, was System 1 längst entschieden hat.',
      chatSource: 'thinking-fast-and-slow.md',
    },

    {
      id: 'inspiration',
      label: 'Inspiration',
      icon: 'scissors',
      filename: 'thinking-clippings.md',
      sourceNoteContext: 'Ein halbes Jahr Clippings: Essays, Interviews, ein Blogbeitrag von zwei Uhr nachts. Sie scheinen alle dasselbe zu meinen, und du hast nie herausgefunden, was.',
      sourceNote: `# Mentale Modelle & Denken – Clippings

Zufällige Sammlung. Ich ergänze sie, sobald ein mentales Modell in mehreren
Büchern oder Gesprächen auftaucht.

## Über Fakten und Überzeugungen
> Aus einem Clip von James Clear
„Menschen brauchen eine halbwegs stimmige Sicht auf die Welt, um sich in ihr
zurechtzufinden. Aber ‚stimmig‘ ist nicht das Einzige, worauf unser Kopf achtet.
Wenn ein Gehirn für eine bestimmte Überzeugung eine Belohnung erwartet, nimmt es
sie gern an. Das Ergebnis: Menschen halten falsche Überzeugungen nicht, weil sie
wahr sind, sondern weil sie einem sozialen Zweck dienen – sie helfen, sich mit
der eigenen Gruppe zu verbinden.“

## Wie man für sich selbst denkt
> Aus einem Clip von Paul Graham
„Manche Arbeit wird nur gut, wenn du anders denkst als deine Umgebung. Das
Schwierige daran: Menschen verschätzen sich oft, wo sie auf dem Spektrum stehen.
Am sichersten, unabhängig zu sein, sind sich die Konventionellsten – während die
wirklich Unabhängigen fürchten, es könnte nicht reichen.“

> Eigene Notiz: Unabhängiges Denken beginnt damit, die eigene Meinung zu prüfen.

## Denken zweiter Ordnung
> Aus einem Clip von Farnam Street
„Denken erster Ordnung ist simpel und oberflächlich, fast jeder kann es. Denken
zweiter Ordnung heißt, die Folgen einer Entscheidung weiterzuverfolgen. Viele
außergewöhnliche Ergebnisse kommen aus Entscheidungen, die zuerst schlecht
aussehen und erst im zweiten Schritt gut.“

## Inversion
> Aus einem Clip von Farnam Street
„Die Grundidee der Inversion: Schwierige Probleme darf man nicht nur aus einer
Richtung angehen, sondern von vorn und von hinten. Charlie Munger: ‚Ich will nur
wissen, wo ich sterben werde, damit ich nie dorthin gehe.‘“

## Über Prognosen
> Aus einem Clip von Morgan Housel
„Die meisten Probleme sind komplizierter, als sie aussehen – und die meisten
Lösungen auch, dabei sollten sie einfacher sein. Lies weniger Prognosen und mehr
Geschichte. Sieh dir mehr Misserfolge an und weniger Erfolge.“

## Was ich verbinden will
- Fakten vs. Überzeugungen → ein sozialer Bindungsmechanismus?
- Denken zweiter Ordnung + Inversion → beide belohnen Tiefe statt Breite
- Grahams Spektrum → wo stehe ich wirklich?`,
      extractedItems: [
        { name: 'James Clear', type: 'entity', lineIdx: 0 },
        { name: 'Paul Graham', type: 'entity', lineIdx: 0 },
        { name: 'Charlie Munger', type: 'entity', lineIdx: 0 },
        { name: 'Denken zweiter Ordnung', type: 'concept', lineIdx: 0 },
        { name: 'Inversion', type: 'concept', lineIdx: 0 },
        { name: 'Unabhängiges Denken', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'James Clear', path: 'wiki/entities/james-clear.md', tags: ['Author', 'Habits'], summary: 'Autor von „Atomic Habits“; er schreibt über Entscheidungen, Gewohnheiten und Verhalten. Seine Texte erklären, warum Menschen an falschen Überzeugungen festhalten und wie Gruppenzugehörigkeit prägt, was uns einleuchtet.' },
        { title: 'Paul Graham', path: 'wiki/entities/paul-graham.md', tags: ['Founder', 'Essayist'], summary: 'Mitgründer von Y Combinator und viel gelesener Essayist zu Startups, Technologie und Denken. In „How to Think for Yourself“ zerlegt er unabhängiges Denken in drei Teile: Genauigkeit im Umgang mit Fakten, Widerstand gegen Konformität und Neugier.' },
        { title: 'Denken zweiter Ordnung', path: 'wiki/concepts/second-order-thinking.md', tags: ['Mental Model', 'Decision-Making'], summary: 'Die Übung, Folgen weiterzudenken als bis zum ersten Ergebnis. Viele außergewöhnliche Ergebnisse kommen aus Entscheidungen, die zuerst schlecht aussehen und erst im zweiten Schritt gut. Die Technik: immer wieder fragen „Und dann?“' },
        { title: 'Inversion', path: 'wiki/concepts/inversion.md', tags: ['Mental Model', 'Decision-Making'], summary: 'Ein Problemlösungsansatz, der von vorn und von hinten prüft. Statt zu fragen, wie du ein Ziel erreichst, fragst du, wie du das Gegenteil garantierst – und lässt genau das bleiben. „Dummheit vermeiden ist leichter, als Brillanz zu suchen.“' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 1, to: 3 }, { from: 2, to: 3 }, { from: 0, to: 1 },
        { from: 1, to: 4 }, { from: 0, to: 5 }, { from: 3, to: 4 },
      ],
      chatQuestion: 'Was haben Denken zweiter Ordnung und Inversion gemeinsam?',
      chatAnswerLead: { text: '[[Denken zweiter Ordnung]] und [[Inversion]] gehen beide tiefer als der erste Reflex. Die eine denkt Folgen nach vorn, die andere denkt Fehler rückwärts. Zusammen halten sie dich davon ab, das Erstbeste zu nehmen.' },
      chatAnswerDetail: 'Der Unterschied: Das Denken zweiter Ordnung sammelt dazu (was passiert noch?), Inversion streicht weg (was muss ich vermeiden?). Zusammen ergibt das ein brauchbares Vorgehen: Inversion wirft schlechte Optionen raus, Denken zweiter Ordnung prüft, was übrig bleibt.',
      chatSource: 'thinking-clippings.md',
    },

    {
      id: 'creation',
      label: 'Podcast',
      icon: 'mic',
      filename: 'podcast-episode-plan.md',
      sourceNoteContext: 'Ein Vorbereitungsdokument für eine Podcast-Folge: wer der Gast ist, welche Fragen du nicht vergessen darfst, und wohin die Folge gehen soll.',
      sourceNote: `# The Knowledge Stack – Plan für Folge 12

Gast: Dr. Andy Matuschak (unabhängiger Forscher, ehemals Apple, ehemals Khan Academy)
Thema: „Tools for Thought und die Zukunft des Lesens“

## Hintergrund zum Gast
- Leitete bei Khan Academy die Forschung zu Mastery-Learning-Algorithmen
- Arbeitete bei Apple an frühen iPad-Bildungsprojekten
- Führt heute ein eigenes Forschungslabor zu Tools for Thought
- Bekannt für „Evergreen Notes“ und dafür, seine Forschung öffentlich zu betreiben
- Sein Essay „Why books don’t work“ hat in der PKM-Community eine Debatte ausgelöst

## Kernfragen
1. Du hast geschrieben, „Bücher funktionieren nicht“ – die meisten vergessen 90 %
   dessen, was sie lesen. Wie sähe ein Medium aus, das Wissen wirklich transportiert?
2. Dein „Evergreen Notes“-System setzt auf Atomarität und schrittweise Verdichtung.
   Worin unterscheidet es sich vom üblichen Mitschreiben?
3. Du hast oft die Lücke zwischen der Forschung zu Tools for Thought und der breiten
   Nutzung betont. Was hält sie am längsten auf?
4. Wenn LLMs heute jede Frage zu jedem Buch in Sekunden beantworten – was bleibt dann
   für den Menschen am Lesen im Jahr 2026?
5. Du forschst radikal offen und veröffentlichst täglich halbfertige Gedanken. Wird das
   nicht zum Rauschen? Wie hältst du Tiefe und Tempo auseinander?

## Quellen, die wir erwähnen sollten
- Matuschak, A. (2019). „Why books don’t work“
- Douglas Engelbart (1962). „Augmenting Human Intellect“ – die „Mutter aller Demos“
- Nielsen, M. (2018). „Augmenting human intellect“

## Offene Fragen nach dem Interview
- Sollte ich Andys vollständigen „Evergreen Notes“-Text vor der Aufnahme lesen?
- Brauche ich einen zweiten Gast für ein Gegenwort?
- Aufnahme: asynchrone Sprachnachricht oder Video live?`,
      extractedItems: [
        { name: 'Andy Matuschak', type: 'entity', lineIdx: 0 },
        { name: 'Khan Academy', type: 'entity', lineIdx: 0 },
        { name: 'Douglas Engelbart', type: 'entity', lineIdx: 0 },
        { name: 'Evergreen Notes', type: 'concept', lineIdx: 0 },
        { name: 'Tools for Thought', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Andy Matuschak', path: 'wiki/entities/andy-matuschak.md', tags: ['Researcher', 'PKM'], summary: 'Unabhängiger Forscher zu Tools for Thought, früher bei Khan Academy und Apple. Bekannt für den Essay „Why books don’t work“ und die Methode der Evergreen Notes: atomar, verlinkt, dauerhaft brauchbar.' },
        { title: 'Khan Academy', path: 'wiki/entities/khan-academy.md', tags: ['Education', 'Nonprofit'], summary: 'Gemeinnützige Online-Lernplattform von Sal Khan. Bekannt für Mastery Learning und das Flipped Classroom. Matuschak leitete dort die Forschung zu adaptiven Lernsystemen.' },
        { title: 'Evergreen Notes', path: 'wiki/concepts/evergreen-notes.md', tags: ['PKM', 'Methodology'], summary: 'Eine Notizmethode, die auf Atomarität, Konzeptorientierung und schrittweiser Verdichtung beruht. Notizen werden dauerhaft brauchbar geschrieben und laufend verfeinert, statt flüchtige Gedanken festzuhalten.' },
        { title: 'Tools for Thought', path: 'wiki/concepts/tools-for-thought.md', tags: ['Technology', 'Cognition'], summary: 'Software, die menschliches Denken, Erinnern und Erfinden erweitert. Ihren Ausgangspunkt markiert Engelbarts „Augmenting Human Intellect“ von 1962. Die offene Frage bis heute: wie aus Forschungsprototypen etwas für viele wird.' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 1 }, { from: 2, to: 3 }, { from: 1, to: 3 },
        { from: 0, to: 4 }, { from: 2, to: 5 }, { from: 4, to: 5 },
      ],
      chatQuestion: 'Was unterscheidet Evergreen Notes vom üblichen Mitschreiben?',
      chatAnswerLead: { text: '[[Evergreen Notes]] sind darauf angelegt, dauerhaft brauchbar zu bleiben, und werden laufend verfeinert. Klassische Notizen halten flüchtige Gedanken für den Moment fest. Evergreen Notes setzen auf [[Atomarität]] (eine Idee pro Notiz), [[Konzeptorientierung]] (Titel nach Konzept, nicht nach Quelle) und [[schrittweise Verdichtung]] (mehrere Ebenen).' },
      chatAnswerDetail: 'Die entscheidende Verschiebung: von „Was habe ich gelesen?“ zu „Was glaube ich?“ Klassische Notizen halten fest, was wo stand; Evergreen Notes halten fest, was du glaubst. Dadurch lassen sie sich kombinieren: neue Ideen aus einzelnen Notizen bauen, ohne die Quellen noch einmal zu lesen.',
      chatSource: 'podcast-episode-plan.md',
    },

    {
      id: 'academic',
      label: 'Forschung',
      icon: 'microscope',
      filename: 'attention-is-all-you-need.md',
      sourceNoteContext: 'Notizen zu Attention Is All You Need, für einen Paper-Club geschrieben – mit den Absätzen, die du zweimal lesen musstest, am Rand markiert.',
      sourceNote: `# Attention Is All You Need – Notizen

Das Paper, das die RNNs begraben und den Transformer hervorgebracht hat. Vaswani et al. (Google Brain), 2017.

## Die Kernidee
Statt Tokens nacheinander zu verarbeiten (wie ein RNN), alles auf einmal – mit
„Attention“: Jeder Token schaut jeden anderen an und entscheidet, welche wichtig
sind. Die Einsicht dahinter: Die sequenzielle Verarbeitung war der Flaschenhals,
kein Feature.

## Drei Attention-Mechanismen
- Self-Attention: Jedes Wort im Satz schaut auf jedes andere. Das erfasst
  Abhängigkeiten über weite Strecken, die RNNs nach etwa 50 Tokens verlieren.
- Multi-Head Attention: Acht Attention-Läufe parallel, jeder lernt andere
  Beziehungen (Syntax, Bedeutung, Koreferenz). Die Ergebnisse werden aneinandergehängt.
  Jeder Head spezialisiert sich auf etwas anderes.
- Scaled Dot-Product: die Operation Q·K^T, geteilt durch sqrt(d_k). Ohne den
  Skalierungsfaktor explodieren die Gradienten in hohen Dimensionen.

## Positional Encoding
Ohne Rekurrenz hat das Modell keine Ahnung von Wortreihenfolge. Die Lösung:
Sinus- und Kosinuswellen verschiedener Frequenzen werden zu den Input-Embeddings
addiert. So kennt das Modell die Position, ohne zusätzliche Parameter.

## Warum das alles verändert hat
- Training ließ sich parallelisieren (RNNs Token für Token, Transformer die ganze
  Sequenz auf einmal) → größere Datensätze wurden möglich
- Weite Abhängigkeiten: RNNs hatten ein Gedächtnis von etwa 50 Tokens, Transformer
  haben keine feste Grenze (nur das Kontextfenster, das von 512 auf über 1 Mio.
  Tokens gewachsen ist)
- Aus diesem Paper kamen direkt: BERT (2018), GPT (2018+), jedes moderne LLM

## Offene Fragen
- Ist Attention wirklich die Endform? State Space Models (Mamba, S4) stellen die
  quadratische Komplexität infrage
- Lernen mehrere Heads wirklich Unterschiedliches – oder sind sie redundant?`,
      extractedItems: [
        { name: 'Vaswani et al.', type: 'entity', lineIdx: 0 },
        { name: 'Google Brain', type: 'entity', lineIdx: 0 },
        { name: 'BERT', type: 'entity', lineIdx: 0 },
        { name: 'Self-Attention', type: 'concept', lineIdx: 0 },
        { name: 'Multi-Head Attention', type: 'concept', lineIdx: 0 },
        { name: 'Positional Encoding', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Vaswani et al.', path: 'wiki/entities/vaswani-et-al.md', tags: ['AI', 'Researchers'], summary: 'Das Google-Brain-Team, das 2017 „Attention Is All You Need“ veröffentlichte und damit den Transformer einführte. Die Arbeit ersetzte RNNs, machte Training im großen Stil möglich und führte direkt zu BERT, GPT und jedem modernen LLM.' },
        { title: 'BERT', path: 'wiki/entities/bert.md', tags: ['AI', 'NLP'], summary: 'Bidirectional Encoder Representations from Transformers, 2018 von Google veröffentlicht. Baut direkt auf dem Encoder-Stack des Transformers auf, holte in 11 NLP-Aufgaben Bestwerte und zeigte, was Vorab-Training plus Feinabstimmung leisten.' },
        { title: 'Self-Attention', path: 'wiki/concepts/self-attention.md', tags: ['AI', 'NLP'], summary: 'Der Kernmechanismus des Transformers: Jeder Token einer Sequenz schaut gleichzeitig auf jeden anderen und berechnet gewichtete Beziehungen. Das erlaubt parallele Verarbeitung und erfasst Abhängigkeiten über die Grenze von etwa 50 Tokens hinaus, an der RNNs scheitern.' },
        { title: 'Multi-Head Attention', path: 'wiki/concepts/multi-head-attention.md', tags: ['AI', 'NLP'], summary: 'Mehrere Attention-Läufe parallel (typischerweise 8 Heads), jeder lernt andere Beziehungen: Syntax, Bedeutung, Koreferenz. Die Ausgaben werden aneinandergehängt und projiziert – so schaut das Modell gleichzeitig in verschiedene Repräsentationsräume.' },
        { title: 'Positional Encoding', path: 'wiki/concepts/positional-encoding.md', tags: ['AI', 'NLP'], summary: 'Da Transformer alle Tokens parallel verarbeiten, kennen sie keine Wortreihenfolge. Positional Encoding addiert Sinus- und Kosinuswellen unterschiedlicher Frequenz zu den Input-Embeddings und kodiert so die Position – ohne trainierbare Parameter.' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 1 }, { from: 2, to: 3 }, { from: 2, to: 4 },
        { from: 3, to: 4 }, { from: 1, to: 5 },
      ],
      chatQuestion: 'Ist Attention der letzte Stand, oder lösen State Space Models sie ab?',
      chatAnswerLead: { text: '[[Attention]] ist nicht der letzte Stand. [[State Space Models]] wie Mamba oder S4 fordern ihre quadratische Komplexität schon heraus: Sie wachsen [[linear]] mit der Länge der Sequenz und bleiben bei langen Kontexten konkurrenzfähig.' },
      chatAnswerDetail: 'Attention hat trotzdem einen riesigen Vorsprung: Jedes große LLM (GPT, Claude, Gemini) baut darauf auf, und GPUs sind auf Matrixmultiplikation optimiert. SSMs müssen erst zeigen, dass sie nicht nur auf dem Papier effizienter sind, sondern im großen Maßstab wirklich besser – bevor sie Attention ablösen.',
      chatSource: 'attention-is-all-you-need.md',
    },

    {
      id: 'business',
      label: 'Business',
      icon: 'trending-up',
      filename: 'stripe-strategy.md',
      sourceNoteContext: 'Eine Strategienotiz, am Abend vor einem Board-Meeting geschrieben: wie das Geschäft Geld verdient, woher das Wachstum kam und was es kippen könnte.',
      sourceNote: `# Stripes strategische Entwicklung

## Vom Entwickler-Tool zur wirtschaftlichen Infrastruktur

Stripe startete mit „7 Zeilen Code, um Zahlungen zu akzeptieren“. Aber diese
Beschreibung verdeckt die eigentliche Strategie: Stripe hat nicht gewonnen, weil
Zahlungen einfacher wurden – sondern weil das Unternehmen den Entwickler zum
Käufer gemacht hat.

## Die strategischen Schritte
- **API-First-Distribution**: Jeder Entwickler, der Stripe einbaut, wird zum
  Fürsprecher im eigenen Haus. Für den Mittelstand braucht es keinen Vertrieb.
- **Verbundprodukt**: Payments → Billing → Tax → Treasury → Issuing. Jedes Produkt
  nutzt die Daten des vorherigen. Die Wechselkosten steigen exponentiell – einen
  Payment-Prozessor tauscht man aus, seinen ganzen Finanzstack nicht.
- **Umweg um die Kartennetzwerk-Ökonomie**: Stripe rechnet direkt mit Visa und
  Mastercard ab und spart sich den Acquirer als Mittelsmann. Geschätzt 15–25 bps
  Marge mehr als bei Wettbewerbern, die über alte Acquirer routen.

## Umsatzmodell
- 2,9 % + 0,30 $ pro Transaktion (Kern-Payments)
- Billing, Tax und Radar: 0,4–0,8 % zusätzlich pro Transaktion
- Wachsender Anteil aus Produkten ohne Payment (Link, Capital, Atlas)
- Geschätztes Zahlungsvolumen über 1 Bio. $ (2023), das deutet auf rund 14 Mrd. $
  Nettoumsatz hin

## Wettbewerbsposition
- gegen Adyen: Stripe gewinnt bei der Developer Experience, Adyen im Enterprise
- gegen Square: Stripe ist online-first, Square POS-first. Beide nähern sich an
- Gefahr: große Händler bauen selbst (Shopify, DoorDash)

## Offene Fragen
- Kann Stripe wachsen, ohne ins Kreditgeschäft oder angrenzende Bereiche zu gehen?
- China und Südostasien sind weiter kaum abgedeckt – Regulierung oder Absicht?`,
      extractedItems: [
        { name: 'Stripe', type: 'entity', lineIdx: 0 },
        { name: 'Visa', type: 'entity', lineIdx: 0 },
        { name: 'Mastercard', type: 'entity', lineIdx: 0 },
        { name: 'API-First-Distribution', type: 'concept', lineIdx: 0 },
        { name: 'Verbundprodukt', type: 'concept', lineIdx: 0 },
        { name: 'Kartennetzwerk-Ökonomie', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Stripe', path: 'wiki/entities/stripe.md', tags: ['Fintech', 'SaaS'], summary: 'Payment-Dienstleister, gegründet 2010. Kernstrategie: API-first-Distribution, die Entwickler als Käufer anspricht, dann Ausbau zu Verbundprodukten (Billing, Tax, Treasury, Issuing). Geschätztes Zahlungsvolumen über 1 Bio. $ und rund 14 Mrd. $ Nettoumsatz.' },
        { title: 'Visa & Mastercard', path: 'wiki/entities/visa-mastercard.md', tags: ['Fintech', 'Networks'], summary: 'Die beiden dominierenden Kartennetze, über die der Großteil aller Kartenzahlungen läuft. Payment-Prozessoren müssen mit ihrer Infrastruktur arbeiten – wer den Acquirer umgeht, kann 15–25 bps Marge gewinnen.' },
        { title: 'API-First-Distribution', path: 'wiki/concepts/api-first-distribution.md', tags: ['Strategy', 'Go-to-Market'], summary: 'Eine Go-to-Market-Strategie, bei der das Produkt über APIs an Entwickler verteilt wird. Jeder, der integriert, wird zum Fürsprecher im eigenen Unternehmen – so wächst die Nutzung von unten, ohne Vertriebsteam. Stripe ist der Archetyp.' },
        { title: 'Verbundprodukt-Strategie', path: 'wiki/concepts/compound-product.md', tags: ['Strategy', 'Product'], summary: 'Mehrere Produkte, die aufeinander aufbauen: Jede Schicht nutzt die Daten der vorherigen. Die Wechselkosten steigen exponentiell – ein einzelnes Produkt ist schnell ersetzt, der ganze Stack kaum noch.' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 1 }, { from: 2, to: 3 }, { from: 1, to: 3 },
        { from: 1, to: 4 }, { from: 3, to: 5 }, { from: 4, to: 5 },
      ],
      chatQuestion: 'Kann Stripe wachsen, ohne ins Kreditgeschäft zu gehen?',
      chatAnswerLead: { text: '[[Stripe]] stößt an eine bekannte Wachstumsdecke: Die Marge im Payment-Processing wird dünner: 2,9 % + 0,30 $ geraten durch Eigenentwicklungen von Shopify und DoorDash unter Druck. Das Unternehmen muss entweder in Dienste mit besserer Marge ausweichen (Kredit, Capital) – oder niedrigere Wachstumsraten akzeptieren.' },
      chatAnswerDetail: 'Die Verbundprodukt-Strategie ist Stripes Antwort: Jede Schicht baut auf der vorherigen auf, der ganze Stack wird immer schwerer austauschbar. Aber das Kreditgeschäft ist der margenstärkste Finanzdienst – und der, den Stripe am zögerlichsten angegangen ist.',
      chatSource: 'stripe-strategy.md',
    },
  ],
};
