window.DISENOS_APP = window.DISENOS_APP || {};
window.DISENOS_APP.TOPICS = window.DISENOS_APP.TOPICS || {};

window.DISENOS_APP.TOPICS.tema14 = {
  id: 'tema14',
  code: 'TEMA 14',
  subtitle: 'Diseños multivariados',
  title: 'Diseño con más de una VD. MANOVA',
  intro: 'Por qué usar MANOVA en lugar de varios ANOVA separados cuando se miden p variables dependientes sobre los mismos sujetos, estrategia de análisis en dos pasos, matrices de SC/SP, determinante y varianza generalizada, Lambda de Wilks (Λ), transformación a F, eta parcial, los cuatro estadísticos multivariados y sintaxis SPSS.',
  exercisesIntro: 'Resolución completa paso a paso del ejemplo de terapia para mejorar asertividad (Y₁) y autoconcepto (Y₂) desde las matrices de SC/SP hasta Lambda de Wilks, F y η̂²p.',

  sections: [
    {
      id: 'fundamentos-estrategia',
      title: 'Qué es el MANOVA y estrategia de análisis en dos pasos',
      blocks: [
        {
          type: 'callout',
          variant: 'definition',
          label: 'Concepto clave · Diseño multivariado y MANOVA',
          html: '<p>Un diseño multivariado mide <strong>más de una variable dependiente ($p > 1$)</strong> sobre los mismos sujetos. El <strong>MANOVA</strong> (<em>Multivariate Analysis of Variance</em>) contrasta todas las VD conjuntamente en una única prueba global, evitando inflar la tasa de Error de Tipo I ($\\alpha_{PE} = 1 - (1 - \\alpha_{PC})^C$; con 2 VD subiría a $0{,}0975$) y recogiendo la <strong>relación (covarianza)</strong> existente entre las VD.</p>'
        },
        {
          type: 'callout',
          variant: 'rule',
          label: 'Estrategia obligatoria en dos pasos',
          html: '<ol class="clean-list"><li><strong>Paso 1:</strong> ¿Es significativa la prueba global del <strong>MANOVA</strong>? Si <strong>SÍ</strong>, se examinan los ANOVA univariados (uno por VD). Si <strong>NO</strong>, el análisis <strong>termina aquí</strong> (no se interpretan los ANOVA univariados).</li><li><strong>Paso 2:</strong> ¿Es significativo el <strong>ANOVA univariado</strong> de esa VD? Si <strong>SÍ</strong> (y $a > 2$), se aplican hipótesis específicas / comparaciones múltiples (Tema 4).</li></ol>'
        },
        {
          type: 'formula',
          label: 'Ecuación estructural multivariada y matrices de SC/SP',
          math: '$$(Y_1, \\dots, Y_p) = (\\bar{Y}_1, \\dots, \\bar{Y}_p) + (A_1, \\dots, A_p) + (E_1, \\dots, E_p) \\qquad\\qquad \\mathbf{SC}_{\\text{total}} = \\mathbf{SC}_A + \\mathbf{SC}_{\\text{error}}$$',
          caption: 'En la diagonal de cada matriz cuadrada están las $SC$ de cada VD y fuera de la diagonal las sumas de productos cruzados ($SP$).'
        },
        {
          type: 'callout',
          variant: 'warning',
          label: 'Error típico de examen · Suma de matrices ≠ suma de determinantes',
          html: '<p><strong>CIERTO:</strong> $\\mathbf{SC}_{\\text{total}} = \\mathbf{SC}_A + \\mathbf{SC}_{\\text{error}}$ (suma de matrices elemento a elemento).<br/><strong>FALSO:</strong> $|\\mathbf{SC}_{\\text{total}}| = |\\mathbf{SC}_A| + |\\mathbf{SC}_{\\text{error}}|$. El determinante (varianza generalizada) de una suma de matrices <strong>NO</strong> es la suma de sus determinantes; por eso nunca se calcula ni interpreta $|\\mathbf{SC}_A|$ directamente.</p>'
        }
      ]
    },
    {
      id: 'wilks-estadisticos-spss',
      title: 'Lambda de Wilks (Λ), transformación a F y los 4 estadísticos multivariados',
      blocks: [
        {
          type: 'formula',
          label: 'Lambda de Wilks (Λ), η̂² multivariado y transformación a F',
          math: '$$\\Lambda = \\frac{|\\mathbf{SC}_{\\text{error}}|}{|\\mathbf{SC}_{\\text{total}}|} \\qquad \\hat{\\eta}^2 = 1 - \\Lambda \\qquad \\hat{F}_{v_1, v_2} = \\frac{1 - \\Lambda^{1/t}}{\\Lambda^{1/t}} \\cdot \\frac{v_2}{v_1} \\qquad \\hat{\\eta}_p^2 = \\frac{\\hat{F}}{\\hat{F} + v_2/v_1}$$',
          caption: 'A diferencia de $\\hat{\\eta}^2$, $\\Lambda$ mide la proporción de varianza <strong>NO explicada</strong>: cuanto más pequeña es $\\Lambda$, mayor es el efecto. $v_1 = p \\cdot gl_{\\text{entre}}$, $v_2 = gl_{\\text{entre}}(gl_{\\text{error}} - p + 1)$ y $t = 1$ si $v_1 = 2$, o $t = \\sqrt{(v_1^2 - 4)/(p^2 + gl_{\\text{entre}}^2 - 5)}$ si $v_1 \\neq 2$.'
        },
        {
          type: 'table',
          headers: ['Estadístico multivariado', 'Qué mide / característica principal', 'Cuándo conviene usarlo'],
          rows: [
            ['<strong>Lambda de Wilks ($\\Lambda$)</strong>', 'Proporción de varianza no explicada ($|\\mathbf{SC}_{\\text{error}}|/|\\mathbf{SC}_{\\text{total}}|$).', 'El más habitual; es el que se calcula a mano.'],
            ['<strong>Traza de Pillai</strong>', 'Suma de raíces características (varianza explicada / total por dimensión).', 'El <strong>más robusto</strong> ante incumplimiento de supuestos y grupos desiguales.'],
            ['<strong>Traza de Hotelling</strong>', 'Relaciona varianza explicada con varianza de error.', 'Alternativa a Wilks cuando se cumplen bien los supuestos.'],
            ['<strong>Raíz mayor de Roy</strong>', 'Usa únicamente la mayor raíz característica (límite superior en $F$).', 'Más potente/liberal si el efecto se concentra en una dimensión, pero el más sensible al incumplimiento de supuestos.']
          ],
          caption: 'Tabla 14.1. Comparativa de los cuatro estadísticos multivariados que ofrece SPSS.'
        },
        {
          type: 'code',
          label: 'Sintaxis SPSS · MANOVA con GLM',
          code: 'GLM Y1 Y2 BY A\n  /METHOD = SSTYPE(3)\n  /INTERCEPT = INCLUDE\n  /CRITERIA = ALPHA(.05)\n  /DESIGN = A .',
          caption: 'Al incluir dos VD (<code>Y1 Y2</code>) a la izquierda de <code>BY</code>, SPSS ejecuta automáticamente el MANOVA.'
        }
      ]
    }
  ],

  exercises: [
    {
      id: 't14-ej1',
      code: 'Ejercicio 14.1',
      category: 'Cálculo completo del MANOVA',
      title: 'Terapia de asertividad (Y₁) y autoconcepto (Y₂): determinantes, Wilks, F y η̂²p',
      statementHtml: '<p>Diseño con $p = 2$ VD ($Y_1$ asertividad, $Y_2$ autoconcepto), $a = 3$ condiciones de terapia ($n = 3$, $N = 9$, $gl_{\\text{entre}} = 2$, $gl_{\\text{error}} = 6$). Las matrices de $SC/SP$ obtenidas son:</p><p>$$\\mathbf{SC}_{\\text{total}} = \\begin{pmatrix} 60 & 31 \\\\ 31 & 94 \\end{pmatrix} \\qquad \\mathbf{SC}_A = \\begin{pmatrix} 24 & 18 \\\\ 18 & 54 \\end{pmatrix} \\qquad \\mathbf{SC}_{\\text{error}} = \\begin{pmatrix} 36 & 13 \\\\ 13 & 40 \\end{pmatrix}$$</p>',
      questions: [
        'Calcule los determinantes $|\\mathbf{SC}_{\\text{total}}|$ y $|\\mathbf{SC}_{\\text{error}}|$, Lambda de Wilks ($\\Lambda$) y $\\hat{\\eta}^2 = 1 - \\Lambda$.',
        'Transforme $\\Lambda$ a $\\hat{F}_{v_1, v_2}$, calcule $\\hat{\\eta}_p^2$ y decida frente a $F_{\\text{tablas}}(4, 10; 0{,}05) = 3{,}478$.'
      ],
      steps: [
        {
          title: 'Paso 1 · Determinantes (varianzas generalizadas)',
          html: '<p>$|\\mathbf{SC}_{\\text{total}}| = (60 \\cdot 94) - (31 \\cdot 31) = 5640 - 961 = \\mathbf{4679}$</p><p>$|\\mathbf{SC}_{\\text{error}}| = (36 \\cdot 40) - (13 \\cdot 13) = 1440 - 169 = \\mathbf{1271}$</p>'
        },
        {
          title: 'Paso 2 · Lambda de Wilks y η̂² multivariado',
          html: '<p>$$\\Lambda = \\frac{1271}{4679} = \\mathbf{0{,}271639} \\qquad\\qquad \\hat{\\eta}^2 = 1 - 0{,}271639 = \\mathbf{0{,}728361}$$</p>'
        },
        {
          title: 'Paso 3 · Grados de libertad (v₁, v₂), parámetro t, F y η̂²p',
          html: '<p>$v_1 = p \\cdot gl_{\\text{entre}} = 2 \\cdot 2 = \\mathbf{4}$; &nbsp; $v_2 = 2(6 - 2 + 1) = \\mathbf{10}$; &nbsp; $t = \\sqrt{\\dfrac{4^2 - 4}{2^2 + 2^2 - 5}} = \\sqrt{\\dfrac{12}{3}} = \\mathbf{2}$.</p><p>$$\\hat{F}_{4,10} = \\frac{1 - 0{,}271639^{1/2}}{0{,}271639^{1/2}} \\cdot \\frac{10}{4} = \\frac{1 - 0{,}52119}{0{,}52119} \\cdot 2{,}5 = \\mathbf{2{,}297}$$</p><p>$$\\hat{\\eta}_p^2 = \\frac{2{,}297}{2{,}297 + 10/4} = \\frac{2{,}297}{4{,}797} = \\mathbf{0{,}479}$$</p>'
        },
        {
          title: 'Solución final e interpretación (estrategia en 2 pasos)',
          isFinal: true,
          html: '<p>Como $2{,}297 < 3{,}478$ ($p > 0{,}05$), <strong>no se rechaza $H_0$</strong> en el MANOVA. Siguiendo la estrategia en dos pasos, <strong>el análisis termina aquí</strong> y no corresponde interpretar los ANOVA univariados ni los contrastes específicos.</p>'
        }
      ]
    }
  ],

  quiz: [
    {
      id: 't14-q1',
      tag: 'Estrategia en dos pasos',
      stem: 'Al ejecutar un MANOVA con dos VD en SPSS, ninguna prueba multivariada resulta significativa ($p > 0{,}05$), pero en la tabla de efectos inter-sujetos una de las VD muestra $p = 0{,}04$. ¿Qué debe hacerse?',
      correctIndex: 0,
      options: [
        { text: 'Detener el análisis tras el MANOVA no significativo y NO interpretar los ANOVA univariados.', explanation: 'Correcto: la estrategia en dos pasos impide «buscar» significación en VD sueltas si la prueba global multivariada no ha sido significativa.' },
        { text: 'Ignorar el MANOVA y reportar como significativo el ANOVA univariado con $p = 0{,}04$.', explanation: 'Incorrecto: eso infla la tasa de error de Tipo I del experimento y contradice la estrategia en dos pasos.' },
        { text: 'Aplicar inmediatamente la prueba de Tukey sobre esa VD.', explanation: 'Incorrecto: los contrastes específicos (paso 2) solo se aplican tras superar tanto el MANOVA como el ANOVA univariado.' },
        { text: 'Sumar las dos matrices de determinantes para aumentar la potencia.', explanation: 'Incorrecto: el determinante de una suma de matrices no equivale a la suma de determinantes.' }
      ]
    },
    {
      id: 't14-q2',
      tag: 'Lambda de Wilks',
      stem: '¿Cómo se interpreta el valor de Lambda de Wilks ($\\Lambda = |\\mathbf{SC}_{\\text{error}}| / |\\mathbf{SC}_{\\text{total}}|$)?',
      correctIndex: 2,
      options: [
        { text: 'Cuanto más cercano a $1$ es $\\Lambda$, mayor es el efecto del factor sobre las VD.', explanation: 'Incorrecto: eso ocurre con $\\hat{\\eta}^2$, pero $\\Lambda$ funciona justo al revés.' },
        { text: '$\\Lambda$ puede tomar valores mayores que $1$ cuando el efecto es grande.', explanation: 'Incorrecto: $\\Lambda$ es una proporción comprendida entre $0$ y $1$.' },
        { text: 'Mide la proporción de varianza NO explicada; cuanto más pequeño es $\\Lambda$, mayor es el efecto del factor ($\\hat{\\eta}^2 = 1 - \\Lambda$).', explanation: 'Correcto: $\\Lambda$ pequeño implica que el error ocupa poca proporción del total y, por tanto, el factor explica gran parte de la varianza conjunta.' },
        { text: 'Coincide exactamente con $|\\mathbf{SC}_A| / |\\mathbf{SC}_{\\text{total}}|$.', explanation: 'Incorrecto: recuerda que $|\\mathbf{SC}_{\\text{total}}| \\neq |\\mathbf{SC}_A| + |\\mathbf{SC}_{\\text{error}}|$, así que $|\\mathbf{SC}_A|$ no se usa directamente.' }
      ]
    },
    {
      id: 't14-q3',
      tag: 'Estadísticos multivariados',
      stem: 'De los cuatro estadísticos multivariados de SPSS, ¿cuál es el más robusto ante el incumplimiento de supuestos y tamaños de grupo desiguales, y cuál es el más liberal/sensible?',
      correctIndex: 1,
      options: [
        { text: 'Más robusto: Raíz mayor de Roy; más liberal: Traza de Pillai.', explanation: 'Incorrecto: es exactamente al revés.' },
        { text: 'Más robusto: Traza de Pillai; más liberal/sensible: Raíz mayor de Roy.', explanation: 'Correcto: Pillai es el más robusto ante violaciones de supuestos y grupos desiguales; Roy representa un límite superior en $F$ (límite inferior en $p$) y es el más sensible.' },
        { text: 'Más robusto: Lambda de Wilks; más liberal: Traza de Hotelling.', explanation: 'Incorrecto: Wilks es el más habitual para cálculo manual, pero Pillai es el más robusto y Roy el más liberal.' },
        { text: 'Los cuatro tienen exactamente la misma robustez y los mismos grados de libertad de hipótesis.', explanation: 'Incorrecto: Roy incluso tiene menos grados de libertad de hipótesis porque solo utiliza la dimensión de mayor efecto.' }
      ]
    },
    {
      id: 't14-q4',
      tag: 'Determinantes',
      stem: '¿Cuál de las siguientes afirmaciones sobre las matrices de sumas de cuadrados en el MANOVA es FALSA?',
      correctIndex: 3,
      options: [
        { text: 'Se cumple elemento a elemento que $\\mathbf{SC}_{\\text{total}} = \\mathbf{SC}_A + \\mathbf{SC}_{\\text{error}}$.', explanation: 'Incorrecto: esa igualdad matricial SÍ es cierta.' },
        { text: 'La diagonal principal de cada matriz contiene las $SC$ univariadas de cada VD.', explanation: 'Incorrecto: eso SÍ es cierto y coincide con los ANOVA univariados de SPSS.' },
        { text: 'Fuera de la diagonal principal se sitúan las sumas de productos cruzados ($SP$) entre pares de VD.', explanation: 'Incorrecto: eso SÍ es cierto.' },
        { text: 'Se cumple que $|\\mathbf{SC}_{\\text{total}}| = |\\mathbf{SC}_A| + |\\mathbf{SC}_{\\text{error}}|$.', explanation: 'Correcto (es la afirmación FALSA): el determinante de una suma de matrices NO es la suma de los determinantes.' }
      ]
    }
  ],

  glossary: [
    { term: 'MANOVA', definition: 'Análisis de varianza multivariado para diseños con $p > 1$ variables dependientes; controla $\\alpha_{PE}$ y tiene en cuenta la covarianza entre VD.' },
    { term: 'Matriz de SC/SP y Varianza generalizada', definition: 'Matriz cuadrada con las $SC$ en la diagonal y las $SP$ fuera de ella. Su determinante ($|\\mathbf{SC}|$) mide la varianza generalizada descontando la varianza compartida.' },
    { term: 'Lambda de Wilks ($\\Lambda$)', definition: 'Proporción de varianza conjunta NO explicada por el factor: $\\Lambda = |\\mathbf{SC}_{\\text{error}}| / |\\mathbf{SC}_{\\text{total}}|$. Cuanto menor es, mayor es el efecto.' },
    { term: 'Traza de Pillai / Hotelling / Raíz mayor de Roy', definition: 'Otros tres estadísticos multivariados de SPSS: Pillai es el más robusto; Roy el más liberal y sensible.' }
  ]
};
