window.DISENOS_APP = window.DISENOS_APP || {};
window.DISENOS_APP.TOPICS = window.DISENOS_APP.TOPICS || {};

window.DISENOS_APP.TOPICS.tema5 = {
  id: 'tema5',
  code: 'TEMA 5',
  subtitle: 'Diseños multifactoriales',
  title: 'Contraste de la interacción en un diseño factorial',
  intro: 'Estructura y notación de los diseños factoriales con dos o tres variables independientes, diferencia entre el modelo completo con interacción y el modelo aditivo, formas gráficas de la interacción, descomposición de la varianza, efectos simples y ventajas frente a varios ANOVA unifactoriales.',
  exercisesIntro: 'Ejercicios paso a paso para descomponer grados de libertad y varianza en un diseño factorial, distinguir tipos de interacción y aplicar el orden de decisión correcto.',

  sections: [
    {
      id: 'interaccion-notacion',
      title: 'Interacción, notación y ecuación estructural',
      blocks: [
        {
          type: 'callout',
          variant: 'definition',
          label: 'Concepto clave · Interacción',
          html: '<p>Existe <strong>interacción</strong> cuando la relación entre una VI y la VD está moderada por el nivel de la otra VI: el efecto del factor $A$ sobre la VD cambia según el nivel de $B$ en el que nos fijemos. Si se analizaran dos VI que interactúan mediante dos diseños unifactoriales separados, los resultados <strong>carecerían de validez interna</strong>.</p>'
        },
        {
          type: 'paragraph',
          html: '<strong>Notación:</strong> se escribe el número de condiciones de cada factor separado por $\\times$ (p. ej. $2 \\times 2 = 4$ condiciones; $3 \\times 4 = 12$; $2^3 = 2 \\times 2 \\times 2 = 8$). El punto directriz es comprobar si existe interacción (ya sea porque la teoría presupone que <em>NO</em> existe o porque presupone que <em>SÍ</em> existe).'
        },
        {
          type: 'formula',
          label: 'Modelo completo (dos VI) vs. Modelo aditivo (sin interacción)',
          math: '$$\\text{Completo: } Y = \\bar{Y} + A + B + AB + E \\qquad\\qquad \\text{Aditivo: } Y = \\bar{Y} + A + B + E$$',
          caption: '<strong>Efecto principal ($A$ o $B$):</strong> parte del resultado explicada por un factor promediando sobre todos los niveles del otro ($A = \\bar{Y}_a - \\bar{Y}$). <strong>Interacción ($AB$):</strong> lo que sobra cuando el resultado conjunto no coincide con la suma de efectos principales.'
        }
      ]
    },
    {
      id: 'formas-graficas-procedimiento',
      title: 'Formas gráficas de la interacción y procedimiento de análisis',
      blocks: [
        {
          type: 'table',
          headers: ['Forma gráfica', 'Comportamiento de las líneas', 'Implicación interpretativa'],
          rows: [
            ['<strong>Sin interacción</strong>', 'Las líneas permanecen <strong>paralelas</strong> (nunca se juntan ni separan).', 'El efecto de un factor es idéntico en todos los niveles del otro → modelo aditivo válido.'],
            ['<strong>Ordinal positiva</strong>', 'Las líneas se <strong>separan</strong> hacia la derecha.', 'La diferencia entre condiciones aumenta al cambiar de nivel del otro factor.'],
            ['<strong>Ordinal negativa</strong>', 'Las líneas se <strong>juntan</strong> hacia la derecha.', 'La diferencia entre condiciones disminuye al cambiar de nivel del otro factor.'],
            ['<strong>Interacción cruzada</strong>', 'Las líneas se <strong>cruzan formando un aspa</strong> (ej. hiperactividad y estimulantes).', 'Puede anular los efectos principales en el promedio global aunque la interacción sea muy fuerte.']
          ],
          caption: 'Tabla 5.1. Formas gráficas de la interacción en diseños factoriales.'
        },
        {
          type: 'callout',
          variant: 'rule',
          label: 'Regla de oro · Nunca interpretar efectos principales sin comprobar antes la interacción',
          html: '<ul class="clean-list"><li><strong>Si la interacción $AB$ ES significativa:</strong> si el modelo presuponía que no había interacción, se desconfirma el modelo; si sí la presuponía, se analizan los <strong>efectos simples</strong> (contrastes específicos entre combinaciones manteniendo fijo un nivel del otro factor).</li><li><strong>Si la interacción $AB$ NO es significativa:</strong> si se presuponía interacción, se desconfirma el modelo; si no se presuponía, se interpretan los efectos principales (con contrastes específicos del Tema 4 si algún factor tiene $> 2$ niveles).</li></ul>'
        },
        {
          type: 'callout',
          variant: 'definition',
          label: 'Ventajas del ANOVA factorial frente a varios ANOVA unifactoriales',
          html: '<ol class="clean-list"><li>Permite <strong>verificar si existe interacción</strong> (imposible en un ANOVA unifactorial).</li><li>Suele ser <strong>más potente</strong>: al extraer del error el efecto del otro factor (y la interacción), el término residual ($MC_E$) se reduce.</li></ol>'
        }
      ]
    },
    {
      id: 'descomposicion-tres-vi',
      title: 'Descomposición de varianza, gl y diseño con tres VI',
      blocks: [
        {
          type: 'table',
          headers: ['Fuente', 'SC', 'gl', 'MC', 'F'],
          rows: [
            ['$A$', '$SC_A$', '$a - 1$', '$SC_A / gl_A$', '$MC_A / MC_E$'],
            ['$B$', '$SC_B$', '$b - 1$', '$SC_B / gl_B$', '$MC_B / MC_E$'],
            ['$A \\times B$', '$SC_{AB}$', '$(a - 1)(b - 1)$', '$SC_{AB} / gl_{AB}$', '$MC_{AB} / MC_E$'],
            ['Error ($E$)', '$SC_E$', '$gl_{\\text{total}} - (gl_A + gl_B + gl_{AB})$', '$SC_E / gl_E$', '—'],
            { summary: true, cells: ['Total', '$SC_{\\text{total}}$', '$N - 1$', '—', '—'] }
          ],
          caption: 'Tabla 5.2. Descomposición de la varianza en un diseño factorial con dos VI ($SC_{\\text{total}} = SC_A + SC_B + SC_{AB} + SC_E$).'
        },
        {
          type: 'formula',
          label: 'Modelo estructural completo con tres VI (A, B y C)',
          math: '$$Y = \\bar{Y}_{ABC} + A + B + C + AB + AC + BC + ABC + E$$',
          caption: '<strong>Orden obligatorio de análisis con tres VI:</strong> 1º interacción triple ($ABC$); 2º interacciones dobles ($AB, AC, BC$); 3º efectos principales ($A, B, C$).'
        }
      ]
    }
  ],

  exercises: [
    {
      id: 't5-ej1',
      code: 'Ejercicio 5.1',
      category: 'Tabla ANOVA factorial',
      title: 'Descomposición de grados de libertad y razones F en un diseño factorial 3 × 4',
      statementHtml: '<p>Se aplica un diseño factorial $3 \\times 4$ (Factor $A$ con $a=3$ niveles, Factor $B$ con $b=4$ niveles) con $n = 5$ sujetos por combinación ($N = 60$). Se obtienen $SC_A = 80$, $SC_B = 120$, $SC_{AB} = 180$ y $SC_{\\text{total}} = 860$.</p>',
      questions: [
        'Calcule los grados de libertad de $A$, $B$, $A \\times B$, Error y Total.',
        'Calcule $SC_E$, las medias cuadráticas y las tres razones $F$.'
      ],
      steps: [
        {
          title: 'Paso 1 · Grados de libertad',
          html: '<ul class="clean-list"><li>$gl_{\\text{total}} = 60 - 1 = \\mathbf{59}$</li><li>$gl_A = 3 - 1 = \\mathbf{2}$; &nbsp; $gl_B = 4 - 1 = \\mathbf{3}$; &nbsp; $gl_{AB} = 2 \\cdot 3 = \\mathbf{6}$</li><li>$gl_E = 59 - (2 + 3 + 6) = 59 - 11 = \\mathbf{48}$</li></ul>'
        },
        {
          title: 'Paso 2 · SC del error y medias cuadráticas',
          html: '<p>$SC_E = 860 - (80 + 120 + 180) = 860 - 380 = \\mathbf{480}$.</p><p>$MC_A = 80/2 = 40$; &nbsp; $MC_B = 120/3 = 40$; &nbsp; $MC_{AB} = 180/6 = 30$; &nbsp; $MC_E = 480/48 = \\mathbf{10}$.</p>'
        },
        {
          title: 'Paso 3 · Razones F (todas contra el mismo MC_E)',
          html: '<p>$F_A = 40/10 = \\mathbf{4{,}00}$; &nbsp; $F_B = 40/10 = \\mathbf{4{,}00}$; &nbsp; $F_{AB} = 30/10 = \\mathbf{3{,}00}$.</p>'
        },
        {
          title: 'Solución final comprobada',
          isFinal: true,
          html: '<p>Si $F_{AB} = 3{,}00$ supera su valor crítico $F_{\\text{tab}}(6, 48; 0{,}05) \\approx 2{,}29$, la interacción es significativa y <strong>deben analizarse los efectos simples</strong> en lugar de interpretar aisladamente $A$ y $B$.</p>'
        }
      ]
    },
    {
      id: 't5-ej2',
      code: 'Ejercicio 5.2',
      category: 'Modelo aditivo vs. interacción',
      title: 'Detectar interacción cruzada a partir de una tabla de medias 2 × 2',
      statementHtml: '<p>En un diseño $2 \\times 2$ con igual $n$ por celda, las medias observadas son: $a_1b_1 = 20$, $a_1b_2 = 10$, $a_2b_1 = 10$, $a_2b_2 = 20$.</p>',
      questions: [
        'Calcule las medias marginales de $A$ y $B$ y los efectos principales.',
        '¿Qué predice el modelo aditivo para la celda $a_1b_1$ y cuánto vale el efecto de interacción $\\widehat{\\alpha\\beta}_{11}$?'
      ],
      steps: [
        {
          title: 'Paso 1 · Media general y medias marginales',
          html: '<p>$\\bar{Y} = (20+10+10+20)/4 = 15$. Medias marginales: $\\bar{Y}_{a_1} = 15$, $\\bar{Y}_{a_2} = 15$, $\\bar{Y}_{b_1} = 15$, $\\bar{Y}_{b_2} = 15$.</p><p>Por tanto, <strong>todos los efectos principales son exactamente $0$</strong> ($A = 0$, $B = 0$).</p>'
        },
        {
          title: 'Paso 2 · Predicción aditiva vs. valor real (interacción)',
          html: '<p>El modelo aditivo predice $\\bar{Y} + A + B = 15 + 0 + 0 = 15$ para todas las celdas, pero $a_1b_1$ vale $20$.</p><p>Efecto de interacción en $a_1b_1$: $\\widehat{\\alpha\\beta}_{11} = 20 - 15 - 0 - 0 = \\mathbf{+5}$ (y $-5$ en $a_1b_2$, $-5$ en $a_2b_1$, $+5$ en $a_2b_2$).</p>'
        },
        {
          title: 'Solución final comprobada',
          isFinal: true,
          html: '<p>Es una <strong>interacción cruzada perfecta</strong>: las líneas forman un aspa y los efectos principales salen $0$ porque el efecto positivo en $b_1$ se cancela con el negativo en $b_2$.</p>'
        }
      ]
    }
  ],

  quiz: [
    {
      id: 't5-q1',
      tag: 'Interacción',
      stem: '¿Por qué es un error grave interpretar directamente los efectos principales de $A$ y $B$ sin haber comprobado antes la interacción $A \\times B$?',
      correctIndex: 1,
      options: [
        { text: 'Porque en un diseño factorial los efectos principales nunca pueden calcularse si hay dos factores.', explanation: 'Incorrecto: siempre pueden calcularse matemáticamente, el problema es que pueden resultar engañosos.' },
        { text: 'Porque si existe interacción (especialmente cruzada), el efecto de un factor cambia según el nivel del otro y los promedios globales pueden ocultar o distorsionar la relación real.', explanation: 'Correcto: en una interacción cruzada los efectos opuestos pueden cancelarse al promediar, haciendo nulos los efectos principales pese a existir un fuerte efecto real.' },
        { text: 'Porque la interacción siempre consume todos los grados de libertad del error.', explanation: 'Incorrecto: cuando hay más de un sujeto por celda, $gl_E = gl_{\\text{total}} - (gl_A + gl_B + gl_{AB}) > 0$.' },
        { text: 'Porque los efectos principales solo existen en diseños con tres VI.', explanation: 'Incorrecto: los efectos principales existen en cualquier diseño factorial (2 VI, 3 VI, etc.).' }
      ]
    },
    {
      id: 't5-q2',
      tag: 'Formas gráficas',
      stem: 'En la representación gráfica de un diseño $2 \\times 2$, las dos líneas correspondientes a $b_1$ y $b_2$ son perfectamente paralelas. ¿Qué indica esto?',
      correctIndex: 0,
      options: [
        { text: 'No existe interacción: el efecto del factor $A$ es el mismo en $b_1$ y en $b_2$ (modelo aditivo).', explanation: 'Correcto: paralelismo gráfico equivale exactamente a ausencia de interacción.' },
        { text: 'Existe una interacción ordinal positiva.', explanation: 'Incorrecto: en la interacción ordinal positiva las líneas se separan hacia la derecha, no son paralelas.' },
        { text: 'Existe una interacción cruzada.', explanation: 'Incorrecto: en la interacción cruzada las líneas se cortan formando un aspa.' },
        { text: 'Ninguno de los dos efectos principales puede ser significativo.', explanation: 'Incorrecto: las líneas pueden ser paralelas y tener pendiente pronunciada (efecto de $A$) y separación vertical (efecto de $B$).' }
      ]
    },
    {
      id: 't5-q3',
      tag: 'Grados de libertad',
      stem: 'En un diseño factorial $3 \\times 5$ con $n = 4$ observaciones por celda ($N = 60$), ¿cuánto valen $gl_{AB}$ y $gl_E$?',
      correctIndex: 2,
      options: [
        { text: '$gl_{AB} = 15$, $gl_E = 44$', explanation: 'Incorrecto: $gl_{AB} = (a-1)(b-1) = 2 \\cdot 4 = 8$, no $a \\cdot b = 15$.' },
        { text: '$gl_{AB} = 6$, $gl_E = 47$', explanation: 'Incorrecto: $(3-1)(5-1) = 2 \\cdot 4 = 8$, no $2 + 4 = 6$.' },
        { text: '$gl_{AB} = 8$, $gl_E = 45$', explanation: 'Correcto: $gl_A = 2$, $gl_B = 4$, $gl_{AB} = 2 \\cdot 4 = 8$, $gl_{\\text{total}} = 59$, luego $gl_E = 59 - (2 + 4 + 8) = 45$.' },
        { text: '$gl_{AB} = 8$, $gl_E = 51$', explanation: 'Incorrecto: has restado solo $gl_{AB} = 8$ de $59$, olvidando restar también $gl_A = 2$ y $gl_B = 4$.' }
      ]
    },
    {
      id: 't5-q4',
      tag: 'Diseño con 3 VI',
      stem: '¿En qué orden debe analizarse un diseño factorial completo con tres variables independientes ($A, B, C$)?',
      correctIndex: 3,
      options: [
        { text: '1º efectos principales ($A, B, C$), 2º interacciones dobles, 3º interacción triple ($ABC$).', explanation: 'Incorrecto: es exactamente el orden inverso; nunca se interpretan efectos de orden inferior antes de comprobar los de orden superior.' },
        { text: '1º interacciones dobles, 2º efectos principales, 3º interacción triple.', explanation: 'Incorrecto: la interacción triple ($ABC$) debe comprobarse siempre en primer lugar.' },
        { text: 'En cualquier orden, porque todas las fuentes son ortogonales.', explanation: 'Incorrecto: aunque las fuentes sean ortogonales en un diseño equilibrado, la interpretación sustantiva exige empezar por la interacción de mayor orden.' },
        { text: '1º interacción triple ($ABC$), 2º interacciones dobles ($AB, AC, BC$), 3º efectos principales ($A, B, C$).', explanation: 'Correcto: si la interacción triple es significativa, el modelo aditivo no es válido y hay que analizar las combinaciones concretas de los tres factores.' }
      ]
    },
    {
      id: 't5-q5',
      tag: 'Efecto simple',
      stem: '¿Qué es un «efecto simple» cuando la interacción $A \\times B$ resulta significativa?',
      correctIndex: 1,
      options: [
        { text: 'El efecto de un factor promediado sobre todos los niveles del otro factor.', explanation: 'Incorrecto: eso es la definición de efecto principal, no de efecto simple.' },
        { text: 'El efecto de un factor evaluado dentro de un único nivel fijo del otro factor (p. ej., comparar niveles de $A$ solo en $b_1$).', explanation: 'Correcto: cuando hay interacción, se descompone el efecto de un factor manteniendo constante cada nivel del otro.' },
        { text: 'Cualquier comparación entre dos medias de un diseño unifactorial.', explanation: 'Incorrecto: eso es una comparación simple (Tema 4), que no debe confundirse con efecto simple (Tema 5).' },
        { text: 'La diferencia entre $SC_{\\text{total}}$ y $SC_E$.', explanation: 'Incorrecto: eso sería la suma de cuadrados explicada por todo el modelo.' }
      ]
    }
  ],

  glossary: [
    { term: 'Interacción ($A \\times B$)', definition: 'Moderación del efecto de una VI por los niveles de otra VI. Gráficamente se manifiesta como falta de paralelismo (ordinal positiva, ordinal negativa o cruzada).' },
    { term: 'Modelo aditivo', definition: 'Modelo que asume ausencia de interacción ($Y = \\bar{Y} + A + B + E$): el efecto conjunto es la simple suma de los efectos principales.' },
    { term: 'Efecto principal', definition: 'Efecto de un factor promediado sobre todos los niveles del otro factor ($A = \\bar{Y}_a - \\bar{Y}$).' },
    { term: 'Efecto simple', definition: 'Efecto de un factor calculado dentro de un único nivel fijo del otro factor. Es lo que se analiza cuando la interacción es significativa.' },
    { term: 'Diseño $a \\times b \\times c$', definition: 'Notación de un diseño factorial completo cuyo número total de condiciones experimentales es el producto de los niveles de cada factor.' }
  ]
};
