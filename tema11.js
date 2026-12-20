window.DISENOS_APP = window.DISENOS_APP || {};
window.DISENOS_APP.TOPICS = window.DISENOS_APP.TOPICS || {};

window.DISENOS_APP.TOPICS.tema11 = {
  id: 'tema11',
  code: 'TEMA 11',
  subtitle: 'Factores anidados y mixtos',
  title: 'Diseños anidados con efectos aleatorios',
  intro: 'Diferencia entre factores cruzados y anidados (B/A), efectos fijos frente a efectos aleatorios, ecuación estructural del diseño anidado simple y del diseño anidado mixto con dos VI, regla exacta para elegir el denominador de cada F y sintaxis SPSS (MANOVA con /DESIGN ... VS ...).',
  exercisesIntro: 'Los dos diseños anidados resueltos completos de los apuntes: eficacia de dos terapias con 6 terapeutas anidados (3/2) y rendimiento en nadadoras (diseño anidado mixto 2×2/2).',

  sections: [
    {
      id: 'cruzado-anidado-efectos',
      title: 'Cruzado vs. anidado y efectos fijos vs. efectos aleatorios',
      blocks: [
        {
          type: 'callout',
          variant: 'definition',
          label: 'Diseño cruzado vs. Diseño anidado (B/A)',
          html: '<ul class="clean-list"><li><strong>Cruzado ($A \\times B$):</strong> cada nivel de un factor se combina con todos los niveles del otro (existen todas las celdas).</li><li><strong>Anidado ($B/A$, «$B$ dentro de $A$»):</strong> cada nivel de $B$ solo aparece combinado con <em>un único</em> nivel de $A$, nunca con los demás (p. ej., terapeutas especializados en terapia conductual o en cognitiva, nunca en ambas). Las celdas ausentes son estructurales, no errores de recogida.</li></ul>'
        },
        {
          type: 'callout',
          variant: 'definition',
          label: 'Efectos fijos vs. Efectos aleatorios',
          html: '<ul class="clean-list"><li><strong>Efectos fijos:</strong> sus niveles son los únicos que interesan y se repetirían exactamente iguales al replicar el estudio (p. ej., terapia conductual vs. cognitiva).</li><li><strong>Efectos aleatorios:</strong> sus niveles son una muestra de todos los posibles y se busca generalizar más allá de esos niveles concretos (p. ej., los terapeutas o equipos seleccionados).</li><li><strong>Efectos mixtos:</strong> fuente que combina un factor fijo con uno aleatorio anidado (como $A \\times C/B$); se trata a efectos de error e interpretación igual que un efecto aleatorio.</li></ul>'
        }
      ]
    },
    {
      id: 'ecuaciones-denominadores',
      title: 'Ecuaciones estructurales, denominadores de F y sintaxis SPSS',
      blocks: [
        {
          type: 'formula',
          label: 'Anidado simple (A, B/A) y Anidado con dos VI (A, B, C/B)',
          math: '$$\\text{Simple: } Y = \\bar{Y} + A + B/A + E \\qquad\\qquad \\text{Dos VI: } Y = \\bar{Y} + A + B + C/B + AB + AC/B + E$$',
          caption: 'Grados de libertad del factor anidado: $gl_{B/A} = (\\text{niveles totales de } B) - a$. Para la interacción con el anidado: $gl_{AC/B} = gl_A \\cdot gl_{C/B}$.'
        },
        {
          type: 'callout',
          variant: 'rule',
          label: 'Regla fundamental · Qué denominador usa cada F en diseños anidados',
          html: '<ul class="clean-list"><li>Todo <strong>efecto aleatorio o mixto</strong> (que contenga un factor aleatorio anidado) se contrasta siempre contra el <strong>Error (residual)</strong>.</li><li>Todo <strong>efecto fijo</strong> que tenga un factor aleatorio anidado inmediatamente debajo en la estructura <strong>NO</strong> se contrasta contra el Error, sino contra ese <strong>factor aleatorio anidado</strong> (para poder generalizar el efecto fijo sobre los niveles aleatorios).</li></ul>'
        },
        {
          type: 'table',
          headers: ['Diseño', 'Fuente', 'Tipo de efecto', 'Denominador de F'],
          rows: [
            ['Anidado simple ($A, B/A$)', '$B/A$', 'Aleatorio', 'Error ($MC_{\\text{error}}$)'],
            ['Anidado simple ($A, B/A$)', '$A$', 'Fijo (con $B/A$ debajo)', '$B/A$ ($MC_{B/A}$)'],
            ['Anidado mixto ($A, B, C/B$)', '$C/B$', 'Aleatorio', 'Error'],
            ['Anidado mixto ($A, B, C/B$)', '$B$', 'Fijo (con $C/B$ debajo)', '$C/B$'],
            ['Anidado mixto ($A, B, C/B$)', '$A \\times C/B$', 'Mixto (contiene $C/B$)', 'Error'],
            ['Anidado mixto ($A, B, C/B$)', '$A$ y $A \\times B$', 'Fijos (con $A \\times C/B$ debajo)', '$A \\times C/B$']
          ],
          caption: 'Tabla 11.1. Resumen completo de denominadores de F en diseños anidados (error clásico de examen si se usa siempre el residual).'
        },
        {
          type: 'code',
          label: 'Sintaxis SPSS · Fijación de denominadores con MANOVA',
          code: '* Diseño anidado simple (Terapia A, Terapeuta B/A):\nMANOVA Y BY A(1 2) B(1 6)\n  /METHOD = SEQUENTIAL\n  /ERROR = WITHIN+RESIDUAL\n  /DESIGN A VS 1, B WITHIN A = 1 VS WR.\n\n* Diseño anidado mixto 2x2/2 (Tratamiento A, Sexo B, Equipo C/B):\nMANOVA Y BY A B(1 2) C(1 4)\n  /METHOD = SEQUENTIAL\n  /ERROR = WITHIN+RESIDUAL\n  /DESIGN B VS 1, C WITHIN B = 1 VS WR,\n          A VS 2, A*B VS 2, C WITHIN A*B = 2 VS WR.',
          caption: '<code>B WITHIN A = 1 VS WR</code> define el término de error 1 (contra residual <code>WR</code>) y <code>A VS 1</code> contrasta $A$ contra ese término 1.'
        }
      ]
    }
  ],

  exercises: [
    {
      id: 't11-ej1',
      code: 'Ejercicio 11.1',
      category: 'Anidado simple 3/2',
      title: 'Eficacia de dos terapias con seis terapeutas anidados (N = 12)',
      statementHtml: '<p>Dos terapias fijas ($A$: $a_1$ conductual, $a_2$ cognitiva) aplicadas por 6 terapeutas aleatorios ($B/A$: 3 en $a_1$, 3 en $a_2$), 2 pacientes por terapeuta ($N = 12$). Se obtienen $SC_A = 192$, $SC_{B/A} = 76$, $SC_{\\text{error}} = 20$ ($SC_{\\text{total}} = 288$).</p>',
      questions: [
        'Calcule los grados de libertad y medias cuadráticas de cada fuente.',
        'Calcule $F_{B/A}$ y $F_A$ usando el denominador correcto y decida frente a $F_{\\text{tab}}(4,6;0{,}05)=4{,}534$ y $F_{\\text{tab}}(1,4;0{,}05)=7{,}709$.'
      ],
      steps: [
        {
          title: 'Paso 1 · Grados de libertad y medias cuadráticas',
          html: '<ul class="clean-list"><li>$gl_A = 2 - 1 = 1 \\Rightarrow MC_A = 192/1 = \\mathbf{192{,}000}$</li><li>$gl_{B/A} = 6 - 2 = 4 \\Rightarrow MC_{B/A} = 76/4 = \\mathbf{19{,}000}$</li><li>$gl_{\\text{error}} = 11 - (1+4) = 6 \\Rightarrow MC_{\\text{error}} = 20/6 = \\mathbf{3{,}333}$</li></ul>'
        },
        {
          title: 'Paso 2 · Razones F con el denominador adecuado',
          html: '<ul class="clean-list"><li><strong>$B/A$ (aleatorio → contra Error):</strong> $F_{4,6} = 19{,}000 / 3{,}333 = \\mathbf{5{,}700} > 4{,}534 \\Rightarrow$ significativo ($\\hat{\\eta}^2 = 0{,}264$).</li><li><strong>$A$ (fijo → contra $B/A$, NO contra Error):</strong> $F_{1,4} = 192{,}000 / 19{,}000 = \\mathbf{10{,}105} > 7{,}709 \\Rightarrow$ significativo ($\\hat{\\eta}^2 = 0{,}667$).</li></ul>'
        },
        {
          title: 'Solución final comprobada',
          isFinal: true,
          html: '<p>Tanto la terapia ($F_{1,4} = 10{,}105$) como el terapeuta ($F_{4,6} = 5{,}700$) son significativos. Nótese que el valor crítico de $A$ se busca con $(1, 4)$ gl y no $(1, 6)$.</p>'
        }
      ]
    },
    {
      id: 't11-ej2',
      code: 'Ejercicio 11.2',
      category: 'Anidado mixto 2×2/2',
      title: 'Tratamiento deportivo en nadadores y nadadoras (equipos anidados en sexo)',
      statementHtml: '<p>$A$ Tratamiento (fijo, $a=2$), $B$ Sexo (fijo, $b=2$), $C/B$ Equipo (aleatorio, 4 equipos: 2 masculinos, 2 femeninos), $N = 16$. Medias cuadráticas obtenidas: $MC_B = 10816\\ (gl=1)$, $MC_{C/B} = 52\\ (gl=2)$, $MC_A = 1600\\ (gl=1)$, $MC_{AB} = 576\\ (gl=1)$, $MC_{AC/B} = 20\\ (gl=2)$, $MC_{\\text{error}} = 7\\ (gl=8)$.</p>',
      questions: [
        'Indique el denominador y calcule la razón $F$ de cada una de las 5 fuentes.',
        'Sabiendo que $F_{\\text{tab}}(2,8;0{,}05)=4{,}459$ y $F_{\\text{tab}}(1,2;0{,}05)=18{,}513$, interprete el resultado.'
      ],
      steps: [
        {
          title: 'Paso 1 · Fuentes aleatorias y mixtas (denominador = Error, gl = 2 y 8)',
          html: '<ul class="clean-list"><li>$F_{C/B} = 52 / 7 = \\mathbf{7{,}429} > 4{,}459$ (sig.)</li><li>$F_{A \\times C/B} = 20 / 7 = \\mathbf{2{,}857} < 4{,}459$ (no sig.)</li></ul>'
        },
        {
          title: 'Paso 2 · Fuentes fijas (denominador = anidado debajo, gl = 1 y 2)',
          html: '<ul class="clean-list"><li>$F_B = MC_B / MC_{C/B} = 10816 / 52 = \\mathbf{208{,}000} > 18{,}513$ (sig.)</li><li>$F_A = MC_A / MC_{A \\times C/B} = 1600 / 20 = \\mathbf{80{,}000} > 18{,}513$ (sig.)</li><li>$F_{AB} = MC_{AB} / MC_{A \\times C/B} = 576 / 20 = \\mathbf{28{,}800} > 18{,}513$ (sig.)</li></ul>'
        },
        {
          title: 'Solución final comprobada',
          isFinal: true,
          html: '<p>Al ser significativa la interacción $A \\times B$ ($F_{1,2} = 28{,}800$), se interpreta la interacción con Tukey ($\\text{DC} = 21{,}909$): el tratamiento no afecta a los hombres ($72$ vs. $80$, dif. $-8$ no sig.) pero mejora mucho a las mujeres ($8$ a $40$, sig.) sin llegar a equipararlas a ellos.</p>'
        }
      ]
    }
  ],

  quiz: [
    {
      id: 't11-q1',
      tag: 'Denominadores de F',
      stem: 'En un diseño anidado simple ($A$ fijo, $B/A$ aleatorio), ¿qué término de error debe usarse como denominador para contrastar el efecto principal de $A$?',
      correctIndex: 1,
      options: [
        { text: 'Siempre $MC_{\\text{error}}$ (residual), como en cualquier ANOVA.', explanation: 'Incorrecto: ese es el error típico de examen; contrastar $A$ contra el error impediría generalizar más allá de los niveles concretos de $B$.' },
        { text: '$MC_{B/A}$ (el factor aleatorio anidado debajo de $A$), con independencia de que $B/A$ sea significativo o no.', explanation: 'Correcto: para generalizar el efecto del factor fijo $A$ sobre la población de niveles aleatorios de $B$, el denominador de $F_A$ es siempre $MC_{B/A}$.' },
        { text: '$MC_{B/A}$ únicamente si $B/A$ resulta no significativo.', explanation: 'Incorrecto: el denominador de $A$ es $B/A$ tanto si $B/A$ es significativo como si no lo es.' },
        { text: '$MC_{\\text{total}}$.', explanation: 'Incorrecto: $MC_{\\text{total}}$ nunca actúa como denominador de una razón $F$.' }
      ]
    },
    {
      id: 't11-q2',
      tag: 'Grados de libertad anidados',
      stem: 'Si el factor $A$ tiene $a = 3$ modalidades de intervención y en cada modalidad trabajan 4 terapeutas distintos (12 terapeutas en total), ¿cuántos grados de libertad tiene $B/A$?',
      correctIndex: 2,
      options: [
        { text: '$gl_{B/A} = 11$', explanation: 'Incorrecto: $12 - 1 = 11$ sería el $gl$ si $B$ no estuviera anidado en $A$.' },
        { text: '$gl_{B/A} = 3$', explanation: 'Incorrecto: $4 - 1 = 3$ son los grados de libertad dentro de <em>una sola</em> modalidad de $A$; hay 3 modalidades ($3 \\times 3 = 9$).' },
        { text: '$gl_{B/A} = 9$', explanation: 'Correcto: $gl_{B/A} = (\\text{niveles totales de } B) - a = 12 - 3 = 9$.' },
        { text: '$gl_{B/A} = 6$', explanation: 'Incorrecto: $6$ correspondería a $(3-1)(4-1)$ en un diseño cruzado, no a un diseño anidado.' }
      ]
    },
    {
      id: 't11-q3',
      tag: 'Diseño anidado mixto',
      stem: 'En un diseño anidado mixto con $A$ y $B$ fijos cruzados y $C$ aleatorio anidado en $B$ ($C/B$), ¿cuál es el denominador de $F$ para la interacción $A \\times B$ y para $A \\times C/B$?',
      correctIndex: 0,
      options: [
        { text: '$A \\times B$ se prueba contra $A \\times C/B$; y $A \\times C/B$ (efecto mixto) se prueba contra el Error.', explanation: 'Correcto: $A \\times C/B$ contiene un factor aleatorio (es mixto, se trata como aleatorio → Error) y actúa como término de error para los efectos fijos $A$ y $A \\times B$.' },
        { text: 'Ambos se prueban contra $C/B$.', explanation: 'Incorrecto: $C/B$ es el denominador de $B$, no de $A \\times B$ ni de $A \\times C/B$.' },
        { text: 'Ambos se prueban contra el Error residual.', explanation: 'Incorrecto: $A \\times B$ es un efecto fijo con $A \\times C/B$ anidado debajo, por lo que no se prueba contra el residual.' },
        { text: '$A \\times B$ se prueba contra el Error y $A \\times C/B$ contra $C/B$.', explanation: 'Incorrecto: invierte la regla de efectos fijos frente a aleatorios/mixtos.' }
      ]
    },
    {
      id: 't11-q4',
      tag: 'Efectos fijos vs. aleatorios',
      stem: 'Según Kirk (1995) y Maxwell y Delaney (1990), ¿qué caracteriza a un factor de efectos fijos?',
      correctIndex: 3,
      options: [
        { text: 'Que sus niveles se extraen al azar de una población infinita de niveles.', explanation: 'Incorrecto: esa es la definición de un factor de efectos aleatorios.' },
        { text: 'Que siempre aparece anidado dentro de otro factor.', explanation: 'Incorrecto: habitualmente es el factor aleatorio el que aparece anidado.' },
        { text: 'Que no tiene interés teórico y solo sirve para reducir el error.', explanation: 'Incorrecto: eso describe a un factor de bloqueo (Tema 8).' },
        { text: 'Que sus niveles son los únicos que interesan y se incluirían exactamente esos mismos niveles si se replicara el experimento.', explanation: 'Correcto: si se replica el estudio, se vuelven a usar exactamente los mismos niveles del factor fijo.' }
      ]
    }
  ],

  glossary: [
    { term: 'Factor anidado ($B/A$)', definition: 'Factor cuyos niveles aparecen cada uno dentro de un único nivel de otro factor $A$, sin cruzarse con los demás niveles de $A$.' },
    { term: 'Efectos fijos vs. aleatorios', definition: 'Fijos: niveles específicos que se repetirían en una réplica. Aleatorios: muestra de niveles posibles sobre los que se desea generalizar.' },
    { term: 'Diseño anidado mixto', definition: 'Diseño donde alguna fuente combina un factor fijo y uno aleatorio anidado (p. ej. $A \\times C/B$); dicha fuente mixta se trata como aleatoria (error = residual).' },
    { term: '<code>B WITHIN A = 1 VS WR</code>', definition: 'Sintaxis SPSS en <code>MANOVA</code> que define el factor anidado como término de error 1 (probado contra el residual <code>WR</code>) para contrastar después <code>A VS 1</code>.' }
  ]
};
