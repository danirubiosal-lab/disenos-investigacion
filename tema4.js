window.DISENOS_APP = window.DISENOS_APP || {};
window.DISENOS_APP.TOPICS = window.DISENOS_APP.TOPICS || {};

window.DISENOS_APP.TOPICS.tema4 = {
  id: 'tema4',
  code: 'TEMA 4',
  subtitle: 'Contrastes y comparaciones múltiples',
  title: 'Hipótesis específicas de la investigación',
  intro: 'Cuando el factor A tiene más de dos condiciones, el ANOVA global no revela entre qué medias están las diferencias. Aquí se estudian la tasa de error del experimento (PE), Bonferroni y Sidak, los coeficientes de contraste, las bases ortogonales y las distancias críticas de Dunnett, Tukey y Scheffé.',
  exercisesIntro: 'Ejercicios reales de los apuntes sobre el ejemplo guía frustración-agresión (3 condiciones), bases ortogonales vs. no ortogonales, y cálculo de distancias críticas de Dunnett, Tukey y Scheffé.',

  sections: [
    {
      id: 'tasa-error-bonferroni',
      title: 'Tasa de error (PC vs. PE), Bonferroni y Sidak',
      blocks: [
        {
          type: 'paragraph',
          html: 'Cuando una VI tiene más de dos condiciones ($a > 2$), rechazar $H_0$ en el ANOVA global solo indica que existe alguna diferencia, pero no dónde. Sin embargo, realizar $C$ comparaciones en el mismo estudio infla la probabilidad de cometer al menos un Error de Tipo I.'
        },
        {
          type: 'callout',
          variant: 'definition',
          label: 'Tasa de error por comparación (PC) vs. por experimento (PE)',
          html: '<ul class="clean-list"><li><strong>$\\alpha_{PC}$ (por comparación):</strong> probabilidad de cometer un error de Tipo I en una única hipótesis nula.</li><li><strong>$\\alpha_{PE}$ (del experimento):</strong> probabilidad de cometer <em>al menos un</em> error de Tipo I al probar $C$ hipótesis nulas en el mismo estudio.</li></ul>'
        },
        {
          type: 'formula',
          label: 'Tasa de error del experimento, Bonferroni y Sidak',
          math: '$$\\alpha_{PE} = 1 - (1 - \\alpha_{PC})^C \\qquad\\qquad \\text{Bonferroni: } \\alpha_{PC} = \\frac{\\alpha_{PE}}{C} \\qquad\\qquad \\text{Sidak: } \\alpha_{PC} = 1 - (1 - \\alpha_{PE})^{1/C}$$',
          caption: 'Con $C=4$ y $\\alpha_{PC}=0{,}05$ sin corregir, $\\alpha_{PE} = 1 - 0{,}95^4 = 0{,}1855$ (18,55%). Con Bonferroni: $\\alpha_{PC} = 0{,}05/4 = 0{,}0125 \\Rightarrow \\alpha_{PE} = 0{,}0491 \\le 0{,}05$ (desigualdad de Bonferroni).'
        },
        {
          type: 'callout',
          variant: 'rule',
          label: 'Regla práctica · Bonferroni frente a Sidak',
          html: '<p>Aunque Sidak es estadísticamente exacto ($\\alpha_{PE} = 0{,}05$ exacto), en la práctica se sigue usando <strong>Bonferroni</strong>. Si un estudio usa Sidak en vez de Bonferroni, conviene sospechar que su significación está muy justa (Sidak da un $\\alpha_{PC}$ ligeramente más permisivo).</p>'
        },
        {
          type: 'callout',
          variant: 'definition',
          label: 'Tipos de comparaciones',
          html: '<ul class="clean-list"><li><strong>Simples vs. Complejas:</strong> simple compara solo dos medias ($\\mu_1 = \\mu_2$); compleja compara promedios de varias condiciones ($\\mu_1 = \\frac{1}{2}(\\mu_3 + \\mu_4)$).</li><li><strong>Planificadas (a priori) vs. Post hoc / Exhaustivas:</strong> planificadas se deciden antes de ver los datos; exhaustivas realizan todas las posibles; post hoc se eligen tras ver los resultados.</li></ul>'
        }
      ]
    },
    {
      id: 'contrastes-ortogonales',
      title: 'Coeficientes de contraste y bases ortogonales',
      blocks: [
        {
          type: 'paragraph',
          html: 'Un <strong>contraste</strong> traduce una hipótesis específica en una combinación lineal de medias multiplicadas por coeficientes $c$: $0$ para condiciones ausentes, $+1$ repartido entre las condiciones «positivas» y $-1$ repartido entre las «negativas» (siempre deben sumar $0$: $\\sum c_i = 0$).'
        },
        {
          type: 'formula',
          label: 'Suma de cuadrados de un contraste (con n igual por grupo)',
          math: '$$SC_{\\varphi_h} = n\\,\\frac{(\\mathbf{c}\'\\bar{\\mathbf{Y}}_A)^2}{\\mathbf{c}\'\\mathbf{c}}$$',
          caption: 'Cada contraste tiene siempre $gl = 1$, por lo que $MC_{\\varphi} = SC_{\\varphi}$ y $F_{\\varphi} = SC_{\\varphi} / MC_{\\text{error}}$.'
        },
        {
          type: 'callout',
          variant: 'definition',
          label: 'Requisitos de una base de contrastes ortogonal',
          html: '<p>Una base es <strong>ortogonal</strong> (sin redundancias) si cumple simultáneamente dos requisitos:</p><ul class="clean-list"><li><strong>Requisito A:</strong> el número de contrastes coincide con los grados de libertad de A: $C = gl_A = a - 1$.</li><li><strong>Requisito B:</strong> el producto escalar de los coeficientes de cualquier par de contrastes es nulo: $\\mathbf{c}\'_g \\mathbf{c}_h = 0$.</li></ul>'
        },
        {
          type: 'callout',
          variant: 'rule',
          label: 'Las tres propiedades de una base ortogonal',
          html: '<ol class="clean-list"><li>$SC_A = \\sum SC_{\\varphi_j}$ (la $SC$ entre grupos se reparte exactamente sin solapamientos).</li><li>$\\hat{\\eta}_A^2 = \\sum \\hat{\\eta}_{\\varphi_j}^2$ (el tamaño del efecto también se suma exactamente).</li><li>$F_{\\text{global}} = \\dfrac{\\sum F_{\\varphi_j}}{a - 1}$ (la $F$ del ANOVA global coincide con la media aritmética de las $F$ de los contrastes).</li></ol>'
        }
      ]
    },
    {
      id: 'distancias-criticas-arbol',
      title: 'Distancias críticas (Dunnett, Tukey, Scheffé) y elección del procedimiento',
      blocks: [
        {
          type: 'formula',
          label: 'Distancias críticas de Dunnett, Tukey y Scheffé',
          math: '$$\\text{Dunnett: } |\\bar{Y}_g - \\bar{Y}_h| \\ge D_{\\alpha, a, gl_E}\\sqrt{MC_E\\sum\\frac{c_i^2}{n_i}} \\quad|\\quad \\text{Tukey: } \\frac{q_{\\alpha, a, gl_E}}{\\sqrt{2}}\\sqrt{MC_E\\sum\\frac{c_i^2}{n_i}} \\quad|\\quad \\text{Scheffé: } \\sqrt{(a-1)F_{\\alpha, a-1, gl_E}}\\sqrt{MC_E\\sum\\frac{c_i^2}{n_i}}$$',
          caption: 'Todas comparten el mismo error típico $\\sqrt{MC_{\\text{error}} \\sum (c_i^2 / n_i)}$ y solo cambia el multiplicador crítico.'
        },
        {
          type: 'table',
          headers: ['Procedimiento', 'Tipo de comparaciones', 'Uso típico', 'Potencia relativa'],
          rows: [
            ['<strong>Contrastes ortogonales</strong>', 'Simples y complejas, $C = gl_A$', 'Hipótesis descomponible sin redundancia', 'Máxima: reparte $SC_A$ sin solapamiento'],
            ['<strong>Dunnett</strong>', 'Simples, 1 control vs. resto ($C \\le a-1$)', 'Diseños con grupo de control', 'La más potente para control vs. resto'],
            ['<strong>Tukey</strong>', 'Simples, todos los pares ($C = m(m-1)/2$)', 'Comparar todas las medias entre sí (post hoc)', 'La más potente para pares de medias'],
            ['<strong>Bonferroni / Sidak</strong>', 'Simples y complejas, $C$ pequeño, planificadas', 'Pocas comparaciones decididas a priori', 'Buena si $C$ es pequeño; decae si $C$ crece'],
            ['<strong>Scheffé</strong>', 'Simples y complejas, cualquier número', 'Exploratorio o comparaciones complejas post hoc', 'La menos potente en general']
          ],
          caption: 'Tabla 4.1. Comparativa de los procedimientos de comparación múltiple.'
        },
        {
          type: 'callout',
          variant: 'warning',
          label: 'Preguntas frecuentes de examen',
          html: '<ul class="clean-list"><li><strong>¿Hay que hacer ANOVA global antes?</strong> <strong>NO</strong>, salvo si se va a aplicar <strong>Scheffé</strong> (es la única prueba que garantiza encontrar alguna comparación significativa si el ANOVA global lo fue).</li><li><strong>Evitar Newman-Keuls, Duncan o Fisher:</strong> no garantizan conservar la tasa de error nominal $\\alpha_{PE}$.</li><li><strong>Duda entre Bonferroni y Scheffé:</strong> calcular ambas distancias críticas y elegir la <em>menor</em> (más potente).</li></ul>'
        },
        {
          type: 'code',
          label: 'Sintaxis SPSS · Contrastes planificados y post hoc',
          code: 'UNIANOVA Y BY A\n  /EMMEANS = TABLES(A)\n  /CONTRAST (A) = special(1 -1 0)\n  /CONTRAST (A) = special(-.5 -.5 1)\n  /POSTHOC = A (TUKEY DUNNETT(1))\n  /DESIGN = A.',
          caption: 'En <code>DUNNETT(1)</code> el número entre paréntesis indica qué condición actúa como grupo de control.'
        }
      ]
    }
  ],

  exercises: [
    {
      id: 't4-ej1',
      code: 'Ejercicio 4.1',
      category: 'Base ortogonal',
      title: 'Dos hipótesis específicas ortogonales en el caso frustración-agresión (a = 3, n = 3)',
      statementHtml: '<p>Diseño con tres condiciones ($n = 3$ por grupo, $N = 9$, $MC_{\\text{error}} = 2{,}000$, $gl_{\\text{error}} = 6$, $SC_A = 96$): $a_1$ Control ($\\bar{Y}_1 = 10$), $a_2$ Baja ($\\bar{Y}_2 = 6$) y $a_3$ Alta ($\\bar{Y}_3 = 14$). Se plantean dos hipótesis: (1) control frente a baja frustración; (2) promedio de control y baja frente a alta frustración.</p>',
      questions: [
        'Escriba los vectores de coeficientes y compruebe si forman una base ortogonal.',
        'Calcule $SC_{\\varphi_1}$, $SC_{\\varphi_2}$, $F_{\\varphi_1}$, $F_{\\varphi_2}$ y compruebe las tres propiedades de ortogonalidad.'
      ],
      steps: [
        {
          title: 'Paso 1 · Coeficientes y comprobación de ortogonalidad',
          html: '<p>$\\mathbf{c}\'_1 = (1,\\ -1,\\ 0)$ y $\\mathbf{c}\'_2 = (-1,\\ -1,\\ 2)$ (equivalente a $(-0{,}5,\\ -0{,}5,\\ 1)$).</p><p>Requisito A: $C = 2 = gl_A = 3 - 1$ ✓. Requisito B: $\\mathbf{c}\'_1 \\mathbf{c}_2 = (1)(-1) + (-1)(-1) + (0)(2) = -1 + 1 + 0 = 0$ ✓. <strong>Base ortogonal.</strong></p>'
        },
        {
          title: 'Paso 2 · Calcular SC y F de cada contraste',
          html: '<ul class="clean-list"><li><strong>$\\varphi_1$:</strong> $\\mathbf{c}\'_1 \\bar{\\mathbf{Y}}_A = 10 - 6 = 4$; $\\mathbf{c}\'_1 \\mathbf{c}_1 = 2 \\Rightarrow SC_{\\varphi_1} = 3 \\cdot 16 / 2 = \\mathbf{24{,}000} \\Rightarrow F_1 = 24 / 2 = \\mathbf{12{,}000}$.</li><li><strong>$\\varphi_2$:</strong> $\\mathbf{c}\'_2 \\bar{\\mathbf{Y}}_A = -10 - 6 + 28 = 12$; $\\mathbf{c}\'_2 \\mathbf{c}_2 = 6 \\Rightarrow SC_{\\varphi_2} = 3 \\cdot 144 / 6 = \\mathbf{72{,}000} \\Rightarrow F_2 = 72 / 2 = \\mathbf{36{,}000}$.</li></ul>'
        },
        {
          title: 'Paso 3 · Contraste con Bonferroni y comprobación de las 3 propiedades',
          html: '<p>Con Bonferroni ($C=2$): $\\alpha_{PC} = 0{,}05/2 = 0{,}025$, $F_{\\text{tab}}(1,6; 0{,}025) = 8{,}813$. Ambas son significativas ($12 > 8{,}813$ y $36 > 8{,}813$).</p><p><strong>Propiedades:</strong> (1) $24 + 72 = 96 = SC_A$; (2) $0{,}222 + 0{,}667 = 0{,}889 = \\hat{\\eta}_A^2$; (3) $(12 + 36)/2 = 24{,}000 = F_{\\text{global}}$ ✓.</p>'
        },
        {
          title: 'Solución final comprobada',
          isFinal: true,
          html: '<p>Base ortogonal verificada. Ambos contrastes son significativos con tasa de error del experimento controlada al 5%.</p>'
        }
      ]
    },
    {
      id: 't4-ej2',
      code: 'Ejercicio 4.2',
      category: 'Distancias críticas',
      title: 'Aplicación de Dunnett y Tukey al caso frustración-agresión (a = 3, n = 3)',
      statementHtml: '<p>Con los mismos datos ($\\bar{Y}_1 = 10$, $\\bar{Y}_2 = 6$, $\\bar{Y}_3 = 14$, $n = 3$, $MC_{\\text{error}} = 2{,}000$, $gl_{\\text{error}} = 6$), sabiendo que $D(0{,}05, 3, 6) = 2{,}86$ y $q(0{,}05, 3, 6) = 4{,}339$:</p>',
      questions: [
        'Calcule la distancia crítica de Dunnett para comparar el grupo control ($a_1$) frente a $a_2$ y frente a $a_3$.',
        'Calcule la distancia crítica de Tukey para comparar todos los pares de medias entre sí.'
      ],
      steps: [
        {
          title: 'Paso 1 · Error típico de la diferencia entre dos medias',
          html: '<p>$$\\sqrt{MC_{\\text{error}} \\left(\\frac{1^2}{3} + \\frac{(-1)^2}{3} + \\frac{0^2}{3}\\right)} = \\sqrt{2{,}000 \\cdot 0{,}667} = \\mathbf{1{,}155}$$</p>'
        },
        {
          title: 'Paso 2 · Distancia crítica de Dunnett',
          html: '<p>$\\text{DC}_{\\text{Dunnett}} = 2{,}86 \\cdot 1{,}155 = \\mathbf{3{,}302}$. Como $|10 - 6| = 4 > 3{,}302$ y $|10 - 14| = 4 > 3{,}302$, el control difiere significativamente tanto de $a_2$ como de $a_3$.</p>'
        },
        {
          title: 'Paso 3 · Distancia crítica de Tukey',
          html: '<p>$\\text{DC}_{\\text{Tukey}} = \\dfrac{4{,}339}{\\sqrt{2}} \\cdot 1{,}155 = 3{,}068 \\cdot 1{,}155 = \\mathbf{3{,}543}$. Como $n$ es constante, sirve para todos los pares: $|10-6|=4$, $|10-14|=4$, $|6-14|=8$ (todos superan $3{,}543$).</p>'
        },
        {
          title: 'Solución final comprobada',
          isFinal: true,
          html: '<p>Dunnett = $3{,}302$ (más potente para control vs. resto); Tukey = $3{,}543$ (todas las medias difieren significativamente entre sí a $\\alpha_{PE} = 0{,}05$).</p>'
        }
      ]
    }
  ],

  quiz: [
    {
      id: 't4-q1',
      tag: 'Tasa de error PE',
      stem: 'Si realizas $C = 4$ comparaciones usando $\\alpha_{PC} = 0{,}05$ en cada una sin corrección, ¿cuál es la tasa de error de Tipo I del experimento ($\\alpha_{PE}$)?',
      correctIndex: 1,
      options: [
        { text: '$0{,}050$ (5%), porque cada contraste se evalúa al 5%.', explanation: 'Incorrecto: al encadenar varias pruebas se acumula el riesgo de cometer al menos un error de Tipo I.' },
        { text: '$0{,}1855$ (18,55%).', explanation: 'Correcto: $\\alpha_{PE} = 1 - (1 - 0{,}05)^4 = 1 - 0{,}95^4 = 1 - 0{,}8145 = 0{,}1855$.' },
        { text: '$0{,}200$ (20%) exactos.', explanation: 'Incorrecto: $C \\cdot \\alpha_{PC} = 0{,}20$ es solo la cota superior de la desigualdad de Bonferroni, no el valor exacto.' },
        { text: '$0{,}0125$ (1,25%).', explanation: 'Incorrecto: $0{,}0125$ es el $\\alpha_{PC}$ corregido por Bonferroni ($0{,}05/4$), no el $\\alpha_{PE}$ sin corregir.' }
      ]
    },
    {
      id: 't4-q2',
      tag: 'Ortogonalidad',
      stem: 'En un diseño con $a = 4$ condiciones ($gl_A = 3$), se plantean los contrastes $c_1 = (1, -1, 0, 0)$, $c_2 = (1, 0, 0, -1)$ y $c_3 = (0, 1, -1, 0)$. ¿Forman una base ortogonal?',
      correctIndex: 2,
      options: [
        { text: 'Sí, porque el número de contrastes ($C = 3$) coincide con $gl_A = 3$.', explanation: 'Incorrecto: cumplir el requisito A ($C = gl_A$) no basta; también debe cumplirse el requisito B ($\\mathbf{c}\'_g \\mathbf{c}_h = 0$).' },
        { text: 'Sí, porque todos los contrastes son simples y suman cero.', explanation: 'Incorrecto: que cada contraste sume cero lo hace un contraste válido, pero no garantiza ortogonalidad entre pares.' },
        { text: 'No, porque $c_1 \\cdot c_2 = (1)(1) + 0 + 0 + 0 = 1 \\neq 0$; por tanto la suma de sus SC no coincidirá con $SC_A$.', explanation: 'Correcto: hay solapamiento en la condición $a_1$ (requisito B incumplido), señal numérica de redundancia.' },
        { text: 'No, porque una base ortogonal requiere al menos 4 contrastes cuando $a = 4$.', explanation: 'Incorrecto: una base ortogonal tiene exactamente $a - 1 = 3$ contrastes, no $a$.' }
      ]
    },
    {
      id: 't4-q3',
      tag: 'Elección del procedimiento',
      stem: '¿Cuál es el procedimiento más potente cuando la hipótesis plantea comparar un único grupo de control frente a cada una de las demás condiciones (comparaciones simples, $C \\le a - 1$)?',
      correctIndex: 0,
      options: [
        { text: 'Procedimiento de Dunnett.', explanation: 'Correcto: Dunnett está diseñado específicamente para comparar un grupo control contra el resto y ofrece la máxima potencia en esa situación.' },
        { text: 'Procedimiento de Tukey.', explanation: 'Incorrecto: Tukey es el más potente cuando se comparan <em>todos</em> los pares de medias entre sí, no solo un control frente al resto.' },
        { text: 'Procedimiento de Scheffé.', explanation: 'Incorrecto: Scheffé permite cualquier contraste simple o complejo, pero es el menos potente en general.' },
        { text: 'Prueba de Duncan o Newman-Keuls.', explanation: 'Incorrecto: los apuntes advierten explícitamente de evitarlos porque no garantizan controlar la tasa de error nominal.' }
      ]
    },
    {
      id: 't4-q4',
      tag: 'ANOVA previo',
      stem: 'En un diseño unifactorial, ¿cuándo es realmente necesario realizar un ANOVA global antes de aplicar comparaciones múltiples?',
      correctIndex: 3,
      options: [
        { text: 'Siempre, para cualquier procedimiento (Dunnett, Tukey, Bonferroni o Scheffé).', explanation: 'Incorrecto: en el ANOVA unifactorial Dunnett, Tukey y Bonferroni pueden aplicarse directamente.' },
        { text: 'Únicamente antes de aplicar Tukey.', explanation: 'Incorrecto: puede incluso ocurrir en situaciones límite que el ANOVA global sea significativo y Tukey no, o viceversa.' },
        { text: 'Nunca, en ningún procedimiento tiene sentido.', explanation: 'Incorrecto: sí tiene sentido antes de Scheffé.' },
        { text: 'Únicamente si después se va a aplicar Scheffé, pues garantiza que al rechazar $H_0$ en el ANOVA existirá al menos un contraste significativo.', explanation: 'Correcto: esa es la propiedad distintiva de Scheffé recogida en los apuntes.' }
      ]
    },
    {
      id: 't4-q5',
      tag: 'Propiedades base ortogonal',
      stem: 'En un diseño con $a = 4$ condiciones y una base de 3 contrastes ortogonales cuyas razones $F$ son $F_1 = 5$, $F_2 = 7$ y $F_3 = 3$, ¿cuánto vale la $F$ del ANOVA global?',
      correctIndex: 1,
      options: [
        { text: '$F_{\\text{global}} = 15$', explanation: 'Incorrecto: $15$ es la suma de las $F$; hay que dividirla entre $a - 1 = 3$ (la $F$ global es la media, no la suma).' },
        { text: '$F_{\\text{global}} = 5$', explanation: 'Correcto: por la 3ª propiedad de las bases ortogonales, $F_{\\text{global}} = (5 + 7 + 3) / (4 - 1) = 15 / 3 = 5$.' },
        { text: '$F_{\\text{global}} = 7$', explanation: 'Incorrecto: no coincide con el máximo de las $F$, sino con su promedio aritmético.' },
        { text: 'No puede saberse sin conocer $MC_{\\text{error}}$.', explanation: 'Incorrecto: al ser base ortogonal, $F_{\\text{global}}$ queda determinada exactamente por la media de las $F_{\\varphi_j}$.' }
      ]
    }
  ],

  glossary: [
    { term: 'Tasa de error por comparación ($\\alpha_{PC}$) y por experimento ($\\alpha_{PE}$)', definition: 'PC es el error de Tipo I en una comparación aislada; PE es la probabilidad de cometer al menos un error de Tipo I en el conjunto de $C$ comparaciones: $\\alpha_{PE} = 1 - (1 - \\alpha_{PC})^C$.' },
    { term: 'Corrección de Bonferroni y Sidak', definition: 'Bonferroni fija $\\alpha_{PC} = \\alpha_{PE}/C$ (práctica estándar si $C$ es pequeño); Sidak usa la fórmula exacta $\\alpha_{PC} = 1 - (1 - \\alpha_{PE})^{1/C}$.' },
    { term: 'Base de contrastes ortogonal', definition: 'Conjunto de $C = gl_A$ contrastes cuyos productos escalares dos a dos son $0$. Reparte $SC_A$ y $\\hat{\\eta}_A^2$ sin solapamientos y su media de $F$ iguala a $F_{\\text{global}}$.' },
    { term: 'Dunnett / Tukey / Scheffé', definition: 'Dunnett: 1 grupo control vs. el resto. Tukey: todos los pares de medias (post hoc). Scheffé: todas las comparaciones simples y complejas (menos potente, única ligada al ANOVA global previo).' }
  ]
};
