window.DISENOS_APP = window.DISENOS_APP || {};
window.DISENOS_APP.TOPICS = window.DISENOS_APP.TOPICS || {};

window.DISENOS_APP.TOPICS.tema17 = {
  id: 'tema17',
  code: 'TEMA 17',
  subtitle: 'Medidas repetidas (I)',
  title: 'Diseño con medidas repetidas (I). Dos soluciones analíticas',
  intro: 'Ventaja de potencia de medir a los mismos sujetos, sus dos problemas clave (efectos de orden/arrastre y correlación entre medidas repetidas), solución univariada (ANOVA mixto con término de error A×S), solución multivariada (MANOVA en puntuaciones diferencia), supuesto de esfericidad (Mauchly), correcciones de grados de libertad (ε mínimo, Box/Greenhouse-Geisser y Huynh-Feldt) y sintaxis SPSS.',
  exercisesIntro: 'El ejemplo ilustrativo completo de Haloperidol y episodios agresivos (5 sujetos × 3 dosis) resuelto por ambas vías: ANOVA univariado, MANOVA multivariado y correcciones de esfericidad.',

  sections: [
    {
      id: 'problemas-soluciones-mr',
      title: 'Ventajas y los dos problemas de las medidas repetidas',
      blocks: [
        {
          type: 'paragraph',
          html: 'En los diseños de <strong>medidas repetidas</strong> el mismo sujeto pasa por todas las condiciones del factor. Son los diseños <strong>más potentes</strong> porque las diferencias individuales entre sujetos ($S$) se separan del error (misma lógica que el bloqueo del Tema 8). Sin embargo, generan <strong>dos problemas graves</strong>:'
        },
        {
          type: 'table',
          headers: ['Problema', 'En qué consiste', 'Soluciones'],
          rows: [
            ['<strong>1. Efectos de orden o arrastre (<em>carryover</em>)</strong>', 'Haber pasado por una condición previa influye en la siguiente (fatiga, aprendizaje, habituación) y se confunde con la VI.', 'Asignación aleatoria del orden (contrabalanceo), cuadrado latino (Tema 8) o demorar el tiempo entre aplicaciones.'],
            ['<strong>2. Correlación entre medidas repetidas</strong>', 'Las medidas del mismo sujeto están correlacionadas, lo que puede inflar fácilmente el Error de Tipo I si falla la esfericidad.', 'Corregir los $gl$ de la $F$ univariada mediante $\\varepsilon$, o aplicar la solución multivariada (<strong>MANOVA</strong>).']
          ],
          caption: 'Tabla 17.1. Los dos problemas fundamentales de medir varias veces al mismo sujeto y sus soluciones.'
        }
      ]
    },
    {
      id: 'univariado-vs-multivariado',
      title: 'Solución univariada (ANOVA mixto) vs. Solución multivariada (MANOVA)',
      blocks: [
        {
          type: 'formula',
          label: 'Ecuación estructural univariada (sujeto S cruzado con factor A)',
          math: '$$Y = \\bar{Y} + A + S + AS + E$$',
          caption: 'Con una sola observación por sujeto y celda, $E$ queda confundido con $AS$, de modo que la interacción <strong>$A \\times S$</strong> actúa como término de error ($gl_A = a - 1$, $gl_S = n - 1$, $gl_{AS} = (a-1)(n-1)$).'
        },
        {
          type: 'paragraph',
          html: 'En la <strong>solución multivariada (MANOVA)</strong>, las puntuaciones originales ($Y_a$) se transforman en $a - 1$ puntuaciones de diferencia mediante contrastes ($Y_a \\times C\' = d$) y se analizan conjuntamente sin necesidad de asumir esfericidad. Si los contrastes son <strong>ortogonales y normalizados</strong> ($c_k^* = c_k / \\sqrt{\\sum c_i^2}$), la suma de la diagonal de la matriz Hipótesis recupera $SC_A$ y la de la matriz Error recupera $SC_{A\\times S}$.'
        },
        {
          type: 'formula',
          label: 'Estadístico F multivariado y convergencia en MANOVA',
          math: '$$\\hat{F}_{v_1, v_2} = \\frac{|\\mathbf{SC}_{\\text{total}}| - |\\mathbf{SC}_{\\text{error}}|}{|\\mathbf{SC}_{\\text{error}}|} \\cdot \\frac{v_2}{v_1} \\qquad v_1 = a - 1, \\quad v_2 = n - a + 1$$',
          caption: '<strong>Regla de convergencia:</strong> cualquier base de $a - 1$ contrastes válidos (cuyos coeficientes sumen $0$) da exactamente la misma $\\hat{F}$ multivariada, sin necesidad de que sean ortogonales ni normalizados. Si algún vector no suma $0$, no es un contraste y el resultado es incorrecto.'
        }
      ]
    },
    {
      id: 'esfericidad-epsilon-spss',
      title: 'Esfericidad, prueba de Mauchly, correcciones épsilon y SPSS',
      blocks: [
        {
          type: 'callout',
          variant: 'definition',
          label: 'Concepto clave · Supuesto de esfericidad',
          html: '<p>Es el supuesto exigido para que la $F$ del ANOVA mixto univariado sea exacta: la matriz de varianzas-covarianzas de las puntuaciones transformadas con una base ortonormal debe ser proporcional a la matriz identidad ($\\mathbf{C}^* \\mathbf{\\Sigma} \\mathbf{C}^{*\'} = \\tau \\mathbf{I}$: varianzas iguales en la diagonal y covarianzas nulas fuera de ella).</p>'
        },
        {
          type: 'formula',
          label: 'Ajuste de grados de libertad y las tres estimaciones de épsilon (ε)',
          math: '$$gl_A^* = \\varepsilon\\, gl_A, \\quad gl_{\\text{error}}^* = \\varepsilon\\, gl_{\\text{error}} \\qquad \\varepsilon_{\\min} = \\frac{1}{a - 1} \\qquad \\hat{\\varepsilon}_{\\text{Box}} = \\frac{(\\text{Traza}\\,\\mathbf{SC}_{\\text{error}}^*)^2}{(a-1)\\sum\\sum (SC_{\\text{error}\\,ij}^*)^2}$$',
          caption: 'Y el épsilon de Huynh-Feldt: $\\tilde{\\varepsilon} = \\dfrac{n(a-1)\\hat{\\varepsilon} - 2}{(a-1)(n - 1 - (a-1)\\hat{\\varepsilon})}$ (si $\\tilde{\\varepsilon} > 1$, se usa $1$).'
        },
        {
          type: 'callout',
          variant: 'rule',
          label: 'Criterio práctico · Mauchly, épsilon y MANOVA vs. ANOVA',
          html: '<ul class="clean-list"><li><strong>No depender solo de Mauchly/Bartlett:</strong> son muy sensibles a la falta de normalidad multivariada; es preferible estimar directamente $\\varepsilon$ (desviación moderada $\\varepsilon \\approx 0{,}85$; considerable $\\varepsilon \\le 0{,}75$).</li><li><strong>Épsilon mínimo:</strong> es la corrección más conservadora; si incluso con ella se rechaza $H_0$, no hace falta calcular ninguna otra.</li><li><strong>Criterio práctico final:</strong> en general suele ser más recomendable la solución <strong>multivariada (MANOVA)</strong> porque no depende de estimar la esfericidad (siempre que $n$ sea suficientemente grande frente a $a$).</li></ul>'
        },
        {
          type: 'code',
          label: 'Sintaxis SPSS · Medidas repetidas (GLM y MANOVA clásico)',
          code: '* Formato ancho con GLM (obtiene Mauchly, GG, HF, límite inferior y MANOVA):\nGLM a1 a2 a3\n  /WSFACTOR = Haloperidol 3 special (1 1 1, 1 -.5 -.5, 0 1 -1)\n  /MEASURE = Episodios /METHOD = SSTYPE(3) /WSDESIGN = Haloperidol.\n\n* Comando clásico MANOVA (solución completa en una salida):\nMANOVA a1 a2 a3 /WSFACTORS a(3) /MEASURE = Episodios\n  /CONTRAST (a) = special(1 1 1, 1 -.5 -.5, 0 1 -1)\n  /PRINT TRANSFORM CELLINFO(MEANS) ERROR(SSCP) SIGNIF(UNIV MULTIV AVERF HYPOTH HF GG).',
          caption: 'En formato largo (<code>UNIANOVA Y BY A S /DESIGN = A S</code>), incluir <code>A*S</code> dejaría 0 gl de error.'
        }
      ]
    }
  ],

  exercises: [
    {
      id: 't17-ej1',
      code: 'Ejercicio 17.1',
      category: 'Univariado vs. Multivariado',
      title: 'Haloperidol y episodios agresivos (n = 5, a = 3): ANOVA mixto, MANOVA y correcciones ε',
      statementHtml: '<p>5 niños pasan por 3 dosis en orden aleatorio: $a_1$ Placebo ($\\bar{Y}=21$), $a_2$ 1 dosis ($\\bar{Y}=15$), $a_3$ 2 dosis ($\\bar{Y}=9$). ANOVA mixto: $SC_S = 282\\ (gl=4)$, $SC_A = 360\\ (gl=2)$, $SC_{A\\times S} = 40\\ (gl=8)$. Matriz de error normalizada (base ortonormal): $\\mathbf{SC}_{\\text{total}}^* = \\begin{pmatrix} 291 & 147{,}2 \\\\ 147{,}2 & 109 \\end{pmatrix}$ ($|\\mathbf{SC}_{\\text{total}}^*|=10044$) y $\\mathbf{SC}_{\\text{error}}^* = \\begin{pmatrix} 21 & -8{,}7 \\\\ -8{,}7 & 19 \\end{pmatrix}$ ($|\\mathbf{SC}_{\\text{error}}^*|=324$).</p>',
      questions: [
        'Calcule $F_A$ en el ANOVA mixto univariado ($F_{\\text{tab}}(2,8;0{,}05)=4{,}459$).',
        'Calcule $\\hat{F}$ en el MANOVA ($F_{\\text{tab}}(2,3;0{,}05)=9{,}552$).',
        'Calcule $\\varepsilon_{\\min}$, $\\hat{\\varepsilon}_{\\text{Box}}$ y los $gl$ corregidos.'
      ],
      steps: [
        {
          title: 'Paso 1 · Solución univariada (ANOVA mixto)',
          html: '<p>$MC_A = 360/2 = 180$; $MC_{A\\times S} = 40/8 = 5$; $F_{2,8} = 180/5 = \\mathbf{36{,}000} > 4{,}459$ ($p < 0{,}05$, $\\hat{\\eta}^2 = 360/682 = 0{,}528$). Además $F_S = 70{,}5/5 = 14{,}100$ confirma diferencias reales entre sujetos.</p>'
        },
        {
          title: 'Paso 2 · Solución multivariada (MANOVA)',
          html: '<p>$v_1 = a - 1 = 2$; $v_2 = n - a + 1 = 5 - 3 + 1 = 3$.</p><p>$$\\hat{F}_{2,3} = \\frac{10044 - 324}{324} \\cdot \\frac{3}{2} = 30 \\cdot 1{,}5 = \\mathbf{45{,}000} > 9{,}552 \\Rightarrow \\text{se rechaza } H_0$$</p>'
        },
        {
          title: 'Paso 3 · Correcciones de esfericidad (ε mínimo y Box/GG)',
          html: '<ul class="clean-list"><li><strong>$\\varepsilon_{\\min}$:</strong> $1/(3-1) = \\mathbf{0{,}500} \\Rightarrow gl^* = (1,\\ 4) \\Rightarrow F_{\\text{tab}} = 7{,}709$ (como $36 > 7{,}709$, incluso con la corrección máxima se rechaza $H_0$).</li><li><strong>$\\hat{\\varepsilon}_{\\text{Box}}$:</strong> $\\dfrac{(21+19)^2}{2(21^2+19^2+(-8{,}66)^2+(-8{,}66)^2)} = \\dfrac{1600}{1904} = \\mathbf{0{,}840} \\Rightarrow gl^* = (1{,}681;\\ 6{,}723) \\Rightarrow F_{\\text{tab}} = 5{,}027$.</li></ul>'
        },
        {
          title: 'Solución final comprobada',
          isFinal: true,
          html: '<p>Ambas soluciones (univariada $F=36$, incluso corregida por $\\varepsilon_{\\min}$, y multivariada $\\hat{F}=45$) confirman el efecto significativo del Haloperidol reduciendo los episodios agresivos.</p>'
        }
      ]
    }
  ],

  quiz: [
    {
      id: 't17-q1',
      tag: 'ANOVA vs. MANOVA en contrastes',
      stem: 'Al contrastar las dos hipótesis específicas del ejemplo de Haloperidol, la $SC$ de cada hipótesis es idéntica (270 y 90) en ANOVA y en MANOVA, pero las razones $F$ difieren (54 y 18 vs. 51,43 y 18,95). ¿Por qué?',
      correctIndex: 1,
      options: [
        { text: 'Porque el MANOVA utiliza contrastes que no suman cero.', explanation: 'Incorrecto: todo contraste válido en MANOVA debe sumar cero.' },
        { text: 'Porque el ANOVA univariado agrupa el error de todas las hipótesis en un único término común ($A\\times S$, 8 gl), mientras el MANOVA usa el error propio de cada contraste por separado (4 gl cada uno).', explanation: 'Correcto: al no agrupar el error, el MANOVA no necesita asumir que las varianzas de error son iguales entre contrastes (no necesita esfericidad).' },
        { text: 'Porque el MANOVA divide por $N$ en vez de por $gl$.', explanation: 'Incorrecto: el MANOVA también usa medias cuadráticas con sus respectivos grados de libertad ($n - 1 = 4$).' },
        { text: 'Por un error de redondeo de SPSS.', explanation: 'Incorrecto: es una diferencia estructural exacta entre error agrupado (esfericidad asumida) y error específico por contraste.' }
      ]
    },
    {
      id: 't17-q2',
      tag: 'Épsilon mínimo',
      stem: 'En un diseño de medidas repetidas con $a = 5$ condiciones repetidas, ¿cuánto vale la cota inferior o épsilon mínimo ($\\varepsilon_{\\min}$)?',
      correctIndex: 0,
      options: [
        { text: '$\\varepsilon_{\\min} = 0{,}250$', explanation: 'Correcto: $\\varepsilon_{\\min} = 1 / (a - 1) = 1 / (5 - 1) = 1/4 = 0{,}250$.' },
        { text: '$\\varepsilon_{\\min} = 0{,}200$', explanation: 'Incorrecto: el denominador es $a - 1 = 4$, no $a = 5$.' },
        { text: '$\\varepsilon_{\\min} = 0{,}500$', explanation: 'Incorrecto: $0{,}500$ corresponde a $a = 3$ condiciones ($1/2$), no a $a = 5$.' },
        { text: 'Depende del tamaño de la muestra $n$ y de la matriz de covarianzas.', explanation: 'Incorrecto: $\\varepsilon_{\\min}$ depende únicamente de $a$ y es completamente insensible a los datos reales.' }
      ]
    },
    {
      id: 't17-q3',
      tag: 'Convergencia MANOVA',
      stem: 'En la solución multivariada (MANOVA) de medidas repetidas con $a = 3$ condiciones, ¿qué requisito deben cumplir los $a - 1 = 2$ vectores de coeficientes para obtener exactamente la misma $\\hat{F}$ global?',
      correctIndex: 2,
      options: [
        { text: 'Deben ser obligatoriamente ortonormales (ortogonales y normalizados a la unidad).', explanation: 'Incorrecto: la ortonormalidad hace falta para que las diagonales sumen $SC_A$ y $SC_{A\\times S}$, pero la $\\hat{F}$ global del MANOVA converge con cualquier base de contrastes válidos.' },
        { text: 'Deben ser únicamente contrastes simples entre pares.', explanation: 'Incorrecto: también sirven contrastes complejos.' },
        { text: 'Basta con que sean $a - 1$ contrastes linealmente independientes válidos (es decir, que los coeficientes de cada vector sumen $0$).', explanation: 'Correcto: como demuestra la tabla de bases $C_A, C_B, C_C$ vs. $C_D$ de los apuntes, mientras cada vector sume $0$ se obtiene $\\hat{F} = 45{,}0$; solo falla $C_D$ porque $(2, -4, 8)$ no suma $0$.' },
        { text: 'Sus coeficientes deben sumar $1$.', explanation: 'Incorrecto: en un contraste los coeficientes siempre deben sumar $0$, nunca $1$.' }
      ]
    },
    {
      id: 't17-q4',
      tag: 'Efectos de orden',
      stem: '¿Cuál de las siguientes NO es una estrategia para controlar los efectos de orden o arrastre (<em>carryover</em>) en medidas repetidas?',
      correctIndex: 3,
      options: [
        { text: 'Asignación aleatoria del orden de condiciones a cada sujeto (contrabalanceo).', explanation: 'Incorrecto: el contrabalanceo sí controla los efectos de orden.' },
        { text: 'Utilizar un diseño de cuadrado latino para controlar el orden.', explanation: 'Incorrecto: el cuadrado latino sí controla el efecto de orden.' },
        { text: 'Demorar el tiempo entre las aplicaciones sucesivas de las condiciones.', explanation: 'Incorrecto: espaciar temporalmente las aplicaciones sí reduce el arrastre.' },
        { text: 'Aplicar la corrección de épsilon de Box (Greenhouse-Geisser).', explanation: 'Correcto: las correcciones $\\varepsilon$ resuelven el problema de la correlación entre medidas repetidas (esfericidad), no los efectos de orden/arrastre.' }
      ]
    }
  ],

  glossary: [
    { term: 'Efectos de orden / arrastre (<em>carryover</em>)', definition: 'Influencia de haber pasado por condiciones previas sobre el rendimiento posterior (fatiga, aprendizaje, habituación). Se controla mediante contrabalanceo, cuadrado latino o demora temporal.' },
    { term: 'Esfericidad', definition: 'Supuesto del ANOVA mixto univariado: la matriz de varianzas-covarianzas de las puntuaciones transformadas con base ortonormal es proporcional a la matriz identidad ($\\mathbf{C}^*\\mathbf{\\Sigma}\\mathbf{C}^{*\'} = \\tau\\mathbf{I}$).' },
    { term: 'Épsilon ($\\varepsilon$): mínimo, Box (GG) y Huynh-Feldt', definition: 'Índice ($0$ a $1$) que multiplica los $gl$ del ANOVA univariado para compensar desviaciones de esfericidad. $\\varepsilon_{\\min} = 1/(a-1)$ es la cota más conservadora.' },
    { term: 'Prueba de Mauchly ($W$)', definition: 'Contraste formal de esfericidad ($W = 1$ si es perfecta); poco recomendada como criterio único por ser muy sensible a la no normalidad multivariada.' }
  ]
};
