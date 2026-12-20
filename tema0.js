window.DISENOS_APP = window.DISENOS_APP || {};
window.DISENOS_APP.TOPICS = window.DISENOS_APP.TOPICS || {};

window.DISENOS_APP.TOPICS.tema0 = {
  id: 'tema0',
  code: 'TEMA 0',
  subtitle: 'Introducción metodológica',
  title: 'La psicología científica y su método',
  intro: 'Fundamentos del método científico y del método hipotético-deductivo en Psicología, la jerarquía de provisionalidad (hipótesis, ley y teoría), la distinción entre metodología y técnica estadística, y la clasificación de metodologías según asignación aleatoria y manipulación.',
  exercisesIntro: 'Casos prácticos para identificar el tipo de metodología, distinguir asignación aleatoria frente a selección aleatoria y evaluar validez interna y externa.',

  sections: [
    {
      id: 'metodo-cientifico',
      title: 'El método científico y el método hipotético-deductivo',
      blocks: [
        {
          type: 'list',
          items: [
            'La <strong>ciencia</strong> es un método específico para generar un campo de conocimiento; el conocimiento científico es el que se genera siguiendo este método.',
            'La <strong>finalidad de la ciencia</strong> es explicar la realidad.',
            'La <strong>psicología</strong> es la ciencia que intenta explicar el comportamiento humano (su objeto de estudio).',
            'Para generar ese conocimiento, la psicología recurre al <strong>método hipotético-deductivo</strong>, común a todas las ciencias.'
          ]
        },
        {
          type: 'callout',
          variant: 'definition',
          label: 'Concepto clave · Método hipotético-deductivo',
          html: '<p>Es el procedimiento general por el que la ciencia genera y pone a prueba conocimiento: se parte de un principio que pretende explicar la realidad y se contrasta con observaciones concretas. Es un método general e independiente del objeto de estudio (se aplica igual en psicología que en cualquier otra ciencia).</p><p><strong>Ciclo del contraste:</strong> si el contraste resulta <em>falso</em>, el principio no sirve tal como está formulado y hay que variar su enunciado para volver a ponerlo a prueba; si resulta <em>cierto</em>, el principio sigue vigente, pero solo <strong>de forma provisional</strong>.</p>'
        },
        {
          type: 'callout',
          variant: 'definition',
          label: 'Concepto clave · Provisionalidad y jerarquía de enunciados',
          html: '<p>Ningún enunciado científico se da nunca por definitivo: aunque supere el contraste de las observaciones, se acepta solo «de momento», porque futuras observaciones podrían refutarlo. Según su grado de contrastación, los enunciados se jerarquizan en tres niveles:</p><ul class="clean-list"><li><strong>Hipótesis:</strong> enunciado que se pone a prueba en una investigación concreta (nivel menos contrastado).</li><li><strong>Ley:</strong> se forma cuando se acumulan varias hipótesis, ya contrastadas, referidas a un mismo tema o concepto.</li><li><strong>Teoría:</strong> enunciado más contrastado de todos; la elaboración de teorías es la función primordial de la ciencia.</li></ul>'
        },
        {
          type: 'callout',
          variant: 'warning',
          label: 'Aviso de examen · Metodología ≠ técnica estadística',
          html: '<p>Las <strong>metodologías</strong> son variantes o desarrollos particulares del método hipotético-deductivo: constituyen el procedimiento concreto que se sigue para contrastar la hipótesis. No deben confundirse con las <strong>técnicas estadísticas</strong> que se emplean después para analizar los datos ya recogidos (mezclar ambos planos es un error típico de examen).</p>'
        }
      ]
    },
    {
      id: 'clasificacion-metodologias',
      title: 'Clasificación de las metodologías',
      blocks: [
        {
          type: 'paragraph',
          html: 'Las metodologías se clasifican según <strong>dos criterios de calidad</strong>: la <strong>asignación aleatoria</strong> y la <strong>manipulación</strong> de la variable independiente.'
        },
        {
          type: 'callout',
          variant: 'definition',
          label: 'Asignación aleatoria vs. Selección aleatoria',
          html: '<ul class="clean-list"><li><strong>Asignación aleatoria:</strong> todos los miembros de la <em>muestra</em> tienen la misma probabilidad de pertenecer a cualquiera de las condiciones de la VI (con la única restricción de que los grupos resultantes sean equivalentes en número). Garantiza la <strong>validez interna</strong>.</li><li><strong>Selección aleatoria:</strong> todos los miembros de la <em>población</em> tienen la misma probabilidad de pertenecer a la muestra del estudio. Garantiza la <strong>validez externa</strong>.</li></ul>'
        },
        {
          type: 'callout',
          variant: 'definition',
          label: 'Validez interna, validez externa y manipulación',
          html: '<ul class="clean-list"><li><strong>Validez interna:</strong> grado en que se puede afirmar que los cambios observados en la VD se deben realmente a la manipulación de la VI y no a variables extrañas (garantizada por la asignación aleatoria).</li><li><strong>Validez externa:</strong> grado en que los resultados obtenidos en una muestra se pueden generalizar a la población de la que procede (garantizada por la selección aleatoria).</li><li><strong>Manipulación:</strong> intervenir deliberadamente sobre los miembros de la muestra en función de la condición experimental a la que pertenecen (p. ej., administrar un tranquilizante a un grupo y no administrarlo al otro).</li></ul>'
        },
        {
          type: 'table',
          headers: ['Metodología', 'Asignación aleatoria', 'Manipulación', 'Garantía de validez interna'],
          rows: [
            ['<strong>Experimental</strong>', 'Sí', 'Sí', 'Máxima: reúne los dos criterios de calidad y permite el control más riguroso de variables extrañas.'],
            ['<strong>Cuasi-experimental</strong>', 'No', 'Sí', 'Menor: se manipula la VI, pero sin asignar aleatoriamente los sujetos a las condiciones.'],
            ['<strong>No-experimental</strong>', 'No', 'No', 'Mínima para inferencia causal: no hay manipulación de la VI ni asignación aleatoria.']
          ],
          caption: 'Tabla 0.1. Clasificación de las metodologías según asignación aleatoria y manipulación.'
        }
      ]
    }
  ],

  exercises: [
    {
      id: 't0-ej1',
      code: 'Caso 0.1',
      category: 'Clasificación metodológica',
      title: 'Identificar metodología, asignación y validez en tres estudios aplicados',
      statementHtml: '<p>Clasifique la metodología (experimental, cuasi-experimental o no-experimental) de cada uno de los siguientes planteamientos e indique qué criterio falla cuando no es experimental:</p><ol class="exercise-questions" type="1"><li>Se recluta a 40 pacientes con ansiedad y se sortea qué 20 reciben un tranquilizante y qué 20 reciben placebo.</li><li>En un colegio ya formado con dos aulas (4º A y 4º B), se aplica un nuevo método de lectura a 4º A y el tradicional a 4º B.</li><li>Se compara el rendimiento académico de alumnado que duerme menos de 6 horas frente al que duerme más de 8 horas según sus hábitos habituales.</li></ol>',
      questions: [],
      steps: [
        {
          title: 'Paso 1 · Analizar el estudio 1 (tranquilizante vs. placebo)',
          html: '<p>¿Hay <strong>manipulación</strong>? Sí, el investigador interviene administrando el fármaco a unos y placebo a otros. ¿Hay <strong>asignación aleatoria</strong>? Sí, se sortea quién va a cada condición. Cumple los dos criterios: <strong>metodología experimental</strong>.</p>'
        },
        {
          title: 'Paso 2 · Analizar el estudio 2 (dos aulas ya formadas)',
          html: '<p>¿Hay <strong>manipulación</strong>? Sí, el investigador decide qué método de lectura aplica a cada aula. ¿Hay <strong>asignación aleatoria</strong>? No, los grupos (4º A y 4º B) ya estaban formados de antemano. Por tanto: <strong>metodología cuasi-experimental</strong> (menor validez interna).</p>'
        },
        {
          title: 'Paso 3 · Analizar el estudio 3 (hábitos de sueño)',
          html: '<p>¿Hay <strong>manipulación</strong>? No, el investigador solo observa los hábitos previos de sueño sin intervenir. ¿Hay <strong>asignación aleatoria</strong>? No. Por tanto: <strong>metodología no-experimental</strong>.</p>'
        },
        {
          title: 'Solución final comprobada',
          isFinal: true,
          html: '<p><strong>1)</strong> Experimental (Sí/Sí) &nbsp;|&nbsp; <strong>2)</strong> Cuasi-experimental (No asignación aleatoria / Sí manipulación) &nbsp;|&nbsp; <strong>3)</strong> No-experimental (No/No).</p>'
        }
      ]
    },
    {
      id: 't0-ej2',
      code: 'Caso 0.2',
      category: 'Validez interna vs. externa',
      title: 'Distinguir selección aleatoria y asignación aleatoria en un experimento universitario',
      statementHtml: '<p>Un investigador solicita voluntarios entre estudiantes de 4º de Psicología (muestra no probabilística). Con los 30 voluntarios que acuden, utiliza un generador de números aleatorios para repartir 15 al grupo de entrenamiento en memoria y 15 al grupo control.</p>',
      questions: [
        '¿Existe selección aleatoria? ¿Qué tipo de validez se ve afectada?',
        '¿Existe asignación aleatoria? ¿Qué tipo de validez queda garantizada?'
      ],
      steps: [
        {
          title: 'Paso 1 · Evaluar la selección aleatoria y la validez externa',
          html: '<p>No todos los miembros de la población tenían la misma probabilidad de entrar en la muestra (son voluntarios de un curso concreto). Por tanto, <strong>no hay selección aleatoria</strong>, lo que limita la <strong>validez externa</strong> (generalización a la población).</p>'
        },
        {
          title: 'Paso 2 · Evaluar la asignación aleatoria y la validez interna',
          html: '<p>Dentro de los 30 participantes de la muestra, todos tuvieron la misma probabilidad de ser asignados al grupo experimental o al control (grupos equivalentes de 15). Por tanto, <strong>sí hay asignación aleatoria</strong>, lo que garantiza la <strong>validez interna</strong>.</p>'
        },
        {
          title: 'Solución final comprobada',
          isFinal: true,
          html: '<p><strong>a)</strong> No hay selección aleatoria → se limita la <strong>validez externa</strong>. &nbsp;|&nbsp; <strong>b)</strong> Sí hay asignación aleatoria → se garantiza la <strong>validez interna</strong> (el diseño sigue siendo experimental).</p>'
        }
      ]
    }
  ],

  quiz: [
    {
      id: 't0-q1',
      tag: 'Jerarquía científica',
      stem: 'Según la jerarquía de provisionalidad del método hipotético-deductivo, ¿qué orden va de menor a mayor grado de contrastación?',
      correctIndex: 1,
      options: [
        { text: 'Teoría → Ley → Hipótesis', explanation: 'Incorrecto: ese orden es justo el inverso (de mayor a menor grado de contrastación).' },
        { text: 'Hipótesis → Ley → Teoría', explanation: 'Correcto: la hipótesis es el enunciado puesto a prueba en una investigación concreta; al acumularse varias hipótesis contrastadas sobre un mismo tema se forma una ley; la teoría es el enunciado más contrastado.' },
        { text: 'Ley → Hipótesis → Teoría', explanation: 'Incorrecto: una ley requiere haber acumulado previamente varias hipótesis contrastadas, por lo que nunca puede ser menos contrastada que una hipótesis.' },
        { text: 'Hipótesis → Teoría → Ley', explanation: 'Incorrecto: la teoría está en la cúspide de la jerarquía (mayor grado de contrastación y función primordial de la ciencia), por encima de la ley.' }
      ]
    },
    {
      id: 't0-q2',
      tag: 'Validez',
      stem: '¿Qué procedimiento garantiza directamente la validez interna de un diseño experimental?',
      correctIndex: 0,
      options: [
        { text: 'La asignación aleatoria de los miembros de la muestra a las condiciones de la VI.', explanation: 'Correcto: la asignación aleatoria reparte equilibradamente las variables extrañas entre las condiciones, permitiendo atribuir los cambios en la VD a la manipulación de la VI.' },
        { text: 'La selección aleatoria de los participantes desde la población.', explanation: 'Incorrecto: la selección aleatoria garantiza la validez externa (generalización a la población), no la validez interna.' },
        { text: 'Aplicar una técnica estadística avanzada como el ANOVA.', explanation: 'Incorrecto: no debe confundirse metodología con técnica estadística; un ANOVA no garantiza validez interna si el diseño carece de control experimental.' },
        { text: 'Confirmar definitivamente la hipótesis para eliminar la provisionalidad.', explanation: 'Incorrecto: en ciencia ningún enunciado es definitivo; todos se mantienen siempre de forma provisional.' }
      ]
    },
    {
      id: 't0-q3',
      tag: 'Clasificación de metodologías',
      stem: 'Un estudio manipula la variable independiente pero trabaja con grupos ya formados sin asignación aleatoria. ¿Qué metodología utiliza?',
      correctIndex: 2,
      options: [
        { text: 'Metodología experimental.', explanation: 'Incorrecto: la metodología experimental exige cumplir simultáneamente los dos criterios: asignación aleatoria y manipulación.' },
        { text: 'Metodología no-experimental.', explanation: 'Incorrecto: en la metodología no-experimental no existe manipulación de la VI ni asignación aleatoria.' },
        { text: 'Metodología cuasi-experimental.', explanation: 'Correcto: la metodología cuasi-experimental se caracteriza precisamente por tener manipulación de la VI (Sí) pero sin asignación aleatoria (No), lo que reduce su validez interna.' },
        { text: 'Metodología correlacional multivariada.', explanation: 'Incorrecto: en los apuntes las metodologías se clasifican en experimental, cuasi-experimental y no-experimental según manipulación y asignación aleatoria.' }
      ]
    },
    {
      id: 't0-q4',
      tag: 'Selección vs. Asignación',
      stem: 'Si todos los miembros de la población tienen la misma probabilidad de formar parte de la muestra del estudio, hablamos de:',
      correctIndex: 3,
      options: [
        { text: 'Asignación aleatoria, relacionada con la validez interna.', explanation: 'Incorrecto: la asignación aleatoria reparte a los miembros de la muestra entre las condiciones de la VI, no extrae la muestra desde la población.' },
        { text: 'Manipulación experimental, relacionada con la validez interna.', explanation: 'Incorrecto: la manipulación consiste en intervenir sobre los sujetos según la condición experimental.' },
        { text: 'Asignación aleatoria, relacionada con la validez externa.', explanation: 'Incorrecto: mezcla ambos términos; el procedimiento descrito es selección aleatoria, no asignación aleatoria.' },
        { text: 'Selección aleatoria, relacionada con la validez externa.', explanation: 'Correcto: la selección aleatoria asegura que cualquier miembro de la población pueda ser elegido para la muestra, garantizando la validez externa.' }
      ]
    },
    {
      id: 't0-q5',
      tag: 'Método hipotético-deductivo',
      stem: 'En el método hipotético-deductivo, cuando el contraste con las observaciones resulta «cierto», ¿qué conclusión se extrae?',
      correctIndex: 1,
      options: [
        { text: 'El principio queda demostrado definitivamente y se convierte en verdad universal.', explanation: 'Incorrecto: contradice el principio de provisionalidad de la ciencia.' },
        { text: 'El principio sigue vigente de forma provisional, pues futuras observaciones podrían refutarlo.', explanation: 'Correcto: la provisionalidad implica que ningún enunciado científico es definitivo; superar un contraste solo mantiene su vigencia «de momento».' },
        { text: 'Hay que variar obligatoriamente el enunciado y repetir el contraste.', explanation: 'Incorrecto: variar el enunciado es lo que se hace cuando el resultado del contraste es falso.' },
        { text: 'El enunciado pasa automáticamente de hipótesis a teoría sin contrastes adicionales.', explanation: 'Incorrecto: pasar de hipótesis a ley y a teoría requiere acumular múltiples contrastaciones.' }
      ]
    },
    {
      id: 't0-q6',
      tag: 'Metodología vs. Estadística',
      stem: '¿Cuál de las siguientes afirmaciones refleja correctamente la distinción de los apuntes entre metodología y técnica estadística?',
      correctIndex: 0,
      options: [
        { text: 'La metodología es el procedimiento concreto para contrastar la hipótesis; la técnica estadística se usa después para analizar los datos recogidos.', explanation: 'Correcto: son planos distintos y confundirlos en el examen es uno de los errores más habituales señalados en los apuntes.' },
        { text: 'La metodología experimental es sinónimo de análisis de varianza (ANOVA).', explanation: 'Incorrecto: el ANOVA es una técnica estadística que puede aplicarse a datos recogidos con distintas metodologías.' },
        { text: 'La técnica estadística sustituye la necesidad de asignación aleatoria para lograr validez interna.', explanation: 'Incorrecto: ninguna técnica estadística por sí sola otorga la validez interna que proporciona la asignación aleatoria.' },
        { text: 'El método hipotético-deductivo solo existe en psicología y depende de la técnica estadística elegida.', explanation: 'Incorrecto: el método hipotético-deductivo es general, común a todas las ciencias e independiente del objeto de estudio.' }
      ]
    }
  ],

  glossary: [
    { term: 'Método hipotético-deductivo', definition: 'Procedimiento general común a todas las ciencias: se parte de un principio que explica la realidad y se contrasta con observaciones concretas.' },
    { term: 'Provisionalidad', definition: 'Rasgo del conocimiento científico por el que ningún enunciado se acepta como definitivo, solo «de momento», ya que futuras observaciones podrían refutarlo.' },
    { term: 'Hipótesis, ley y teoría', definition: 'Jerarquía según grado de contrastación: hipótesis (investigación concreta) → ley (acumulación de hipótesis contrastadas) → teoría (máxima contrastación).' },
    { term: 'Asignación aleatoria', definition: 'Todos los miembros de la muestra tienen la misma probabilidad de pertenecer a cualquier condición de la VI (grupos equivalentes en número). Garantiza la validez interna.' },
    { term: 'Selección aleatoria', definition: 'Todos los miembros de la población tienen la misma probabilidad de ser elegidos para la muestra. Garantiza la validez externa.' },
    { term: 'Validez interna', definition: 'Grado en que se puede afirmar que los cambios en la VD se deben realmente a la manipulación de la VI y no a variables extrañas.' },
    { term: 'Validez externa', definition: 'Grado en que los resultados obtenidos en una muestra pueden generalizarse a la población de procedencia.' },
    { term: 'Manipulación', definition: 'Intervenir deliberadamente sobre los miembros de la muestra en función de la condición experimental a la que pertenecen.' },
    { term: 'Metodología experimental / cuasi-experimental / no-experimental', definition: 'Experimental: asignación aleatoria Sí + manipulación Sí. Cuasi-experimental: asignación No + manipulación Sí. No-experimental: asignación No + manipulación No.' }
  ]
};
