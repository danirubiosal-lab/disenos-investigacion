window.DISENOS_APP = window.DISENOS_APP || {};
window.DISENOS_APP.TOPICS = window.DISENOS_APP.TOPICS || {};

window.DISENOS_APP.TOPICS.tema19 = {
  id: 'tema19',
  code: 'TEMA 19',
  subtitle: 'Medidas repetidas (II) y diseño mixto',
  title: 'Diseños de medidas repetidas (II) y diseño mixto',
  intro: 'Generalización a dos factores de medidas repetidas (cada sujeto pasa por todas las combinaciones a×b), con su solución univariada (tres términos de error específicos: A×S, B×S y A×B×S) y su solución multivariada (puntuaciones d y matrices SCPC). Además, el diseño mixto (un factor entre sujetos A y un factor intrasujeto B) con sus dos términos de error distintos (S/A y B×S/A).',
  exercisesIntro: 'Los dos diseños completos del Tema 19 resueltos paso a paso: el diseño 2×3 de dos factores de medidas repetidas (univariado vs. multivariado) y el diseño mixto 2×2 (A entre sujetos × B intrasujeto).',

  sections: [
    {
      id: 'dos-factores-mr',
      title: 'Diseño con dos factores de medidas repetidas (univariado vs. multivariado)',
      blocks: [
        {
          type: 'paragraph',
          html: 'Cada sujeto pasa por <strong>todas las $a \\times b$ combinaciones</strong> de los dos factores intrasujeto ($A$ y $B$). En el ejemplo del profesor (terapia conductual $a=2$ $\\times$ dosis de haloperidol $b=3$, $n=3$ sujetos), cada niño aporta $6$ puntuaciones ($N = 18$).'
        },
        {
          type: 'formula',
          label: 'Ecuación estructural univariada (dos factores intrasujeto)',
          math: '$$Y = \\bar{Y} + A + B + S + AB + AS + BS + ABS + \\cancel{E}$$',
          caption: 'Con una sola puntuación por sujeto y celda no puede aislarse $E$. Cada efecto intrasujeto se contrasta contra <strong>su propia interacción con los sujetos</strong> (no contra un único error común):'
        },
        {
          type: 'callout',
          variant: 'rule',
          label: 'Regla de denominadores en dos factores de medidas repetidas (solución univariada)',
          html: '<p>$$F_A = \\frac{MC_A}{MC_{A \\times S}} \\qquad\\qquad F_B = \\frac{MC_B}{MC_{B \\times S}} \\qquad\\qquad F_{AB} = \\frac{MC_{AB}}{MC_{A \\times B \\times S}}$$</p>'
        },
        {
          type: 'callout',
          variant: 'warning',
          label: 'Compromiso univariado vs. multivariado con muestras pequeñas',
          html: '<p>En la solución multivariada se transforman las $a \\cdot b$ puntuaciones en $a \\cdot b - 1$ puntuaciones $d$ mediante contrastes ortogonales ($Y \\times C\' = d$) y se calcula $\\hat{F}_{v_1, v_2} = \\frac{|\\mathbf{SC}_{\\text{total}}| - |\\mathbf{SC}_{\\text{error}}|}{|\\mathbf{SC}_{\\text{error}}|} \\cdot \\frac{v_2}{v_1}$. Con $1$ gl ($A$), ambas soluciones dan exactamente igual ($F = 25{,}000$). Pero con $> 1$ gl y muestra muy pequeña ($n=3$), en el MANOVA $v_2 = n - b + 1 = 1$, lo que dispara $F_{\\text{tablas}}(2,1;0{,}05) = 199{,}50$: así, $B$ es significativo en el ANOVA univariado ($F=7{,}50 > 6{,}944$) pero NO en el MANOVA ($F=43{,}75 < 199{,}50$).</p>'
        }
      ]
    },
    {
      id: 'diseno-mixto',
      title: 'Diseño mixto (A entre sujetos × B intrasujeto)',
      blocks: [
        {
          type: 'callout',
          variant: 'definition',
          label: 'Concepto clave · Diseño mixto (medidas parcialmente repetidas)',
          html: '<p>Combina un <strong>factor entre sujetos ($A$)</strong> —cada sujeto pertenece a un único nivel de $A$— con un <strong>factor intrasujeto ($B$)</strong> —cada sujeto se mide en todos los niveles de $B$—. Los sujetos quedan <strong>anidados en $A$ ($S/A$)</strong> y cruzados con $B$.</p>'
        },
        {
          type: 'formula',
          label: 'Ecuación estructural y grados de libertad del diseño mixto',
          math: '$$Y = \\bar{Y} + A + B + S/A + AB + BS/A + \\cancel{E}$$',
          caption: '$gl_A = a - 1$, $gl_B = b - 1$, $gl_{S/A} = (\\text{sujetos totales}) - a$, $gl_{AB} = gl_A \\cdot gl_B$, $gl_{B\\times S/A} = gl_B \\cdot gl_{S/A}$.'
        },
        {
          type: 'callout',
          variant: 'warning',
          label: 'Error típico de examen · Dos términos de error distintos en el diseño mixto',
          html: '<ul class="clean-list"><li><strong>Efecto entre sujetos ($A$):</strong> se contrasta siempre contra los sujetos anidados dentro de cada grupo: $$F_A = \\frac{MC_A}{MC_{S/A}}$$</li><li><strong>Efectos que implican al factor intrasujeto ($B$ y $A \\times B$):</strong> se contrastan siempre contra la interacción $B \\times S/A$: $$F_B = \\frac{MC_B}{MC_{B \\times S/A}} \\qquad\\qquad F_{AB} = \\frac{MC_{AB}}{MC_{B \\times S/A}}$$</li></ul><p>Cruzar los denominadores ($A$ contra $B\\times S/A$, o $B$ contra $S/A$) es el error más frecuente de examen en diseños mixtos.</p>'
        }
      ]
    }
  ],

  exercises: [
    {
      id: 't19-ej1',
      code: 'Ejercicio 19.1',
      category: 'Dos factores de medidas repetidas (2×3)',
      title: 'Terapia conductual (A) × Haloperidol (B) ambos intrasujeto (n = 3, N = 18)',
      statementHtml: '<p>3 sujetos pasan por las 6 combinaciones de $A$ ($a=2$) $\\times$ $B$ ($b=3$). Se obtienen: $SC_S=576$, $SC_A=450$, $SC_{A\\times S}=36$, $SC_B=300$, $SC_{B\\times S}=80$, $SC_{AB}=84$, $SC_{A\\times B\\times S}=48$ ($SC_{\\text{total}}=1574$).</p>',
      questions: [
        'Calcule los grados de libertad y medias cuadráticas de cada fuente.',
        'Calcule $F_A$, $F_B$ y $F_{AB}$ con sus denominadores respectivos y decida frente a $F_{\\text{tab}}(1,2;0{,}05)=18{,}513$ y $F_{\\text{tab}}(2,4;0{,}05)=6{,}944$.'
      ],
      steps: [
        {
          title: 'Paso 1 · Grados de libertad y medias cuadráticas',
          html: '<ul class="clean-list"><li>$gl_A=1\\ (MC_A=450)$; $gl_{A\\times S}=1\\cdot 2=2\\ (MC_{A\\times S}=18)$</li><li>$gl_B=2\\ (MC_B=150)$; $gl_{B\\times S}=2\\cdot 2=4\\ (MC_{B\\times S}=20)$</li><li>$gl_{AB}=1\\cdot 2=2\\ (MC_{AB}=42)$; $gl_{A\\times B\\times S}=1\\cdot 2\\cdot 2=4\\ (MC_{ABS}=12)$</li></ul>'
        },
        {
          title: 'Paso 2 · Razones F (cada efecto contra su interacción con S)',
          html: '<ul class="clean-list"><li>$F_A = 450 / 18 = \\mathbf{25{,}000} > 18{,}513 \\Rightarrow$ significativa ($\\hat{\\eta}^2 = 0{,}286$)</li><li>$F_B = 150 / 20 = \\mathbf{7{,}500} > 6{,}944 \\Rightarrow$ significativa ($\\hat{\\eta}^2 = 0{,}191$)</li><li>$F_{AB} = 42 / 12 = \\mathbf{3{,}500} < 6{,}944 \\Rightarrow$ no significativa ($\\hat{\\eta}^2 = 0{,}053$)</li></ul>'
        },
        {
          title: 'Solución final comprobada',
          isFinal: true,
          html: '<p>Tanto la terapia conductual ($A$) como la dosis de haloperidol ($B$) reducen significativamente los episodios agresivos, sin interacción fiable entre ambos factores ($F_{AB}=3{,}500$, $p > 0{,}05$).</p>'
        }
      ]
    },
    {
      id: 't19-ej2',
      code: 'Ejercicio 19.2',
      category: 'Diseño mixto (A entre × B intra)',
      title: 'Diseño mixto 2×2: Terapia entre sujetos (A) × Dosis intrasujeto (B) con 8 sujetos',
      statementHtml: '<p>8 sujetos: $s_1$–$s_4$ en control ($a_1$) y $s_5$–$s_8$ en terapia ($a_2$); cada sujeto recibe 1 dosis ($b_1$) y 2 dosis ($b_2$) ($N = 16$). Sumas de cuadrados: $SC_A=144$, $SC_{S/A}=48$, $SC_B=256$, $SC_{AB}=16$, $SC_{B\\times S/A}=40$ ($SC_{\\text{total}}=504$).</p>',
      questions: [
        'Calcule los grados de libertad y medias cuadráticas de las 5 fuentes.',
        'Calcule $F_A$, $F_B$ y $F_{AB}$ usando los dos términos de error correctos y decida frente a $F_{\\text{tab}}(1,6;0{,}05)=5{,}987$.'
      ],
      steps: [
        {
          title: 'Paso 1 · Grados de libertad y medias cuadráticas',
          html: '<ul class="clean-list"><li><strong>Bloque entre sujetos:</strong> $gl_A = 1\\ (MC_A=144)$; $gl_{S/A} = 8 - 2 = 6\\ (MC_{S/A} = 48/6 = \\mathbf{8{,}000})$.</li><li><strong>Bloque intrasujeto:</strong> $gl_B = 1\\ (MC_B=256)$; $gl_{AB} = 1\\ (MC_{AB}=16)$; $gl_{B\\times S/A} = 1 \\cdot 6 = 6\\ (MC_{B\\times S/A} = 40/6 = \\mathbf{6{,}667})$.</li></ul>'
        },
        {
          title: 'Paso 2 · Razones F con los dos términos de error',
          html: '<ul class="clean-list"><li>$F_A = MC_A / MC_{S/A} = 144 / 8{,}000 = \\mathbf{18{,}000} > 5{,}987$ (sig., $\\hat{\\eta}^2 = 0{,}286$)</li><li>$F_B = MC_B / MC_{B\\times S/A} = 256 / 6{,}667 = \\mathbf{38{,}400} > 5{,}987$ (sig., $\\hat{\\eta}^2 = 0{,}508$)</li><li>$F_{AB} = MC_{AB} / MC_{B\\times S/A} = 16 / 6{,}667 = \\mathbf{2{,}400} < 5{,}987$ (no sig., $\\hat{\\eta}^2 = 0{,}032$)</li></ul>'
        },
        {
          title: 'Solución final comprobada',
          isFinal: true,
          html: '<p>Son significativos los efectos principales de terapia ($A$, entre sujetos) y dosis ($B$, intrasujeto), pero no su interacción ($A \\times B$).</p>'
        }
      ]
    }
  ],

  quiz: [
    {
      id: 't19-q1',
      tag: 'Diseño mixto',
      stem: 'En un diseño mixto con $A$ entre sujetos y $B$ intrasujeto, ¿qué término de error se utiliza para contrastar $A$ y cuál para contrastar la interacción $A \\times B$?',
      correctIndex: 0,
      options: [
        { text: '$A$ se contrasta contra $S/A$; y $A \\times B$ (igual que $B$) se contrasta contra $B \\times S/A$.', explanation: 'Correcto: los efectos puramente entre sujetos usan $MC_{S/A}$ y cualquier efecto que implique al factor repetido $B$ (tanto $B$ como $A \\times B$) usa $MC_{B \\times S/A}$.' },
        { text: '$A$ y $A \\times B$ se contrastan contra $S/A$, y solo $B$ contra $B \\times S/A$.', explanation: 'Incorrecto: $A \\times B$ implica al factor intrasujeto $B$, por lo que su denominador es $B \\times S/A$, no $S/A$.' },
        { text: 'Todos los efectos ($A, B, A \\times B$) se contrastan contra $B \\times S/A$.', explanation: 'Incorrecto: usar el mismo término de error para todos los efectos es el error típico de examen en diseños mixtos.' },
        { text: '$A$ se contrasta contra $B \\times S/A$ y $B$ contra $S/A$.', explanation: 'Incorrecto: los denominadores están invertidos.' }
      ]
    },
    {
      id: 't19-q2',
      tag: 'Dos factores MR',
      stem: 'En un diseño con dos factores de medidas repetidas ($A$ y $B$ ambos intrasujeto), ¿cuál es el denominador de $F_B$ en la solución univariada?',
      correctIndex: 2,
      options: [
        { text: '$MC_{A \\times B \\times S}$', explanation: 'Incorrecto: $MC_{A\\times B\\times S}$ es el denominador de la interacción $A \\times B$, no de $B$.' },
        { text: '$MC_{A \\times S}$', explanation: 'Incorrecto: $MC_{A\\times S}$ es el denominador de $A$, no de $B$.' },
        { text: '$MC_{B \\times S}$', explanation: 'Correcto: en la solución univariada con varios factores repetidos, cada efecto se contrasta contra su propia interacción con los sujetos ($F_B = MC_B / MC_{B\\times S}$).' },
        { text: '$MC_S$', explanation: 'Incorrecto: $S$ es el efecto principal de los sujetos (bloque), no el término de error de $B$.' }
      ]
    },
    {
      id: 't19-q3',
      tag: 'Grados de libertad mixto',
      stem: 'Un diseño mixto tiene $a = 3$ grupos independientes (con 5 sujetos distintos en cada grupo, 15 sujetos en total) y todos son medidos en $b = 4$ momentos temporales ($N = 60$). ¿Cuánto valen $gl_{S/A}$ y $gl_{B \\times S/A}$?',
      correctIndex: 1,
      options: [
        { text: '$gl_{S/A} = 14$, $gl_{B \\times S/A} = 42$', explanation: 'Incorrecto: $15 - 1 = 14$ ignora que los sujetos están anidados dentro de los $a = 3$ grupos.' },
        { text: '$gl_{S/A} = 12$, $gl_{B \\times S/A} = 36$', explanation: 'Correcto: $gl_{S/A} = 15 - 3 = 12$; $gl_B = 4 - 1 = 3$; $gl_{B\\times S/A} = 3 \\cdot 12 = 36$.' },
        { text: '$gl_{S/A} = 12$, $gl_{B \\times S/A} = 48$', explanation: 'Incorrecto: has multiplicado $12$ por $b = 4$ en lugar de por $gl_B = b - 1 = 3$.' },
        { text: '$gl_{S/A} = 15$, $gl_{B \\times S/A} = 45$', explanation: 'Incorrecto: para el factor anidado $S/A$ siempre se resta $a$ al número total de sujetos ($15 - 3 = 12$).' }
      ]
    },
    {
      id: 't19-q4',
      tag: 'Univariado vs. Multivariado',
      stem: '¿Por qué en el ejemplo $2 \\times 3$ de medidas repetidas con $n = 3$ sujetos el factor $B$ ($2$ gl) resultó significativo en el ANOVA univariado ($F = 7{,}50$) pero NO en el MANOVA ($F = 43{,}75$)?',
      correctIndex: 3,
      options: [
        { text: 'Porque el MANOVA calculó mal las sumas de cuadrados.', explanation: 'Incorrecto: el MANOVA es exacto, no hay ningún error de cálculo.' },
        { text: 'Porque el MANOVA siempre es más potente que el ANOVA univariado.', explanation: 'Incorrecto: cuando se cumple la esfericidad y $n$ es pequeño, el ANOVA univariado es más potente.' },
        { text: 'Porque el factor $B$ tiene solo 1 grado de libertad.', explanation: 'Incorrecto: $B$ tiene $3 - 1 = 2$ gl (cuando un efecto tiene 1 gl, como $A$, ambas soluciones coinciden exactamente).' },
        { text: 'Porque con $n = 3$ y $b = 3$, el denominador multivariado $v_2 = n - b + 1 = 1$ es muy pequeño y exige una $F_{\\text{tablas}}$ enorme ($199{,}50$ frente a $6{,}944$).', explanation: 'Correcto: el MANOVA evita asumir esfericidad, pero con muestras muy pequeñas pierde grados de libertad de error ($v_2$) y se vuelve muy conservador.' }
      ]
    }
  ],

  glossary: [
    { term: 'Dos factores de medidas repetidas', definition: 'Diseño donde cada sujeto pasa por todas las $a \\times b$ combinaciones. En la solución univariada hay tres términos de error: $A\\times S$, $B\\times S$ y $A\\times B\\times S$.' },
    { term: 'Puntuaciones $d$ ($Y \\times C\' = d$)', definition: 'Variables derivadas obtenidas aplicando contrastes ortogonales a las puntuaciones directas de cada sujeto para ejecutar el MANOVA de medidas repetidas.' },
    { term: 'Diseño mixto ($A$ entre $\\times$ $B$ intra)', definition: 'Combina un factor entre sujetos ($A$) con uno intrasujeto ($B$). Los sujetos quedan anidados en $A$ ($S/A$). Usa $MC_{S/A}$ para $A$ y $MC_{B\\times S/A}$ para $B$ y $A \\times B$.' }
  ]
};
