window.DISENOS_APP = window.DISENOS_APP || {};
window.DISENOS_APP.TOPICS = window.DISENOS_APP.TOPICS || {};

window.DISENOS_APP.TOPICS.tema8 = {
  id: 'tema8',
  code: 'TEMA 8',
  subtitle: 'Bloqueo simple y cuadrado latino',
  title: 'Reducción del componente residual mediante el bloqueo',
  intro: 'Control experimental de una variable extraña categórica (bloqueo simple) o de dos variables extrañas simultáneas ahorrando condiciones (cuadrado latino). Supuestos de validez, ecuación estructural, ganancia de potencia, comparación con el diseño factorial y sintaxis SPSS.',
  exercisesIntro: 'Los dos ejemplos completos de los apuntes (empatía madre-hijo con bloqueo simple y habilidad lectoescritora con cuadrado latino 3/3×3) explicados paso a paso.',

  sections: [
    {
      id: 'diseno-bloques',
      title: 'Diseños con bloques: supuestos y ecuación estructural',
      blocks: [
        {
          type: 'callout',
          variant: 'definition',
          label: 'Concepto clave · Diseño con bloques (estratificación)',
          html: '<p>Estrategia para controlar una <strong>variable extraña</strong> relacionada con la VD agrupando a los participantes en bloques homogéneos según esa variable y aplicando todas las condiciones de la VI dentro de cada bloque. Estadísticamente se trata como una segunda VI ($B$), aunque no tenga interés teórico propio.</p>'
        },
        {
          type: 'callout',
          variant: 'rule',
          label: 'Los dos supuestos que validan un diseño con bloques',
          html: '<ol class="clean-list"><li><strong>Ausencia de interacción ($A \\times B$ no significativa):</strong> el modelo debe ser <strong>aditivo</strong>. Si hubiera interacción, $B$ deja de ser un bloqueo válido y pasa a ser una segunda VI de pleno derecho.</li><li><strong>Relación real con la VD ($B$ significativa):</strong> la variable bloqueada debe ser una variable extraña y no irrelevante; si no explica suficiente varianza, restar sus $gl$ al error perjudicaría la potencia.</li></ol>'
        },
        {
          type: 'formula',
          label: 'Ecuación estructural del bloqueo simple y reducción al modelo aditivo',
          math: '$$\\text{Comprobación: } Y = \\bar{Y} + A + B + AB + E \\quad\\xrightarrow{AB\\ \\text{no sig.}}\\quad Y = \\bar{Y} + A + B + E$$',
          caption: 'Si $A \\times B$ no es significativa, <strong>no hace falta rehacer la ecuación estructural</strong>: simplemente se suman $SC_{AB}$ y $gl_{AB}$ al error. Al extraer $SC_B$ del error, baja $MC_{\\text{error}}$, sube $F_A$ y aumenta la potencia.'
        },
        {
          type: 'callout',
          variant: 'example',
          label: 'Ejemplo guía 1 · Empatía madre-hijo (bloqueo de ansiedad)',
          html: '<p>VI ($A$): presencia/ausencia de familiares ($a=2$). Bloqueo ($B$): ansiedad ($b=3$: tranquilizante, placebo, estimulante). $N=12$. La interacción $A \\times B$ no es significativa ($F_{2,6}=3{,}231 < 5{,}143$). Al pasar al modelo aditivo ($SC_{\\text{error}} = 52 + 56 = 108$, $gl=8$, $MC_{\\text{error}}=13{,}5$), el efecto de $A$ es <strong>significativo</strong> ($F_{1,8}=8{,}000 > 5{,}318$). <em>Sin bloquear $B$</em>, $MC_{\\text{error}}$ subiría a $33{,}2$ y $F_{1,10}=3{,}253$ dejaría de ser significativo.</p>'
        }
      ]
    },
    {
      id: 'cuadrado-latino',
      title: 'Diseños de cuadrado latino: doble bloqueo y comparación',
      blocks: [
        {
          type: 'callout',
          variant: 'definition',
          label: 'Concepto clave · Cuadrado latino (doble bloqueo)',
          html: '<p>Controla simultáneamente <strong>dos variables extrañas</strong> ($B$ y $C$) además de la VI ($A$), con el requisito de que los tres factores tengan el <strong>mismo número de condiciones</strong> ($a = b = c$). Cada condición de $A$ aparece exactamente una vez en cada fila ($B$) y en cada columna ($C$), ahorrando condiciones ($a \\times a = 9$ en lugar de $3 \\times 3 \\times 3 = 27$).</p>'
        },
        {
          type: 'callout',
          variant: 'warning',
          label: 'Pregunta de examen habitual · Estructura incompleta',
          html: '<p>Si se pregunta qué media tiene una combinación de $B \\times C$ con un nivel de $A$ que <em>no</em> ocupó esa celda del cuadrado (p. ej., $a_2$ en $b_1c_1$ si esa celda tiene $a_1$), la respuesta correcta es <strong>ninguna</strong>: esa combinación no tiene datos porque la estructura es incompleta.</p>'
        },
        {
          type: 'formula',
          label: 'Ecuación estructural y efecto anidado A/BC',
          math: '$$Y = \\bar{Y} + A + B + C + A/BC + E \\qquad\\qquad \\widehat{A/BC} = \\bar{Y}_{A/BC} - \\bar{Y} - \\hat{A} - \\hat{B} - \\hat{C}$$',
          caption: 'Como $A$ no se cruza con todas las combinaciones de $B \\times C$, el único término de interacción estimable es $A/BC$ ($gl_{A/BC} = a^2 - (gl_A + gl_B + gl_C) - 1$). Si no es significativo, su $SC$ y sus $gl$ se suman al error.'
        },
        {
          type: 'table',
          headers: ['Aspecto', 'Bloqueo (1 factor)', 'Cuadrado latino (doble bloqueo)', 'Diseño factorial (Tema 5)'],
          rows: [
            ['<strong>VI de interés</strong>', '1 ($A$)', '1 ($A$)', '2 o más ($A, B\\dots$)'],
            ['<strong>Factores de bloqueo</strong>', '1 ($B$)', '2 ($B$ y $C$)', '0'],
            ['<strong>Estructura / Condiciones</strong>', 'Cruzada ($a \\times b$)', 'Incompleta ($a \\times a$, con $a=b=c$)', 'Cruzada ($a \\times b$)'],
            ['<strong>Interacción estimable</strong>', '$A \\times B$ (se busca que NO sea sig.)', '$A/BC$ (no se estiman $AB, AC, BC$ aparte)', '$A \\times B$ (es el objeto de interés)']
          ],
          caption: 'Tabla 8.1. Comparación entre bloqueo simple, cuadrado latino y diseño factorial.'
        },
        {
          type: 'code',
          label: 'Sintaxis SPSS · Bloqueo (paso 1 completo, paso 2 aditivo) y Cuadrado latino',
          code: '* Bloqueo simple:\nUNIANOVA Y BY A B /METHOD=SSTYPE(3) /DESIGN=A B A*B.\nUNIANOVA Y BY A B /METHOD=SSTYPE(3) /DESIGN=A B.\n\n* Cuadrado latino (SPSS etiqueta A/BC como A*B*C):\nUNIANOVA Y BY A B C /METHOD=SSTYPE(3) /DESIGN=A B C A*B*C.\nUNIANOVA Y BY A B C /METHOD=SSTYPE(3) /DESIGN=A B C.',
          caption: 'En el primer <code>UNIANOVA</code> se verifica aditividad; en el segundo se obtiene la $F$ definitiva del modelo aditivo.'
        }
      ]
    }
  ],

  exercises: [
    {
      id: 't8-ej1',
      code: 'Ejercicio 8.1',
      category: 'Bloqueo simple',
      title: 'Paso del modelo completo al modelo aditivo y efecto del bloqueo (Empatía madre-hijo)',
      statementHtml: '<p>En el ejemplo de empatía madre-hijo ($a=2$, $b=3$, $N=12$), el ANOVA completo da: $SC_A = 108\\ (gl=1)$, $SC_B = 224\\ (gl=2)$, $SC_{AB} = 56\\ (gl=2)$, $SC_{\\text{error}} = 52\\ (gl=6)$, $SC_{\\text{total}} = 440\\ (gl=11)$.</p>',
      questions: [
        'Compruebe el supuesto de aditividad sabiendo que $F_{\\text{tab}}(2, 6; 0{,}05) = 5{,}143$.',
        'Calcule $MC_{\\text{error}}$ y $F_A$ en el modelo aditivo ($F_{\\text{tab}}(1,8;0{,}05)=5{,}318$) y compárelo con lo que ocurriría si no se hubiera bloqueado $B$ ($F_{\\text{tab}}(1,10;0{,}05)=4{,}965$).'
      ],
      steps: [
        {
          title: 'Paso 1 · Comprobar aditividad (interacción A × B)',
          html: '<p>$MC_{AB} = 56/2 = 28$; $MC_{\\text{error}} = 52/6 = 8{,}667$; $F_{AB} = 28 / 8{,}667 = \\mathbf{3{,}231} < 5{,}143$. Como no es significativa, <strong>se cumple la aditividad</strong>.</p>'
        },
        {
          title: 'Paso 2 · Modelo aditivo (sumar AB al error)',
          html: '<p>$SC_{\\text{error nuevo}} = 52 + 56 = 108$; $gl_{\\text{error nuevo}} = 6 + 2 = 8$; $MC_{\\text{error}} = 108/8 = \\mathbf{13{,}500}$.</p><p>$F_A = 108 / 13{,}500 = \\mathbf{8{,}000} > 5{,}318 \\Rightarrow$ <strong>$A$ es significativo</strong> ($p < 0{,}05$). Además $F_B = 112 / 13{,}5 = 8{,}296$ (bloqueo eficaz).</p>'
        },
        {
          title: 'Paso 3 · Comparación sin bloquear B',
          html: '<p>Sin bloquear $B$, su varianza entra en el error: $SC_{\\text{error}} = 108 + 224 = 332$, $gl = 8 + 2 = 10$, $MC_{\\text{error}} = 33{,}200 \\Rightarrow F_A = 108 / 33{,}200 = \\mathbf{3{,}253} < 4{,}965$ (dejaría de ser significativo).</p>'
        },
        {
          title: 'Solución final comprobada',
          isFinal: true,
          html: '<p>El bloqueo redujo $MC_{\\text{error}}$ de $33{,}200$ a $13{,}500$, elevando $F_A$ de $3{,}253$ (no sig.) a $8{,}000$ (sig.) con la misma $SC_A = 108$.</p>'
        }
      ]
    },
    {
      id: 't8-ej2',
      code: 'Ejercicio 8.2',
      category: 'Cuadrado latino 3/3×3',
      title: 'Doble bloqueo en habilidad lectoescritora y comparación post hoc de Tukey',
      statementHtml: '<p>En el cuadrado latino $3/3\\times 3$ ($N=18$, 2 alumnos por celda; $A$ Tratamiento: Control $\\bar{Y}=32$, 3 meses $\\bar{Y}=39$, 6 meses $\\bar{Y}=49$; $B$ Edad; $C$ Estatus), se obtiene: $SC_A=876\\ (gl=2)$, $SC_B=1008\\ (gl=2)$, $SC_C=1404\\ (gl=2)$, $SC_{A/BC}=84\\ (gl=2)$, $SC_{\\text{error}}=96\\ (gl=9)$.</p>',
      questions: [
        'Verifique la aditividad ($F_{\\text{tab}}(2,9;0{,}05)=4{,}256$) y calcule $F_A$ en el modelo aditivo ($F_{\\text{tab}}(2,11;0{,}05)=3{,}982$).',
        'Aplique Tukey con $q(0{,}05, 3, 11) = 3{,}820$ y $n_i = 6$ por tratamiento.'
      ],
      steps: [
        {
          title: 'Paso 1 · Comprobar A/BC y pasar al modelo aditivo',
          html: '<p>$MC_{A/BC} = 84/2 = 42$; $MC_{\\text{error}} = 96/9 = 10{,}667$; $F_{A/BC} = 42/10{,}667 = \\mathbf{3{,}938} < 4{,}256$ (no sig. → modelo aditivo).</p><p>Sumamos $A/BC$ al error: $SC_{\\text{error}} = 96 + 84 = 180$, $gl = 9 + 2 = 11$, $MC_{\\text{error}} = 180/11 = \\mathbf{16{,}364}$.</p><p>$F_A = 438 / 16{,}364 = \\mathbf{26{,}767} > 3{,}982$ (significativo; sin bloquear $B$ ni $C$ sería $F_{2,15} = 2{,}535$, no sig.).</p>'
        },
        {
          title: 'Paso 2 · Distancia crítica de Tukey',
          html: '<p>$\\sum c_i^2/n_i = 1/6 + 1/6 = 0{,}333$; $\\text{DC} = \\dfrac{3{,}820}{\\sqrt{2}} \\sqrt{16{,}364 \\cdot 0{,}333} = 2{,}701 \\cdot 2{,}335 = \\mathbf{6{,}309}$.</p>'
        },
        {
          title: 'Solución final comprobada',
          isFinal: true,
          html: '<p>Las tres diferencias ($39-32=7$, $49-39=10$, $49-32=17$) superan $6{,}309$: las tres condiciones difieren significativamente ($\\text{Control} < 3\\text{ meses} < 6\\text{ meses}$).</p>'
        }
      ]
    }
  ],

  quiz: [
    {
      id: 't8-q1',
      tag: 'Supuestos del bloqueo',
      stem: 'Si en un diseño con un factor de bloqueo $B$ resulta significativa la interacción $A \\times B$, ¿qué implica esto?',
      correctIndex: 1,
      options: [
        { text: 'Que el bloqueo ha sido extraordinariamente eficaz y se suman $SC_{AB}$ y $gl_{AB}$ al error.', explanation: 'Incorrecto: sumar $AB$ al error solo es válido cuando $A \\times B$ NO es significativa.' },
        { text: 'Que no se cumple el supuesto de aditividad: $B$ no es un bloqueo válido y debe tratarse como una segunda VI manteniendo la interacción en el modelo.', explanation: 'Correcto: si la variable de bloqueo modera el efecto de la VI, pasa a tener relevancia teórica como segunda VI (diseño factorial).' },
        { text: 'Que la variable $B$ es irrelevante y debe eliminarse del análisis.', explanation: 'Incorrecto: que $B$ sea irrelevante ocurriría si ni $B$ ni $A \\times B$ fueran significativas.' },
        { text: 'Que debe sustituirse automáticamente por un cuadrado latino.', explanation: 'Incorrecto: el cuadrado latino también exige aditividad (ausencia de interacción).' }
      ]
    },
    {
      id: 't8-q2',
      tag: 'Cuadrado latino',
      stem: '¿Qué requisito estructural es imprescindible para poder construir un diseño de cuadrado latino con factores $A$, $B$ y $C$?',
      correctIndex: 0,
      options: [
        { text: 'Los tres factores deben tener exactamente el mismo número de condiciones ($a = b = c$).', explanation: 'Correcto: para que cada nivel de $A$ aparezca una vez por fila ($B$) y una vez por columna ($C$), la tabla debe ser cuadrada ($a = b = c$).' },
        { text: 'Deben existir todas las $a \\times b \\times c$ combinaciones experimentales.', explanation: 'Incorrecto: eso es un diseño factorial completo; el cuadrado latino ahorra condiciones usando solo $a \\times a$.' },
        { text: 'La interacción $A \\times B \\times C$ debe ser significativa.', explanation: 'Incorrecto: el supuesto de aditividad exige precisamente que $A/BC$ NO sea significativa.' },
        { text: 'Solo puede haber 1 observación por celda, nunca más.', explanation: 'Incorrecto: en el ejemplo de habilidad lectoescritora hay 2 alumnos por celda ($N = 18$), lo que permite estimar $SC_{\\text{error}}$ independiente de $A/BC$.' }
      ]
    },
    {
      id: 't8-q3',
      tag: 'Grados de libertad',
      stem: 'En un cuadrado latino $4/4 \\times 4$ con $n = 2$ sujetos por celda ($N = 32$), ¿cuánto valen $gl_{A/BC}$ y $gl_{\\text{error}}$ del modelo completo?',
      correctIndex: 2,
      options: [
        { text: '$gl_{A/BC} = 9$, $gl_{\\text{error}} = 13$', explanation: 'Incorrecto: $gl_{A/BC} = a^2 - (gl_A + gl_B + gl_C) - 1 = 16 - (3+3+3) - 1 = 6$, no $9$.' },
        { text: '$gl_{A/BC} = 3$, $gl_{\\text{error}} = 19$', explanation: 'Incorrecto: $16 - 9 - 1 = 6$, no $3$.' },
        { text: '$gl_{A/BC} = 6$, $gl_{\\text{error}} = 16$', explanation: 'Correcto: $gl_T = 31$; $gl_A = gl_B = gl_C = 3$; $gl_{A/BC} = 16 - (3+3+3) - 1 = 6$; $gl_{\\text{error}} = 31 - (3+3+3+6) = 16$.' },
        { text: '$gl_{A/BC} = 6$, $gl_{\\text{error}} = 22$', explanation: 'Incorrecto: $22$ es el $gl_{\\text{error}}$ tras sumar $A/BC$ al error en el modelo aditivo, no en el modelo completo.' }
      ]
    },
    {
      id: 't8-q4',
      tag: 'Potencia y bloqueo',
      stem: '¿Cuándo NO compensa bloquear una variable extraña $B$ en un experimento?',
      correctIndex: 3,
      options: [
        { text: 'Cuando $B$ explica una gran proporción de varianza de la VD.', explanation: 'Incorrecto: ese es precisamente el caso en que más compensa bloquear.' },
        { text: 'Cuando la interacción $A \\times B$ no es significativa.', explanation: 'Incorrecto: que $A \\times B$ no sea significativa es el primer supuesto a favor del bloqueo.' },
        { text: 'Cuando $MC_{\\text{error}}$ disminuye notablemente tras extraer $B$.', explanation: 'Incorrecto: reducir $MC_{\\text{error}}$ aumenta $F_A$ y la potencia.' },
        { text: 'Cuando $B$ es irrelevante (no se relaciona significativamente con la VD), porque consume $gl$ del error sin reducir sustancialmente $SC_{\\text{error}}$.', explanation: 'Correcto: perder grados de libertad del error sin extraer varianza relevante aumenta el valor crítico de $F$ y puede reducir la potencia.' }
      ]
    }
  ],

  glossary: [
    { term: 'Bloqueo (estratificación)', definition: 'Control de una variable extraña categórica agrupando a los sujetos en bloques homogéneos para extraer su varianza del error y ganar potencia.' },
    { term: 'Cuadrado latino ($a/b \\times c$)', definition: 'Diseño de doble bloqueo incompleto con $a=b=c$ donde cada condición de $A$ aparece una sola vez por fila ($B$) y por columna ($C$), ahorrando condiciones.' },
    { term: 'Efecto anidado $A/BC$', definition: 'Único término de interacción estimable en el cuadrado latino, ya que $A$ no está completamente cruzado con $B \\times C$.' },
    { term: 'Supuesto de aditividad en bloqueo', definition: 'Ausencia de interacción entre la VI y el/los factor(es) de bloqueo; si se cumple, su $SC$ y sus $gl$ se suman al error.' }
  ]
};
