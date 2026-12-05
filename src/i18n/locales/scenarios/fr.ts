import type { ScenariosTranslation } from './types';

export const fr: ScenariosTranslation = {
  scenarios: [
    {
      id: 'daily-life',
      label: 'Vie quotidienne',
      icon: 'heart',
      filename: 'sleep-hygiene.md',
      sourceNoteContext: "Un article santé enregistré en janvier, parcouru une fois, jamais rouvert. Les phases du sommeil, la dette de sommeil, et les habitudes qui changent vraiment les choses.",
      sourceNote: `# Pourquoi nous dormons — Matthew Walker

Le sommeil est ce que nous pouvons faire de plus efficace pour remettre le cerveau et le
corps à zéro.

## Architecture du sommeil
- NREM stade 3 (sommeil profond) : récupération physique, immunité
- REM : traitement des émotions, créativité, consolidation de la mémoire
- Un cycle dure ~90 min ; 4 à 5 cycles par nuit, c'est l'idéal

## Le coût de la dette de sommeil
- Une semaine à 6 h par nuit : les performances cognitives équivalent à 0,05 % d'alcool
  dans le sang
- Dette de sommeil chronique liée à Alzheimer — la clairance du système glymphatique baisse
  de 60 %
- 5 h de sommeil → la testostérone chute de 10–15 % chez des hommes jeunes en bonne santé

## Hygiène du sommeil
- Chambre à 18–19 °C
- Pas de lumière bleue 90 min avant le coucher — la mélanopsine est surtout sensible vers
  480 nm
- La caféine a une demi-vie de 6 h : dernière prise avant 14 h
- Se lever à heure fixe compte plus que se coucher à heure fixe

## Questions ouvertes
- Les siestes rattrapent-elles la dette de la nuit ? Les preuves sont mitigées
- Mélatonine : 0,3 mg suffit, autant que 3 mg. La plupart des compléments sont surdosés.`,
      extractedItems: [
        { name: 'Matthew Walker', type: 'entity', lineIdx: 0 },
        { name: 'Système glymphatique', type: 'entity', lineIdx: 0 },
        { name: 'Architecture du sommeil', type: 'concept', lineIdx: 0 },
        { name: 'Dette de sommeil', type: 'concept', lineIdx: 0 },
        { name: 'Caféine', type: 'entity', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Système glymphatique', path: 'wiki/entities/glymphatic-system.md', tags: ['Neuroscience', 'Cerveau'], summary: "Le système qui évacue les déchets du cerveau, surtout pendant le sommeil profond. Une privation chronique de sommeil peut faire baisser cette clairance de 60 %, ce qui relie le mauvais sommeil au risque d'Alzheimer." },
        { title: 'Matthew Walker', path: 'wiki/entities/matthew-walker.md', tags: ['Scientifique', 'Auteur'], summary: "Neuroscientifique et chercheur sur le sommeil, auteur de Why We Sleep. Il a montré le rôle du sommeil profond dans la clairance glymphatique et le coût cognitif qui s'accumule avec la dette de sommeil." },
        { title: 'Architecture du sommeil', path: 'wiki/concepts/sleep-architecture.md', tags: ['Neuroscience', 'Sommeil'], summary: "La structure des cycles de sommeil : le NREM stade 3 pour la récupération physique et l'immunité, le REM pour les émotions et la mémoire. Chaque cycle dure environ 90 minutes ; 4 à 5 par nuit, c'est l'idéal." },
        { title: 'Dette de sommeil', path: 'wiki/concepts/sleep-debt.md', tags: ['Santé', 'Cognition'], summary: "L'effet cumulé d'un sommeil trop court. Après une semaine à 6 h par nuit, les performances cognitives équivalent à 0,05 % d'alcool dans le sang. S'y ajoutent des perturbations hormonales, une sensibilité à l'insuline dégradée et un cortex préfrontal fatigué." },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 3 }, { from: 1, to: 0 }, { from: 1, to: 3 },
        { from: 2, to: 3 }, { from: 2, to: 4 }, { from: 3, to: 5 },
      ],
      chatQuestion: 'Comment la privation chronique de sommeil pèse-t-elle sur le cerveau à long terme ?',
      chatAnswerLead: { text: "[[La privation chronique de sommeil]] abîme le [[système glymphatique]], le mécanisme qui évacue les déchets du cerveau pendant le sommeil profond. La clairance peut chuter de 60 % quand le sommeil reste durablement mauvais, ce qui fait le lien avec le risque de maladie neurodégénérative." },
      chatAnswerDetail: "Au-delà du système glymphatique, la dette de sommeil perturbe la testostérone (10 à 15 % de moins avec 5 h de sommeil), dégrade la sensibilité à l'insuline et fatigue le cortex préfrontal, la zone qui sert à décider et à se retenir.",
      chatSource: 'sleep-hygiene.md',
    },

    {
      id: 'reading',
      label: 'Lecture approfondie',
      icon: 'book-open',
      filename: 'thinking-fast-and-slow.md',
      sourceNoteContext: "Vos notes sur Thinking, Fast and Slow, prises sur une semaine. Surtout les passages qui ont changé votre façon de décider.",
      sourceNote: `# Système 1 / Système 2 — notes de lecture

Le modèle de Daniel Kahneman, en deux systèmes. La thèse : nous nous croyons rationnels,
alors qu'un Système 1 intuitif nous mène et se trompe toujours de la même façon.

## Système 1 et Système 2
- Système 1 : rapide, automatique, sans effort. Reconnaît un visage, entend l'hostilité
  dans une voix, répond 2+2. Toujours allumé.
- Système 2 : lent, délibéré, coûteux. Pose 17×24, remplit une déclaration de revenus,
  vérifie un raisonnement. Et se rabat paresseusement sur le Système 1.

Le problème de fond : le Système 2 est paresseux. Il valide les jugements du Système 1
sans les contrôler. C'est de là que viennent la plupart des biais.

## Heuristiques et biais

**Heuristique de disponibilité**
Nous jugeons une fréquence à la facilité avec laquelle les exemples nous reviennent. Une
attaque de requin paraît plus fréquente qu'une complication du diabète, parce que les
médias en parlent sans arrêt — alors que le diabète tue 200 000 fois plus de gens chaque
année.

**Ancrage**
Un chiffre vu au passage ancre tout ce qui suit. Des agents immobiliers à qui l'on annonce
un prix élevé estiment 15 % plus haut que ceux à qui l'on annonce un prix bas — même quand
ils jurent que l'ancre n'a rien changé. L'effet est inconscient.

**Aversion à la perte**
Une perte fait environ deux fois plus de mal qu'un gain équivalent ne fait de bien. D'où :
- nous gardons les actions qui baissent et vendons celles qui montent (effet de disposition)
- « Livraison offerte » marche mieux que « 5 $ de réduction »
- une baisse de salaire indigne, même quand le salaire réel a augmenté

## La théorie des perspectives (le Nobel)
L'utilité dépend d'un point de référence. Nous jugeons les résultats par rapport à ce point,
pas dans l'absolu. Une prime de 1 000 $ fait plaisir ; la même prime quand un collègue en a
touché 2 000 ressemble à une perte.

## Ce que j'en retiens
- Avant une décision importante, forcer le Système 2 : écrire le problème, lister les biais
  possibles, dormir dessus.
- En réunion : ne jamais lâcher un chiffre en premier, sauf si l'intention est d'ancrer la
  discussion.
- Finances : automatiser ce qui peut l'être (Système 1) pour protéger l'épargne des achats
  impulsifs. Régler une fois, oublier.

## Ce sur quoi je tourne encore
- Le Système 1 s'entraîne-t-il ? La reconnaissance de motifs des grands maîtres d'échecs
  suggère que oui.
- Y a-t-il des domaines où le Système 1 bat le Système 2 ? (Blink contre délibération ?)
- Et avec les LLM ? Sont-ils un Système 2 pur, ou peuvent-ils simuler l'intuition du
  Système 1 ?`,
      extractedItems: [
        { name: 'Daniel Kahneman', type: 'entity', lineIdx: 0 },
        { name: 'Système 1', type: 'concept', lineIdx: 0 },
        { name: 'Système 2', type: 'concept', lineIdx: 0 },
        { name: 'Heuristique de disponibilité', type: 'concept', lineIdx: 0 },
        { name: 'Ancrage', type: 'concept', lineIdx: 0 },
        { name: 'Aversion à la perte', type: 'concept', lineIdx: 0 },
        { name: 'Théorie des perspectives', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Daniel Kahneman', path: 'wiki/entities/daniel-kahneman.md', tags: ['Psychologue', 'Prix Nobel'], summary: "Psychologue israélo-américain, prix Nobel d'économie 2002 pour la théorie des perspectives. Ses travaux avec Amos Tversky ont fondé l'économie comportementale et montré les biais systématiques qui pèsent sur nos décisions." },
        { title: 'Système 1', path: 'wiki/concepts/system-1.md', tags: ['Cognition', 'Psychologie'], summary: "Le système de pensée rapide, automatique, sans effort, qui tourne en permanence. Il reconnaît des motifs, tranche en un instant et s'appuie sur l'intuition. Comme il travaille sous la conscience, il est à l'origine de la plupart des biais cognitifs." },
        { title: 'Système 2', path: 'wiki/concepts/system-2.md', tags: ['Cognition', 'Psychologie'], summary: "Le système lent, délibéré, coûteux, qui sert au raisonnement complexe, à l'analyse et aux décisions conscientes. Il est paresseux par construction et se contente souvent de valider les jugements du Système 1 sans les vérifier." },
        { title: "Effet d'ancrage", path: 'wiki/concepts/anchoring-effect.md', tags: ['Biais', 'Prise de décision'], summary: "Un biais cognitif : le premier chiffre vu pèse sur tous les jugements qui suivent. L'effet est inconscient — même des experts qui nient être influencés reproduisent l'ancrage entier en laboratoire." },
        { title: 'Théorie des perspectives', path: 'wiki/concepts/prospect-theory.md', tags: ['Économie comportementale', 'Psychologie'], summary: "Formulée par Kahneman et Tversky, elle montre que nous évaluons les résultats par rapport à un point de référence, pas dans l'absolu. L'utilité dépend du référent : le même résultat est vécu différemment selon le cadrage." },
      ],
      links: [
        { from: 0, to: 1 }, { from: 0, to: 4 }, { from: 1, to: 2 }, { from: 1, to: 3 },
        { from: 3, to: 4 }, { from: 0, to: 5 }, { from: 4, to: 5 },
      ],
      chatQuestion: "Comment le Système 1 et le Système 2 s'articulent-ils quand vous décidez ?",
      chatAnswerLead: { text: "[[Le Système 1]] produit sans arrêt des intuitions et des jugements rapides, et [[le Système 2]] les valide la plupart du temps sans rien vérifier. Pour décider correctement, il faut forcer [[le Système 2]] : écrire le problème, lister les biais possibles, dormir dessus avant d'agir." },
      chatAnswerDetail: "L'idée forte de Kahneman, c'est que le Système 2 ne contrôle pas vraiment le Système 1. Il faut un effort conscient pour le mettre en route, et le plus souvent il se contente de justifier ce que le Système 1 a déjà tranché.",
      chatSource: 'thinking-fast-and-slow.md',
    },

    {
      id: 'inspiration',
      label: 'Inspiration',
      icon: 'scissors',
      filename: 'thinking-clippings.md',
      sourceNoteContext: "Six mois de coupures : des essais, des entretiens, un billet écrit à 2 h du matin. Tout semble parler de la même chose, et vous n'avez jamais réussi à dire quoi.",
      sourceNote: `# Modèles mentaux et pensée — recueil de coupures

Un ramassis. J'ajoute à chaque fois qu'un modèle mental revient dans plusieurs livres ou
conversations.

## Faits et croyances
> Extrait de James Clear
« Nous avons besoin d'une vision du monde à peu près juste pour nous y retrouver. Mais
“juste” n'est pas la seule chose que notre esprit privilégie. Si un cerveau anticipe une
récompense pour avoir adopté une croyance, il l'adopte volontiers. Résultat : une croyance
fausse peut tenir non parce qu'elle est vraie, mais parce qu'elle sert à quelque chose —
elle nous attache à notre groupe. »

## Comment penser par soi-même
> Extrait de Paul Graham
« Il est des travaux que nous ne pouvons pas bien faire sans penser autrement que nos
pairs. La difficulté, c'est que nous nous trompons souvent sur notre propre position dans
ce spectre. Les gens les plus conformistes sont sûrs d'être indépendants d'esprit, et ceux
qui le sont vraiment craignent de ne pas l'être assez. »

## La pensée de second ordre
> Extrait de Farnam Street
« La pensée de premier ordre est simpliste et superficielle, et à peu près tout le monde
sait la faire. La pensée de second ordre consiste à suivre la chaîne des conséquences
d'une décision. Beaucoup de résultats extraordinaires viennent de décisions mauvaises au
premier ordre et bonnes au second. »

## L'inversion
> Extrait de Farnam Street
« L'inversion part d'une idée simple : ne pas attaquer un problème difficile d'un seul
côté. Nous l'examinons dans les deux sens, en avant et en arrière. Charlie Munger : “Tout
ce que je veux savoir, c'est où je vais mourir, pour ne jamais y aller.” »

## Sur les prévisions
> Extrait de Morgan Housel
« La plupart des problèmes sont plus compliqués qu'ils n'en ont l'air, mais la plupart des
solutions devraient être plus simples qu'elles ne sont. Lisez moins de prévisions et plus
d'histoire. Étudiez plus d'échecs et moins de réussites. »

## Ce que je veux relier
- Faits contre croyances → un mécanisme de lien social ?
- Pensée de second ordre + inversion → les deux récompensent la profondeur plutôt que
  l'étendue
- Indépendance d'esprit : comment savoir où je me situe vraiment ?`,
      extractedItems: [
        { name: 'James Clear', type: 'entity', lineIdx: 0 },
        { name: 'Paul Graham', type: 'entity', lineIdx: 0 },
        { name: 'Charlie Munger', type: 'entity', lineIdx: 0 },
        { name: 'Pensée de second ordre', type: 'concept', lineIdx: 0 },
        { name: 'Inversion', type: 'concept', lineIdx: 0 },
        { name: "Indépendance d'esprit", type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'James Clear', path: 'wiki/entities/james-clear.md', tags: ['Auteur', 'Habitudes'], summary: "Auteur d'Atomic Habits, il écrit sur les décisions, les habitudes et le comportement humain. Son travail explore pourquoi les gens tiennent des croyances fausses et comment l'identité sociale décide de ce qui nous paraît convaincant." },
        { title: 'Paul Graham', path: 'wiki/entities/paul-graham.md', tags: ['Fondateur', 'Essayiste'], summary: "Cofondateur de Y Combinator et essayiste influent sur les startups, la technologie et la pensée. Son essai How to Think for Yourself découpe l'indépendance d'esprit en trois morceaux : l'exigence de vérité, la résistance au conformisme et la curiosité." },
        { title: 'Pensée de second ordre', path: 'wiki/concepts/second-order-thinking.md', tags: ['Modèle mental', 'Prise de décision'], summary: "L'habitude de suivre les conséquences au-delà du résultat immédiat. Beaucoup de résultats extraordinaires viennent de décisions mauvaises au premier ordre et bonnes au second. La technique : demander « et ensuite ? », encore et encore." },
        { title: 'Inversion', path: 'wiki/concepts/inversion.md', tags: ['Modèle mental', 'Prise de décision'], summary: "Une façon d'attaquer un problème dans les deux sens. Au lieu de demander comment réussir, demander comment garantir l'échec — puis éviter ces chemins-là. Éviter la bêtise est plus facile que de courir après le génie." },
      ],
      links: [
        { from: 0, to: 2 }, { from: 1, to: 3 }, { from: 2, to: 3 }, { from: 0, to: 1 },
        { from: 1, to: 4 }, { from: 0, to: 5 }, { from: 3, to: 4 },
      ],
      chatQuestion: "Quel fil relie la pensée de second ordre et l'inversion ?",
      chatAnswerLead: { text: "[[La pensée de second ordre]] et [[l'inversion]] récompensent toutes les deux la profondeur plutôt que l'étendue, et demandent de résister à l'intuition immédiate du Système 1. La première suit les conséquences vers l'avant, la seconde suit les échecs vers l'arrière. Les deux vous obligent à regarder plus loin que l'évidence." },
      chatAnswerDetail: "La différence : la pensée de second ordre ajoute (et ensuite ?), l'inversion retire (que dois-je éviter ?). Mises ensemble, elles font un bon duo — l'inversion élimine les mauvaises options, la pensée de second ordre trie celles qui restent.",
      chatSource: 'thinking-clippings.md',
    },

    {
      id: 'creation',
      label: 'Création de contenu',
      icon: 'mic',
      filename: 'podcast-episode-plan.md',
      sourceNoteContext: "Un document de préparation de podcast : qui est l'invité, les trois questions à ne pas oublier, et la forme que vous voulez donner à l'épisode.",
      sourceNote: `# The Knowledge Stack — plan de l'épisode 12

Invité : Dr Andy Matuschak (chercheur indépendant, ex-Apple, ex-Khan Academy)
Sujet : « Outils pour la pensée et avenir de la lecture »

## L'invité
- A dirigé la R&D chez Khan Academy sur les algorithmes de maîtrise
- A travaillé chez Apple sur les premiers usages éducatifs de l'iPad
- Dirige aujourd'hui son propre laboratoire sur les outils pour la pensée
- Connu pour : la méthode des « evergreen notes », la recherche menée en public
- Son essai « Why books don't work » a lancé un gros débat dans la communauté PKM

## Questions
1. Vous avez écrit que « les livres ne marchent pas » — la plupart des gens oublient
   90 % de ce qu'ils lisent. À quoi ressemblerait un support qui marche vraiment ?
2. Votre système d'« evergreen notes » insiste sur les notes atomiques et sur la synthèse
   progressive. En quoi est-ce différent de la prise de notes classique ?
3. Vous parlez depuis longtemps de l'écart entre la recherche sur les outils pour la
   pensée et leur adoption par le grand public. Qu'est-ce qui bloque le plus ?
4. Maintenant qu'un LLM répond instantanément sur n'importe quel livre, à quoi sert la
   lecture humaine en 2026 ?
5. Votre recherche est ouverte au point de publier chaque jour des pensées à moitié
   finies. Ça ne crée pas de bruit ? Comment tenez-vous ensemble la profondeur et la
   vitesse ?

## Références à citer
- Matuschak, A. (2019). « Why books don't work »
- Nielsen, M. (2018). « Augmenting human intellect »
- Douglas Engelbart (1962). « Augmenting Human Intellect » — la démo fondatrice

## Ce qui reste à trancher
- Faut-il lire l'essai complet d'Andy sur les evergreen notes avant d'enregistrer ?
- Un second invité pour apporter un contrepoint ?
- Logistique : mémo vocal asynchrone ou visio ?`,
      extractedItems: [
        { name: 'Andy Matuschak', type: 'entity', lineIdx: 0 },
        { name: 'Khan Academy', type: 'entity', lineIdx: 0 },
        { name: 'Douglas Engelbart', type: 'entity', lineIdx: 0 },
        { name: 'Evergreen Notes', type: 'concept', lineIdx: 0 },
        { name: 'Outils pour la pensée', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Andy Matuschak', path: 'wiki/entities/andy-matuschak.md', tags: ['Chercheur', 'PKM'], summary: "Chercheur indépendant sur les outils pour la pensée. Passé par Khan Academy et Apple. Connu pour son essai Why books don't work et pour la méthode des evergreen notes — des notes atomiques, reliées entre elles." },
        { title: 'Khan Academy', path: 'wiki/entities/khan-academy.md', tags: ['Éducation', 'Association'], summary: "Plateforme éducative en ligne fondée par Sal Khan. Connue pour ses algorithmes d'apprentissage par maîtrise et pour la classe inversée. Matuschak y a dirigé la R&D sur les systèmes adaptatifs." },
        { title: 'Evergreen Notes', path: 'wiki/concepts/evergreen-notes.md', tags: ['PKM', 'Méthodologie'], summary: "Une méthode de prise de notes fondée sur des notes atomiques, orientées par concept et affinées par couches successives. La méthode : des notes écrites pour servir longtemps, pas pour garder une pensée du moment." },
        { title: 'Outils pour la pensée', path: 'wiki/concepts/tools-for-thought.md', tags: ['Technologie', 'Cognition'], summary: "Des logiciels conçus pour aider à penser, à retenir et à créer. Le point de départ : Augmenting Human Intellect, d'Engelbart, en 1962. Le problème de fond : faire passer les prototypes de recherche dans le quotidien." },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 1 }, { from: 2, to: 3 }, { from: 1, to: 3 },
        { from: 0, to: 4 }, { from: 2, to: 5 }, { from: 4, to: 5 },
      ],
      chatQuestion: "Qu'est-ce qui distingue vraiment les evergreen notes d'une prise de notes classique ?",
      chatAnswerLead: { text: "[[Les evergreen notes]] sont écrites pour servir longtemps et pour être affinées sans fin, alors qu'une note classique attrape une pensée du moment. Trois principes : [[une idée par note]], [[un titre par concept]] et pas par source, et [[plusieurs couches de résumé]] empilées au fil des relectures." },
      chatAnswerDetail: "Le basculement est là : « qu'ai-je lu ? » devient « qu'est-ce que je crois ? ». Une note classique renvoie à une source ; une evergreen note porte une idée, que vous reliez aux autres sans relire l'original.",
      chatSource: 'podcast-episode-plan.md',
    },

    {
      id: 'academic',
      label: 'Recherche académique',
      icon: 'microscope',
      filename: 'attention-is-all-you-need.md',
      sourceNoteContext: "Des notes sur Attention Is All You Need, écrites pour un club de lecture, avec en marge les paragraphes qu'il a fallu lire deux fois.",
      sourceNote: `# Attention Is All You Need — notes

L'article qui a tué les RNN et fait naître le Transformer. Google Brain, Vaswani et al.,
2017.

## L'idée
Au lieu de traiter les tokens un par un (à la manière d'un RNN), tout traiter en parallèle
grâce à l'« attention » : chaque token regarde tous les autres et décide lesquels comptent.
L'idée clé : le traitement séquentiel était le goulot d'étranglement, pas un choix.

## Trois mécanismes d'attention
- Self-Attention : chaque mot d'une phrase regarde tous les autres. Cela capte les
  dépendances à longue distance que les RNN perdent au-delà d'une cinquantaine de tokens.
- Multi-Head Attention : lancer 8 attentions en parallèle, chacune apprenant un type de
  relation différent (syntaxe, sens, coréférence). Les résultats sont collés bout à bout.
  Chaque tête se spécialise.
- Scaled Dot-Product : l'opération Q·K^T divisée par sqrt(d_k). Sans ce facteur d'échelle,
  les gradients explosent en grande dimension.

## Encodage positionnel
Sans récurrence, le modèle ne sait rien de l'ordre des mots. La parade : ajouter aux
embeddings d'entrée des ondes sinus et cosinus de fréquences différentes. Le modèle obtient
la position sans ajouter un seul paramètre.

## Pourquoi ça a tout changé
- L'entraînement se parallélise (les RNN apprenaient token par token, les Transformers
  apprennent la séquence entière d'un coup) → de quoi entraîner sur de plus gros volumes
- Les dépendances à longue distance : les RNN tenaient sur une cinquantaine de tokens, les
  Transformers n'ont pas de limite fixe (bornée par la fenêtre de contexte, passée de 512 à
  1 M+ de tokens)
- C'est de cet article que viennent BERT (2018), GPT (2018+) et tous les LLM modernes

## Questions ouvertes
- L'attention est-elle la forme définitive ? Les State Space Models (Mamba, S4) contestent
  sa complexité quadratique
- Les têtes apprennent-elles vraiment des motifs différents, ou se répètent-elles ?`,
      extractedItems: [
        { name: 'Vaswani et al.', type: 'entity', lineIdx: 0 },
        { name: 'Google Brain', type: 'entity', lineIdx: 0 },
        { name: 'BERT', type: 'entity', lineIdx: 0 },
        { name: 'Self-Attention', type: 'concept', lineIdx: 0 },
        { name: 'Multi-Head Attention', type: 'concept', lineIdx: 0 },
        { name: 'Encodage positionnel', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Vaswani et al.', path: 'wiki/entities/vaswani-et-al.md', tags: ['IA', 'Chercheurs'], summary: "L'équipe de Google Brain qui a publié Attention Is All You Need en 2017, en introduisant le Transformer. Leurs travaux ont remplacé les RNN, rendu possible l'entraînement parallèle à grande échelle et mené directement à BERT, à GPT et à tous les LLM modernes." },
        { title: 'BERT', path: 'wiki/entities/bert.md', tags: ['IA', 'NLP'], summary: "Bidirectional Encoder Representations from Transformers, publié par Google en 2018. Construit sur la pile d'encodeurs du Transformer, BERT a atteint les meilleurs résultats sur 11 tâches de NLP et montré la puissance du pré-entraînement suivi d'un affinage." },
        { title: 'Self-Attention', path: 'wiki/concepts/self-attention.md', tags: ['IA', 'NLP'], summary: "Le cœur du Transformer : chaque token d'une séquence regarde tous les autres en même temps et calcule des relations pondérées. D'où le traitement parallèle, et des dépendances qui dépassent la cinquantaine de tokens des RNN." },
        { title: 'Multi-Head Attention', path: 'wiki/concepts/multi-head-attention.md', tags: ['IA', 'NLP'], summary: "Plusieurs attentions lancées en parallèle (huit en général), chacune apprenant un type de relation différent (syntaxe, sens, coréférence). Les sorties sont concaténées puis projetées, ce qui permet de regarder plusieurs sous-espaces à la fois." },
        { title: 'Encodage positionnel', path: 'wiki/concepts/positional-encoding.md', tags: ['IA', 'NLP'], summary: "Les Transformers traitent tous les tokens en parallèle : ils ne savent donc rien de l'ordre des mots. L'encodage positionnel ajoute aux embeddings des ondes sinus et cosinus de fréquences variées, ce qui donne la position sans paramètre entraînable." },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 1 }, { from: 2, to: 3 }, { from: 2, to: 4 },
        { from: 3, to: 4 }, { from: 1, to: 5 },
      ],
      chatQuestion: "L'attention est-elle la forme définitive, ou les State Space Models vont-ils la remplacer ?",
      chatAnswerLead: { text: "[[L'attention]] n'est pas la forme définitive : [[les State Space Models]] (Mamba, S4) attaquent déjà sa complexité en O(n²). Leur coût croît [[linéairement]] avec la longueur de séquence, tout en gardant des résultats compétitifs sur les tâches à contexte long." },
      chatAnswerDetail: "L'attention garde un avantage énorme : tous les grands LLM (GPT, Claude, Gemini) reposent dessus, et les GPU sont taillés pour la multiplication matricielle. Pour la déloger, les SSM devront prouver autre chose que leur efficacité théorique — une supériorité pratique à grande échelle.",
      chatSource: 'attention-is-all-you-need.md',
    },

    {
      id: 'business',
      label: 'Business',
      icon: 'trending-up',
      filename: 'stripe-strategy.md',
      sourceNoteContext: "Une note de stratégie écrite la veille d'un conseil : d'où vient l'argent, d'où vient la croissance, et ce qui pourrait casser.",
      sourceNote: `# L'évolution stratégique de Stripe

## D'un outil pour développeurs à une infrastructure économique

Stripe a commencé par « 7 lignes de code pour accepter des paiements ». La formule cache la
vraie stratégie : Stripe n'a pas gagné en rendant le paiement plus simple, mais en faisant
du développeur l'acheteur.

## Les mouvements clés
- **Distribution API-First** : chaque développeur qui intègre Stripe devient un ambassadeur
  interne. Pas besoin d'équipe commerciale sur les PME
- **Produit composé** : Payments → Billing → Tax → Treasury → Issuing. Chaque produit
  exploite les données du précédent. Les coûts de changement grimpent en flèche : un
  processeur de paiement se remplace, toute une pile financière non
- **Économie des réseaux de cartes** : les intégrations directes avec Visa et Mastercard
  suppriment les acquéreurs intermédiaires. 15 à 25 points de base de marge en plus,
  d'après les estimations, face aux concurrents qui passent par les acquéreurs historiques

## D'où vient l'argent
- 2,9 % + 0,30 $ par transaction (les paiements de base)
- Billing, Tax et Radar : 0,4 à 0,8 % de plus par transaction
- Une part croissante vient des produits hors paiement (Link, Capital, Atlas)
- Environ 1 000 milliards de dollars de volume traité en 2023, soit plus de 14 milliards
  de revenus nets

## Où Stripe se situe
- face à Adyen : Stripe gagne sur l'expérience développeur, Adyen sur les grands comptes
- face à Square : Stripe d'abord en ligne, Square d'abord en caisse. Les deux convergent
- Menace : les grands marchands qui construisent leur propre solution (Shopify, DoorDash)

## Questions ouvertes
- Stripe peut-elle continuer à croître sans s'étendre au crédit ou aux services voisins ?
- L'expansion en Chine et en Asie du Sud-Est reste marginale : barrière réglementaire ou
  choix stratégique ?`,
      extractedItems: [
        { name: 'Stripe', type: 'entity', lineIdx: 0 },
        { name: 'Visa', type: 'entity', lineIdx: 0 },
        { name: 'Mastercard', type: 'entity', lineIdx: 0 },
        { name: 'Distribution API-First', type: 'concept', lineIdx: 0 },
        { name: 'Produit composé', type: 'concept', lineIdx: 0 },
        { name: 'Économie des réseaux de cartes', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Stripe', path: 'wiki/entities/stripe.md', tags: ['Fintech', 'SaaS'], summary: "Entreprise d'infrastructure de paiement fondée en 2010. Sa stratégie : distribuer par l'API en visant les développeurs, puis empiler les produits (Billing, Tax, Treasury, Issuing). Environ 1 000 milliards de dollars de volume traité et plus de 14 milliards de revenu net." },
        { title: 'Visa & Mastercard', path: 'wiki/entities/visa-mastercard.md', tags: ['Fintech', 'Réseaux'], summary: "Les deux réseaux de cartes qui traitent la majorité des paiements dans le monde. Les processeurs doivent passer par leur infrastructure ; une intégration directe qui évite les acquéreurs peut rapporter 15 à 25 points de base de marge." },
        { title: 'Distribution API-First', path: 'wiki/concepts/api-first-distribution.md', tags: ['Stratégie', 'Go-to-Market'], summary: "Une façon de vendre où le produit passe par une API, avec les développeurs pour cible. Chaque intégrateur devient un ambassadeur interne, et l'adoption monte par le bas sans équipe commerciale. Stripe est le modèle du genre." },
        { title: 'Stratégie de produit composé', path: 'wiki/concepts/compound-product.md', tags: ['Stratégie', 'Produit'], summary: "Empiler des produits qui se nourrissent les uns les autres : chaque couche exploite les données de la précédente. Les coûts de changement explosent — remplacer un produit est facile, remplacer toute la pile est presque impossible." },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 1 }, { from: 2, to: 3 }, { from: 1, to: 3 },
        { from: 1, to: 4 }, { from: 3, to: 5 }, { from: 4, to: 5 },
      ],
      chatQuestion: 'Stripe peut-elle continuer à croître sans se lancer dans le crédit ?',
      chatAnswerLead: { text: "[[Stripe]] bute sur un plafond de croissance classique : les marges du paiement se resserrent (le tarif 2,9 % + 0,30 $ subit déjà la pression des solutions maison de Shopify et de DoorDash). L'entreprise doit soit descendre vers des services voisins plus rentables (crédit, capital), soit accepter de croître moins vite." },
      chatAnswerDetail: "La stratégie du produit composé est sa réponse : chaque couche s'appuie sur la précédente, si bien qu'il devient de plus en plus dur de remplacer l'ensemble. Mais le crédit est le service financier le plus rentable — et celui que Stripe a le plus hésité à attaquer.",
      chatSource: 'stripe-strategy.md',
    },
  ],
};
