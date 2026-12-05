import type { ScenariosTranslation } from './types';

export const es: ScenariosTranslation = {
  scenarios: [
    {
      id: 'daily-life',
      label: 'Vida diaria',
      icon: 'heart',
      filename: 'sleep-hygiene.md',
      sourceNoteContext: 'Una nota de referencia sobre el sueño: lo que dice la investigación de cómo dormimos, qué se rompe cuando duermes poco y qué hábitos sirven de algo. La guardas para arreglar tus propias noches.',
      sourceNote: `# Por qué dormimos: hallazgos clave

Dormir es lo mejor que podemos hacer para reiniciar cerebro y cuerpo.

## Arquitectura del sueño
- NREM Etapa 3 (sueño profundo): restauración física, función inmunitaria
- REM: procesamiento emocional, creatividad, consolidación de la memoria
- Cada ciclo dura ~90 min; lo ideal son 4-5 ciclos por noche

## Lo que cuesta la deuda de sueño
- Tras 1 semana con 6 h/noche, el rendimiento cognitivo equivale a ir con 0.05% de alcohol en sangre
- La deuda crónica se asocia con el Alzheimer: la limpieza glinfática cae un 60%
- 5 h de sueño → la testosterona cae un 10-15% en hombres jóvenes sanos

## Higiene del sueño
- Temperatura óptima del dormitorio: 18-19 °C
- Nada de luz azul 90 min antes de dormir: la melanopsina es más sensible a 480 nm
- La cafeína dura 6 h en el cuerpo; último café antes de las 2 pm
- La hora de levantarse importa más que la de acostarse

## Preguntas abiertas
- ¿Las siestas compensan la deuda nocturna? La evidencia es mixta
- Melatonina: 0.3 mg es tan efectiva como 3 mg. La mayoría de los suplementos están sobredosificados.`,
      extractedItems: [
        { name: 'Matthew Walker', type: 'entity', lineIdx: 0 },
        { name: 'Sistema glinfático', type: 'entity', lineIdx: 0 },
        { name: 'Arquitectura del sueño', type: 'concept', lineIdx: 0 },
        { name: 'Deuda de sueño', type: 'concept', lineIdx: 0 },
        { name: 'Cafeína', type: 'entity', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Sistema glinfático', path: 'wiki/entities/glymphatic-system.md', tags: ['Neuroscience', 'Brain'], summary: 'El sistema que limpia los residuos del cerebro y que trabaja sobre todo durante el sueño profundo. Dormir mal de forma crónica reduce esa limpieza hasta un 60%, lo que ata el mal dormir al riesgo de Alzheimer.' },
        { title: 'Matthew Walker', path: 'wiki/entities/matthew-walker.md', tags: ['Scientist', 'Author'], summary: 'Neurocientífico e investigador del sueño, autor de «Por qué dormimos». Mostró lo importante que es el sueño profundo para la limpieza glinfática y lo que la deuda de sueño se va cobrando en la cabeza.' },
        { title: 'Arquitectura del sueño', path: 'wiki/concepts/sleep-architecture.md', tags: ['Neuroscience', 'Sleep'], summary: 'Cómo se ordenan los ciclos: la fase NREM 3 repara el cuerpo y sostiene las defensas, y el REM se ocupa de lo emocional y de fijar la memoria. Cada ciclo dura ~90 minutos, y lo ideal son 4-5 por noche.' },
        { title: 'Deuda de sueño', path: 'wiki/concepts/sleep-debt.md', tags: ['Health', 'Cognition'], summary: 'Lo que se va acumulando cuando duermes poco. Tras una semana con 6 h/noche, el rendimiento cognitivo equivale a 0.05% de alcohol en sangre. Viene con alteraciones hormonales, menos sensibilidad a la insulina y una corteza prefrontal que rinde peor.' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 3 }, { from: 1, to: 0 }, { from: 1, to: 3 },
        { from: 2, to: 3 }, { from: 2, to: 4 }, { from: 3, to: 5 },
      ],
      chatQuestion: '¿Qué le pasa al cerebro si duermes mal durante años?',
      chatAnswerLead: { text: '[[Dormir poco de forma crónica]] castiga el [[sistema glinfático]], que es el que limpia los residuos del cerebro mientras duermes profundo. Los estudios ven caídas de hasta el 60% en esa limpieza cuando el sueño escaso se mantiene meses, y de ahí sale un vínculo bastante directo con el riesgo de neurodegeneración.' },
      chatAnswerDetail: 'Aparte de lo glinfático, la deuda de sueño toca la testosterona (cae un 10-15% con 5 h), empeora la sensibilidad a la insulina y deja la corteza prefrontal peor: la zona que decide y la que frena los impulsos.',
      chatSource: 'sleep-hygiene.md',
    },

    {
      id: 'reading',
      label: 'Lectura profunda',
      icon: 'book-open',
      filename: 'thinking-fast-and-slow.md',
      sourceNoteContext: 'Notas de lectura del clásico de Kahneman. No es un resumen del libro: es lo que te cambió la manera de decidir.',
      sourceNote: `# Pensar rápido, pensar despacio — Notas de lectura

La idea de Kahneman: creemos que decidimos con la razón, y en realidad manda un
Sistema 1 intuitivo que se equivoca siempre en lo mismo.

## Sistema 1 vs Sistema 2
- Sistema 1: rápido, automático, sin que te cueste nada. Reconoce caras, nota hostilidad
  en una voz, responde 2+2. No se apaga nunca.
- Sistema 2: lento, deliberado, costoso. Multiplica 17×24, rellena un formulario fiscal,
  comprueba si un argumento se sostiene. Y delega en el Sistema 1 siempre que puede.

El problema central: el Sistema 2 es perezoso. Avala los juicios instantáneos del Sistema 1
sin verificarlos. Aquí nacen la mayoría de los sesgos cognitivos.

## Heurísticas y sesgos clave

**Heurística de disponibilidad**
Calculamos lo probable por lo fácil que nos viene un ejemplo a la cabeza. Los ataques de
tiburón parecen más frecuentes que las complicaciones de la diabetes, porque salen en los
medios y se quedan; la diabetes mata 200 000 veces más gente al año.

**Anclaje**
Un número puesto sobre la mesa ancla todo lo que viene después. A unos agentes inmobiliarios
les enseñaron un precio de salida un 15% más alto que a otros, y sus estimaciones acabaron más
altas, aunque todos insistieran en que el ancla no les había tocado. No te enteras de que te
está pasando.

**Aversión a la pérdida**
Una pérdida duele más o menos el doble que la alegría de ganar lo mismo. De ahí que:
- La gente aguanta las acciones que pierden y vende las que ganan (efecto de disposición)
- «Envío gratis» funciona mejor que «$5 de descuento»
- Un recorte de sueldo indigna, aunque el salario real suba con la inflación

## La teoría de las perspectivas (el Nobel)
La utilidad depende del punto de partida: no valoramos en absoluto, valoramos contra una
referencia. Cobra $1000 de bono y estás contento; cóbralo cuando tu compañero ha cobrado
$2000 y te sabe a pérdida.

## Mis conclusiones
- Antes de una decisión importante, obliga al Sistema 2 a entrar: escribe el problema,
  apunta qué sesgos pueden estar jugando y duerme en ello.
- En una reunión, no enseñes un número antes de tiempo si no quieres anclar la conversación.
- Con el dinero, automatiza lo que puedas: que decida el Sistema 1 y los ahorros se salven
  del impulso. Se configura una vez y se olvida.

## Preguntas a las que sigo dándole vueltas
- ¿Se puede entrenar el Sistema 1? El reconocimiento de patrones de los grandes maestros de
  ajedrez sugiere que sí.
- ¿Hay terrenos donde el Sistema 1 gana al Sistema 2? (¿Blink contra la deliberación?)
- ¿Cómo interactúa esto con el razonamiento de los LLM? ¿Son los LLM un Sistema 2 puro, o pueden
  simular la intuición del Sistema 1?`,
      extractedItems: [
        { name: 'Daniel Kahneman', type: 'entity', lineIdx: 0 },
        { name: 'Sistema 1', type: 'concept', lineIdx: 0 },
        { name: 'Sistema 2', type: 'concept', lineIdx: 0 },
        { name: 'Heurística de disponibilidad', type: 'concept', lineIdx: 0 },
        { name: 'Anclaje', type: 'concept', lineIdx: 0 },
        { name: 'Aversión a la pérdida', type: 'concept', lineIdx: 0 },
        { name: 'Teoría de las perspectivas', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Daniel Kahneman', path: 'wiki/entities/daniel-kahneman.md', tags: ['Psychologist', 'Nobel Laureate'], summary: 'Psicólogo israelí-estadounidense que ganó el Premio Nobel de Economía en 2002 por la teoría de las perspectivas. Con Amos Tversky puso en pie la economía del comportamiento y sacó a la luz los sesgos sistemáticos con los que decidimos.' },
        { title: 'Sistema 1', path: 'wiki/concepts/system-1.md', tags: ['Cognition', 'Psychology'], summary: 'El modo de pensar rápido y automático que no se apaga nunca. Reconoce patrones, suelta juicios al instante y va de intuición. De ahí sale la mayoría de los sesgos: trabaja por debajo de la conciencia.' },
        { title: 'Sistema 2', path: 'wiki/concepts/system-2.md', tags: ['Cognition', 'Psychology'], summary: 'El modo lento, el que piensa de verdad: razonamiento complejo, lógica, decisiones conscientes. Cuesta energía, así que es perezoso y casi siempre se fía de lo que ya ha decidido el Sistema 1 sin comprobarlo.' },
        { title: 'Efecto de anclaje', path: 'wiki/concepts/anchoring-effect.md', tags: ['Bias', 'Decision-Making'], summary: 'El sesgo por el que un primer número pesa demasiado en lo que se decide luego. Funciona sin que te enteres: hasta los expertos que niegan haber sido influidos muestran el efecto entero en un experimento.' },
        { title: 'Teoría de las perspectivas', path: 'wiki/concepts/prospect-theory.md', tags: ['Behavioral Economics', 'Psychology'], summary: 'Kahneman y Tversky demostraron que la gente no valora en absoluto, sino desde un punto de referencia: el mismo resultado sienta distinto según con qué se compare.' },
      ],
      links: [
        { from: 0, to: 1 }, { from: 0, to: 4 }, { from: 1, to: 2 }, { from: 1, to: 3 },
        { from: 3, to: 4 }, { from: 0, to: 5 }, { from: 4, to: 5 },
      ],
      chatQuestion: '¿Cómo se reparten el trabajo el Sistema 1 y el Sistema 2 cuando decides?',
      chatAnswerLead: { text: '[[El Sistema 1]] no para de soltar intuiciones, y [[el Sistema 2]] las firma casi siempre sin mirarlas. Para decidir bien hay que forzar [[la entrada del Sistema 2]]: escribir el problema, apuntar los sesgos que pueden estar jugando y dormir en ello antes de mover ficha.' },
      chatAnswerDetail: 'Lo que dice Kahneman es que el Sistema 2 no es un buen revisor del Sistema 1: hay que empujarlo para que entre, y cuando entra lo normal es que justifique lo que el Sistema 1 ya había decidido.',
      chatSource: 'thinking-fast-and-slow.md',
    },

    {
      id: 'inspiration',
      label: 'Inspiración',
      icon: 'scissors',
      filename: 'thinking-clippings.md',
      sourceNoteContext: 'Recortes de artículos, ensayos y entrevistas que giran todos alrededor de lo mismo: cómo pensar mejor. Los guardas con la esperanza de que algún día se toquen entre ellos.',
      sourceNote: `# Modelos mentales y pensamiento — Recortes

Colección ecléctica. La actualizo cada vez que un modelo mental aparece en varios
libros o conversaciones.

## Sobre hechos y creencias
> Recortado de James Clear
«Necesitamos una idea razonablemente exacta del mundo para movernos por él. Pero “exacta” no
es lo único que prioriza la cabeza. Si un cerebro espera una recompensa por creer algo, lo cree
encantado. Por eso hay creencias falsas que aguantan: no porque sean verdad, sino porque
cumplen una función social, la de unirnos a los nuestros.»

## Cómo pensar por ti mismo
> Recortado de Paul Graham
«Hay trabajos que no salen bien si piensas como todo el mundo. Lo difícil es saber dónde
estás tú: los más convencionales están seguros de ser independientes, y los que de verdad lo
son temen no serlo bastante.»

## Pensamiento de segundo orden
> Recortado de Farnam Street
«Pensar en primer orden es simple y superficial, y casi todo el mundo lo hace. Pensar en
segundo orden es seguir la cadena de lo que viene después de una decisión. Muchos resultados
extraordinarios salen de decisiones que en primer orden parecían malas y en segundo orden
eran buenas.»

## Inversión
> Recortado de Farnam Street
«La idea de la inversión es no atacar un problema difícil desde un solo lado: dale la vuelta y
míralo también del revés. Charlie Munger: “Solo quiero saber dónde voy a morir, para no ir
nunca allí”.»

## Sobre pronósticos
> Recortado de Morgan Housel
«Casi todos los problemas son más complicados de lo que parecen, y casi todas las soluciones
deberían ser más simples de lo que son. Lee menos pronósticos y más historia. Estudia más
fracasos y menos éxitos.»

## Lo que quiero conectar
- Hechos contra creencias → ¿el pegamento del grupo?
- Pensamiento de segundo orden + inversión → los dos premian ir hondo antes que abarcar
- El espectro de Graham → ¿dónde estoy yo de verdad?`,
      extractedItems: [
        { name: 'James Clear', type: 'entity', lineIdx: 0 },
        { name: 'Paul Graham', type: 'entity', lineIdx: 0 },
        { name: 'Charlie Munger', type: 'entity', lineIdx: 0 },
        { name: 'Pensamiento de segundo orden', type: 'concept', lineIdx: 0 },
        { name: 'Inversión', type: 'concept', lineIdx: 0 },
        { name: 'Pensamiento independiente', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'James Clear', path: 'wiki/entities/james-clear.md', tags: ['Author', 'Habits'], summary: 'Autor de «Atomic Habits», escribe sobre hábitos, decisiones y conducta. Le interesa por qué la gente sostiene creencias falsas y cuánto pesa la tribu a la hora de creernos algo.' },
        { title: 'Paul Graham', path: 'wiki/entities/paul-graham.md', tags: ['Founder', 'Essayist'], summary: 'Cofundador de Y Combinator y ensayista sobre startups, tecnología y cómo pensamos. En «How to Think for Yourself» separa la independencia de criterio en tres piezas: rigor con la verdad, aguante frente al grupo y curiosidad.' },
        { title: 'Pensamiento de segundo orden', path: 'wiki/concepts/second-order-thinking.md', tags: ['Mental Model', 'Decision-Making'], summary: 'Seguir la cadena de consecuencias más allá del primer resultado. Muchas cosas extraordinarias salen de decisiones que en primer orden parecían malas. La técnica: preguntar una y otra vez «¿y entonces qué?».' },
        { title: 'Inversión', path: 'wiki/concepts/inversion.md', tags: ['Mental Model', 'Decision-Making'], summary: 'Mirar un problema del derecho y del revés. En vez de preguntar cómo llegar a un resultado, pregunta cómo asegurarte de lo contrario y luego no hagas esas cosas. «Es más fácil evitar la estupidez que buscar la brillantez.»' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 1, to: 3 }, { from: 2, to: 3 }, { from: 0, to: 1 },
        { from: 1, to: 4 }, { from: 0, to: 5 }, { from: 3, to: 4 },
      ],
      chatQuestion: '¿Qué tienen en común el pensamiento de segundo orden y la inversión?',
      chatAnswerLead: { text: '[[El pensamiento de segundo orden]] y [[la inversión]] van los dos a lo hondo y te obligan a frenar la primera intuición. Uno sigue las consecuencias hacia adelante; la otra busca el fracaso posible y lo desmonta antes de empezar. Ninguno de los dos se queda en lo que salta a la vista.' },
      chatAnswerDetail: 'Donde se separan: el segundo orden suma (¿qué más pasa?), la inversión resta (¿qué evito?). Juntos funcionan bien: primero quitas con la inversión las opciones malas, y luego miras con calma las que quedan.',
      chatSource: 'thinking-clippings.md',
    },

    {
      id: 'creation',
      label: 'Creación de contenido',
      icon: 'mic',
      filename: 'podcast-episode-plan.md',
      sourceNoteContext: 'El plan de producción de un episodio de podcast: perfil del invitado, preguntas por orden, el arco de la conversación. Lo que separa una entrevista preparada de una charla que se va sola.',
      sourceNote: `# The Knowledge Stack — Plan del episodio 12

Invitado: Dr. Andy Matuschak (investigador independiente, ex-Apple, ex-Khan Academy)
Tema: «Herramientas para pensar y el futuro de la lectura»

## Perfil del invitado
- Lideró la I+D de Khan Academy en algoritmos de aprendizaje por dominio
- Trabajó en Apple en las primeras iniciativas educativas del iPad
- Dirige ahora un laboratorio de investigación independiente sobre herramientas para pensar
- Conocido por la metodología «Evergreen notes» y por investigar «Working in public»
- Su ensayo «Why books don't work» armó un buen debate en la comunidad PKM

## Preguntas centrales
1. Escribiste que «los libros no funcionan»: la mayoría se olvida del 90% de lo que lee.
   ¿Cómo sería un medio que sirviera de verdad para transmitir conocimiento?
2. Tu método de evergreen notes se apoya en notas atómicas y en resumirlas por capas.
   ¿En qué se diferencia de tomar apuntes a la manera de siempre?
3. Has hablado mucho de la distancia entre lo que se investiga en herramientas para pensar y
   lo que llega a la gente. ¿Dónde está el mayor atasco?
4. Si un LLM ya responde al instante sobre cualquier libro,
   ¿qué papel le queda a la lectura humana en 2026?
5. Investigas en abierto del todo: publicas ideas a medio hacer cada día.
   ¿No mete ruido? ¿Cómo equilibras profundidad y velocidad?

## Referencias clave a mencionar
- Matuschak, A. (2019). «Why books don't work»
- Nielsen, M. (2018). «Augmenting human intellect»
- Engelbart, D. (1962). «Augmenting Human Intellect» — la madre de todas las demos

## Preguntas abiertas para después de la entrevista
- ¿Debería leer el ensayo completo de Andy sobre «Evergreen notes» antes de grabar?
- ¿Necesito un segundo invitado como contrapunto?
- Logística de grabación: ¿nota de voz asíncrona o vídeo en directo?`,
      extractedItems: [
        { name: 'Andy Matuschak', type: 'entity', lineIdx: 0 },
        { name: 'Khan Academy', type: 'entity', lineIdx: 0 },
        { name: 'Douglas Engelbart', type: 'entity', lineIdx: 0 },
        { name: 'Evergreen Notes', type: 'concept', lineIdx: 0 },
        { name: 'Herramientas para pensar', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Andy Matuschak', path: 'wiki/entities/andy-matuschak.md', tags: ['Researcher', 'PKM'], summary: 'Investigador independiente centrado en herramientas para pensar. Antes en Khan Academy y Apple. Conocido por el ensayo «Why books don’t work» y por el método de evergreen notes: conocimiento en notas atómicas y bien enlazadas.' },
        { title: 'Khan Academy', path: 'wiki/entities/khan-academy.md', tags: ['Education', 'Nonprofit'], summary: 'Plataforma educativa en línea fundada por Sal Khan. Famosa por el aprendizaje por dominio y por el aula invertida. Allí Matuschak llevó la I+D en sistemas de aprendizaje adaptativo.' },
        { title: 'Evergreen Notes', path: 'wiki/concepts/evergreen-notes.md', tags: ['PKM', 'Methodology'], summary: 'Un método de notas en el que cada nota es una idea, las notas se nombran por concepto y se van resumiendo en capas. Se escriben para durar y para seguir afinándose, no para guardar un pensamiento del momento.' },
        { title: 'Herramientas para pensar', path: 'wiki/concepts/tools-for-thought.md', tags: ['Technology', 'Cognition'], summary: 'Programas y sistemas pensados para ampliar lo que una persona puede pensar, recordar y crear. La idea arranca con «Augmenting Human Intellect», de Engelbart, en 1962. El reto sigue siendo el mismo: que lo que sale de un laboratorio llegue a la gente.' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 1 }, { from: 2, to: 3 }, { from: 1, to: 3 },
        { from: 0, to: 4 }, { from: 2, to: 5 }, { from: 4, to: 5 },
      ],
      chatQuestion: '¿En qué se diferencian las evergreen notes de tomar apuntes a la manera de siempre?',
      chatAnswerLead: { text: '[[Las evergreen notes]] se escriben para que sirvan siempre y se van afinando con los años; los apuntes de siempre capturan lo que pensabas ese día y se quedan ahí. La diferencia está en tres cosas: [[una idea por nota]], [[nombrar por concepto]] y no por fuente, y [[resumir en capas]] para que la nota se vaya destilando.' },
      chatAnswerDetail: 'El cambio es pasar de «¿qué leí?» a «¿qué creo?». El apunte normal es bibliográfico; la evergreen note es tuya, es lo que sostienes. Por eso se pueden combinar: ideas nuevas salen de enlazar notas atómicas, sin volver a las fuentes.',
      chatSource: 'podcast-episode-plan.md',
    },

    {
      id: 'academic',
      label: 'Investigación académica',
      icon: 'microscope',
      filename: 'attention-is-all-you-need.md',
      sourceNoteContext: 'Notas de investigación sobre un paper que cambió la IA: el repaso profundo que haces cuando necesitas los fundamentos y no los titulares. Vaswani et al., 2017.',
      sourceNote: `# Attention Is All You Need — Notas

El paper que mató las RNN y dio a luz al Transformer. Vaswani et al., 2017.

## La idea central
En vez de ir token a token como una RNN, lo procesa todo a la vez con atención: cada token
mira a todos los demás y decide cuáles importan. El cuello de botella era ir en secuencia,
no una característica que hubiera que conservar.

## Cómo funciona la atención
- Self-Attention: cada palabra de la frase mira a todas las demás. Eso engancha
dependencias de largo alcance que las RNN pierden a partir de ~50 tokens.
- Multi-Head Attention: lanza 8 atenciones en paralelo y cada cabeza se especializa en un
tipo de relación (sintaxis, semántica, correferencia). Los resultados se concatenan.
- Scaled Dot-Product: la operación Q·K^T dividida por sqrt(d_k). Sin el factor de
escalado, los gradientes explotan en dimensiones altas.

## Codificación posicional
Como no hay recurrencia, el modelo no sabe en qué orden van las palabras. Se arregla sumando
ondas seno/coseno de distintas frecuencias a los embeddings de entrada: así lleva la posición
encima sin añadir un solo parámetro.

## Por qué esto lo cambió todo
- El entrenamiento se pudo paralelizar (las RNN iban token a token; un Transformer entrena la
secuencia entera de una vez) → se puede escalar a más datos
- Dependencias de largo alcance: la memoria de una RNN son ~50 tokens; un Transformer no tiene
tope fijo, solo el de su ventana de contexto (que pasó de 512 a más de 1M de tokens)
- De aquí salen directamente BERT (2018), GPT (2018+) y todos los LLM que usamos hoy

## Preguntas abiertas
- ¿De verdad es la forma final? Los State Space Models (Mamba, S4) le discuten
la complejidad cuadrática de la atención
- ¿Las cabezas aprenden cosas distintas de verdad, o hay redundancia?`,
      extractedItems: [
        { name: 'Vaswani et al.', type: 'entity', lineIdx: 0 },
        { name: 'Google Brain', type: 'entity', lineIdx: 0 },
        { name: 'BERT', type: 'entity', lineIdx: 0 },
        { name: 'Self-Attention', type: 'concept', lineIdx: 0 },
        { name: 'Multi-Head Attention', type: 'concept', lineIdx: 0 },
        { name: 'Codificación posicional', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Vaswani et al.', path: 'wiki/entities/vaswani-et-al.md', tags: ['AI', 'Researchers'], summary: 'El equipo de Google Brain que publicó «Attention Is All You Need» (2017), el paper que trajo la arquitectura Transformer. Con eso cayeron las RNN, el entrenamiento en paralelo se volvió normal y salieron BERT, GPT y todos los LLM que vinieron detrás.' },
        { title: 'BERT', path: 'wiki/entities/bert.md', tags: ['AI', 'NLP'], summary: 'Bidirectional Encoder Representations from Transformers, publicado por Google en 2018. Se montó sobre los encoders del Transformer y sacó los mejores resultados del momento en 11 tareas de NLP: bastaba con preentrenar y luego afinar.' },
        { title: 'Self-Attention', path: 'wiki/concepts/self-attention.md', tags: ['AI', 'NLP'], summary: 'El mecanismo central del Transformer: cada token de la secuencia mira a la vez a todos los demás y calcula cuánto le importa cada uno. Eso permite el procesamiento en paralelo y alcanza dependencias que las RNN pierden pasados ~50 tokens.' },
        { title: 'Multi-Head Attention', path: 'wiki/concepts/multi-head-attention.md', tags: ['AI', 'NLP'], summary: 'Lanza varias atenciones en paralelo (lo típico son 8 cabezas) y cada cabeza aprende un tipo de relación: sintaxis, semántica, correferencia. Las salidas se concatenan y se proyectan, así el modelo atiende a varios subespacios a la vez.' },
        { title: 'Codificación posicional', path: 'wiki/concepts/positional-encoding.md', tags: ['AI', 'NLP'], summary: 'Como el Transformer procesa todos los tokens a la vez, no tiene idea del orden. La codificación posicional le suma ondas seno/coseno de frecuencias distintas a los embeddings de entrada: así lleva la posición encima sin un parámetro entrenable de más.' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 1 }, { from: 2, to: 3 }, { from: 2, to: 4 },
        { from: 3, to: 4 }, { from: 1, to: 5 },
      ],
      chatQuestion: '¿Es la atención el punto final, o los State Space Models la van a sustituir?',
      chatAnswerLead: { text: '[[La atención]] no es el último capítulo: los [[State Space Models]] (Mamba, S4) le discuten la complejidad O(n²). Los SSM escalan de forma lineal con la longitud de la secuencia y en contexto largo rinden igual de bien.' },
      chatAnswerDetail: 'Aun así, la atención tiene todo un ecosistema a favor: cada LLM grande (GPT, Claude, Gemini) está montado sobre ella y las GPU están afinadas para multiplicar matrices. A los SSM les falta demostrar que son mejores a escala, no solo en el papel, antes de desbancarla.',
      chatSource: 'attention-is-all-you-need.md',
    },

    {
      id: 'business',
      label: 'Negocios',
      icon: 'trending-up',
      filename: 'stripe-strategy.md',
      sourceNoteContext: 'Un análisis de estrategia competitiva: el modelo de negocio, por dónde crece y cómo está colocado frente a los demás. Lo que escribe un responsable de producto, un consultor o un fundador antes de una decisión que pesa.',
      sourceNote: `# La evolución estratégica de Stripe

## De herramienta para desarrolladores a infraestructura económica

Stripe empezó como «siete líneas de código para aceptar pagos». La frase tapa la estrategia
de verdad: no ganaron haciendo más fácil cobrar, ganaron haciendo que el comprador fuera
el desarrollador.

## Movimientos estratégicos clave
- **Distribución API-first**: cada desarrollador que integra Stripe la defiende dentro de su
  empresa. Para las pymes no hace falta equipo de ventas
- **Producto compuesto**: Payments → Billing → Tax → Treasury → Issuing. Cada producto se
  apoya en los datos del anterior, y cambiar de proveedor se vuelve cada vez más caro:
  puedes cambiar de procesador de pagos, no de todo tu sistema financiero a la vez.
- **Saltarse las redes de tarjetas**: Stripe se conecta directo con Visa y Mastercard y se
  come al adquirente de en medio. Frente a quien sigue enrutando por adquirentes
  tradicionales, se le estima una ventaja de margen de 15-25 pb.

## Modelo de ingresos
- 2.9% + $0.30 por transacción (pagos básicos)
- Billing/Tax/Radar: 0.4-0.8% adicional por transacción
- Cada vez pesan más los productos que no son pagos (Link, Capital, Atlas)
- Volumen de pagos estimado en $1T+ (2023), de donde salen unos $14B+ de ingresos netos

## Posición competitiva
- Contra Adyen: Stripe gana en experiencia para el desarrollador; Adyen, en grandes cuentas
- Contra Square: Stripe nació online y Square, en el punto de venta. Cada vez se parecen más
- Amenaza: que los grandes comercios se lo monten por su cuenta (Shopify, DoorDash)

## Preguntas abiertas
- ¿Puede seguir creciendo sin meterse en préstamos o en negocios cercanos?
- En China y el Sudeste Asiático sigue siendo casi nada: ¿barrera regulatoria o decisión?`,
      extractedItems: [
        { name: 'Stripe', type: 'entity', lineIdx: 0 },
        { name: 'Visa', type: 'entity', lineIdx: 0 },
        { name: 'Mastercard', type: 'entity', lineIdx: 0 },
        { name: 'Distribución API-First', type: 'concept', lineIdx: 0 },
        { name: 'Producto compuesto', type: 'concept', lineIdx: 0 },
        { name: 'Redes de tarjetas', type: 'concept', lineIdx: 0 },
      ],
      generatedPages: [
        { title: 'Stripe', path: 'wiki/entities/stripe.md', tags: ['Fintech', 'SaaS'], summary: 'Empresa de infraestructura de pagos fundada en 2010. Su jugada: llegar a los desarrolladores por API para que ellos la metan en su empresa, y después ir sumando capas (Billing, Tax, Treasury, Issuing). Se le estiman $1T+ de volumen y $14B+ de ingresos netos.' },
        { title: 'Visa y Mastercard', path: 'wiki/entities/visa-mastercard.md', tags: ['Fintech', 'Networks'], summary: 'Las dos redes de tarjetas que mueven casi todo el pago de consumo. Cualquier procesador tiene que pasar por ellas: conectarse directo y saltarse al adquirente puede valer 15-25 pb de margen.' },
        { title: 'Distribución API-First', path: 'wiki/concepts/api-first-distribution.md', tags: ['Strategy', 'Go-to-Market'], summary: 'Una forma de salir al mercado en la que el producto llega por API y lo integra un desarrollador. Ese integrador pasa a defenderlo dentro de su empresa, y la adopción sube desde abajo, sin equipo comercial de por medio. Stripe es el caso de manual.' },
        { title: 'Estrategia de producto compuesto', path: 'wiki/concepts/compound-product.md', tags: ['Strategy', 'Product'], summary: 'Construir productos que se apoyan unos en otros: cada capa nueva usa los datos de la anterior. Así cambiar de proveedor se vuelve carísimo: cambiar una pieza es fácil, cambiar todo el sistema es casi imposible.' },
      ],
      links: [
        { from: 0, to: 2 }, { from: 0, to: 1 }, { from: 2, to: 3 }, { from: 1, to: 3 },
        { from: 1, to: 4 }, { from: 3, to: 5 }, { from: 4, to: 5 },
      ],
      chatQuestion: '¿Puede Stripe seguir creciendo sin meterse en préstamos?',
      chatAnswerLead: { text: '[[Stripe]] se topa con un techo conocido: el margen del procesamiento de pagos se aprieta (2.9% + $0.30 ya se queda corto cuando Shopify y DoorDash montan lo suyo). O salta a servicios de más margen, como préstamos o capital, o se acostumbra a crecer menos.' },
      chatAnswerDetail: 'El producto compuesto es su respuesta: cada capa se apoya en la anterior y el conjunto se hace cada vez más difícil de cambiar. Ahora bien, los préstamos son el servicio financiero con más margen, y es justo el que Stripe ha mirado con más cuidado.',
      chatSource: 'stripe-strategy.md',
    },
  ],
};