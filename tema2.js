window.DISENOS_APP = window.DISENOS_APP || {};
window.DISENOS_APP.TOPICS = window.DISENOS_APP.TOPICS || {};

window.DISENOS_APP.TOPICS.tema2 = {
  id: 'tema2',
  code: 'TEMA 2',
  subtitle: 'Inferencia, ANOVA, potencia y regresión',
  title: 'Validez de la inferencia estadística y contraste de la hipótesis',
  intro: 'Cómo pasar de la muestra a la población controlando el Error de Tipo I (α) y el Error de Tipo II (β): distribución muestral de F, conversión exacta entre η² y F, ANOVA completo con intervalos de confianza, potencia estadística (ε², f de Cohen y G*Power) y regresión lineal simple.',
  exercisesIntro: 'Ejercicios y ejemplos completos de los apuntes: prueba F, ANOVA con intervalos de confianza, potencia a priori con épsilon cuadrado y regresión lineal paso a paso.',

  sections: [
    {
      id: 'inferencia-errores',
      title: 'Inferencia estadística: Error de Tipo I (α) y Error de Tipo II (β)',
      blocks: [
        {
          type: 'callout',
          variant: 'definition',
          label: 'Concepto clave · Inferencia estadística',
          html: '<p>Es la suposición que se hace, a partir de los datos de una <strong>muestra</strong>, sobre lo que ocurre en la <strong>población</strong> (pasar de lo particular a lo general). Al inferir se pueden cometer dos tipos de error, ambos ligados a las variables extrañas.</p>'
        },
        {
          type: 'table',
          headers: ['Tipo de error', 'Cuándo se comete', 'Símbolo y control'],
          rows: [
            ['<strong>Error de Tipo I</strong>', 'Se <strong>rechaza $H_0$ siendo cierta</strong>: se concluye que hay diferencias cuando en la población no existen (las variables extrañas generan un falso resultado por azar).', '$\\alpha$ (fijado de antemano, por convención $\\alpha = 0{,}05$).'],
            ['<strong>Error de Tipo II</strong>', 'Se <strong>mantiene $H_0$ siendo falsa</strong>: existen diferencias reales en la población pero el experimento no las detecta.', '$\\beta$. Nunca ocurre si $H_0$ es cierta. Depende de $\\alpha$, el tamaño del efecto ($\\eta^2$) y el tamaño muestral ($N$).']
          ],
          caption: 'Tabla 2.1. Errores en la inferencia estadística.'
        },
        {
          type: 'paragraph',
          html: 'La <strong>distribución muestral de un estadístico</strong> recoge todos los valores que tomaría ese estadístico si el experimento se repitiera infinitas veces bajo $H_0$. Divide el eje en dos zonas complementarias: <strong>zona de aceptación de $H_0$</strong> ($1 - \\alpha = 95\\%$) y <strong>zona de rechazo de $H_0$</strong> ($\\alpha = 5\\%$, nivel de significación).'
        }
      ]
    },
    {
      id: 'estadistico-f-anova',
      title: 'El estadístico F, conversión con η² y ANOVA completo',
      blocks: [
        {
          type: 'paragraph',
          html: 'El estadístico $F = MC_A / MC_{\\text{error}}$ relaciona la variación explicada por el factor $A$ con la variación debida a variables extrañas. Mientras $\\hat{\\eta}^2$ está acotado entre $0$ y $1$, $F$ no tiene techo superior. Ambos están unidos por una conversión exacta:'
        },
        {
          type: 'formula',
          label: 'Conversión exacta entre η² y F',
          math: '$$F_{gl_A,\\, gl_{\\text{error}}} = \\frac{\\hat{\\eta}^2}{1 - \\hat{\\eta}^2} \\cdot \\frac{gl_{\\text{error}}}{gl_A} \\qquad\\qquad \\hat{\\eta}^2 = \\frac{F}{F + \\dfrac{gl_{\\text{error}}}{gl_A}}$$',
          caption: 'Conocidos $\\hat{\\eta}^2$ y los grados de libertad ($gl_A = a - 1$, $gl_{\\text{error}} = N - a$), $F$ queda determinado de forma exacta, y viceversa.'
        },
        {
          type: 'callout',
          variant: 'rule',
          label: 'Regla de decisión sobre H₀ con el estadístico F',
          html: '<ul class="clean-list"><li>Si $F_{\\text{obtenido}} > F_{\\text{crítico (tablas)}}$ → <strong>se rechaza $H_0$</strong>: existen diferencias estadísticamente significativas entre las medias.</li><li>Si $F_{\\text{obtenido}} \\le F_{\\text{crítico (tablas)}}$ → <strong>se mantiene $H_0$</strong>: no hay evidencia suficiente de diferencias.</li></ul>'
        },
        {
          type: 'formula',
          label: 'Error típico de la media e intervalos de confianza al 95%',
          math: '$$e_t = \\sqrt{\\frac{MC_{\\text{error}}}{n}} \\qquad\\qquad L = \\bar{Y}_i \\pm \\sqrt{F_{\\alpha,\\, 1,\\, gl_{\\text{error}}}}\\, e_t$$',
          caption: 'En el ejemplo de Terapia vs. Placebo sobre Depresión ($N=8$, $n=4$, Placebo $\\bar{Y}=31$, Tratamiento $\\bar{Y}=19$, $MC_{\\text{error}}=59{,}333$): $e_t = 3{,}851$, los IC al 95% se solapan ($[21{,}576;\\ 40{,}424]$ y $[9{,}576;\\ 28{,}424]$) y $F_{1,6} = 4{,}854 < 5{,}987$ → se mantiene $H_0$.'
        },
        {
          type: 'callout',
          variant: 'warning',
          label: 'No confundir los dos ejemplos del tema (ambos con gl = 1 y 6)',
          html: '<p>El ejemplo de <strong>frustración-agresión</strong> (Tema 1) da $F_{1,6} = 18{,}000 > 5{,}987$ y <strong>rechaza $H_0$</strong>. El ejemplo de <strong>terapia vs. placebo en depresión</strong> da $F_{1,6} = 4{,}854 < 5{,}987$ y <strong>mantiene $H_0$</strong> (y es el que se retoma para explicar el Error de Tipo II y la potencia).</p>'
        },
        {
          type: 'code',
          label: 'Sintaxis SPSS · ANOVA de un factor y prueba T (a = 2)',
          code: 'ONEWAY Y BY A\n  /STATISTICS DESCRIPTIVES\n  /MISSING ANALYSIS.\n\nUNIANOVA Y BY A\n  /METHOD=SSTYPE(3)\n  /INTERCEPT=INCLUDE\n  /CRITERIA=ALPHA(0.05)\n  /DESIGN=A .\n\nT-TEST GROUPS=A(1 2)\n  /VARIABLES=Y /CRITERIA=CI(.95).',
          caption: 'Con solo dos condiciones ($a = 2$), la prueba T de muestras independientes es equivalente al ANOVA: $t^2 = F$.'
        }
      ]
    },
    {
      id: 'potencia-gpower',
      title: 'Potencia estadística (1 − β), épsilon cuadrado y G*Power',
      blocks: [
        {
          type: 'callout',
          variant: 'definition',
          label: 'Concepto clave · Potencia estadística (1 − β)',
          html: '<p>Es la probabilidad de detectar diferencias cuando realmente existen (rechazar correctamente $H_0$ siendo falsa). Depende exactamente de <strong>tres factores</strong>: (1) probabilidad de error de Tipo I ($\\alpha$), (2) tamaño del efecto poblacional ($\\eta^2$ o $f$ de Cohen) y (3) tamaño de la muestra ($N$).</p>'
        },
        {
          type: 'list',
          items: [
            '<strong>Aumentar $\\alpha$:</strong> reduce $\\beta$, pero es difícil justificar $\\alpha > 0{,}05$ porque incrementa el riesgo de Error de Tipo I.',
            '<strong>Reducir la varianza de la VD:</strong> aumenta potencia, pero puede perjudicar la validez externa si se artificializa la situación.',
            '<strong>Aumentar $N$:</strong> es la solución más habitual, pero al alcanzar la <em>asíntota</em> de potencia cerca de $1{,}00$ seguir aumentando $N$ es un derroche de recursos. Lo eficiente es calcular $N$ a priori (DTM en SPSS o G*Power).'
          ]
        },
        {
          type: 'formula',
          label: 'Épsilon cuadrado (muestras pequeñas N < 30) y f de Cohen (G*Power)',
          math: '$$\\hat{\\varepsilon}^2 = \\frac{SC_A - (gl_A \\cdot MC_{\\text{error}})}{SC_{\\text{total}}} \\qquad\\qquad \\eta^2 = \\frac{f^2}{1 + f^2}$$',
          caption: 'Cuando $N < 30$, $\\hat{\\eta}^2$ tiende a sobreestimar el efecto poblacional y se corrige con $\\hat{\\varepsilon}^2$. En G*Power se usa $f$ de Cohen: $f=0{,}10$ pequeño ($\\eta^2\\approx 0{,}01$), $f=0{,}25$ medio ($\\eta^2\\approx 0{,}06$), $f=0{,}40$ grande ($\\eta^2\\approx 0{,}14$).'
        },
        {
          type: 'callout',
          variant: 'example',
          label: 'Ejemplo de G*Power · García y Gracia (2009)',
          html: '<p><strong>Cálculo a priori:</strong> con $\\alpha = 0{,}05$, potencia $0{,}80$ ($\\beta = 0{,}20$), $f = 0{,}13$ y $a = 4$ estilos parentales, G*Power requiere $N = 652$ ($gl_{\\text{num}}=3, gl_{\\text{den}}=648$; nota: el texto original tenía una errata tipográfica poniendo 625, pero la captura y los gl confirman $N=652$).<br/><strong>Sensibilidad:</strong> con su muestra final $N = 1416$, pudieron detectar efectos muy pequeños de hasta $f = 0{,}09$ ($\\eta^2 \\approx 0{,}01$, solo el 1% de varianza explicada).</p>'
        }
      ]
    },
    {
      id: 'regresion-lineal',
      title: 'Regresión lineal, correlación de Pearson y prueba de la pendiente',
      blocks: [
        {
          type: 'paragraph',
          html: 'Mientras en el ANOVA la VI es categórica (condiciones discretas), en la <strong>regresión lineal</strong> la VI ($X$) es continua y se pronostica un valor único de $Y$ para cada valor de $X$ mediante una recta $\\hat{Y} = a + bX$, con residual $E = Y - \\hat{Y}$.'
        },
        {
          type: 'formula',
          label: 'Pendiente (b), intercepto (a), suma de productos, correlación y r²',
          math: '$$b = \\frac{SP_{xy}}{SC_x}, \\quad a = \\bar{Y} - b\\bar{X}, \\quad SP_{xy} = \\sum (X - \\bar{X})(Y - \\bar{Y}), \\quad r_{yx} = \\frac{SP_{xy}}{\\sqrt{SC_x \\cdot SC_y}}, \\quad r_{xy}^2 = \\frac{SC_{\\hat{y}}}{SC_y}$$',
          caption: 'La covarianza ($COV_{yx} = SP_{xy}/N$) depende de las unidades de medida; la correlación de Pearson ($r$) es su versión tipificada entre $-1$ y $+1$. $r^2$ es la proporción de varianza explicada (equivalente a $\\hat{\\eta}^2$ en ANOVA).'
        },
        {
          type: 'formula',
          label: 'r² corregida, error típico de estimación y prueba t de la pendiente (H₀: β = 0)',
          math: '$$r_{\\text{corregida}}^2 = \\frac{MC_{\\text{total}} - MC_{\\text{error}}}{MC_{\\text{total}}} \\qquad e_t(\\text{est}) = \\sqrt{\\frac{SC_{\\text{error}}}{N-2}} \\qquad e_t(b) = \\sqrt{\\frac{SC_{\\text{error}}}{SC_x(N-2)}} \\qquad t_{(N-2)} = \\frac{b}{e_t(b)}$$',
          caption: 'Se cumple siempre la equivalencia exacta $[t_{(N-2)}]^2 = F_{1,\\,N-2}$. Además, con dos condiciones ($a=2$), otros índices de tamaño del efecto en prueba T son $d_{\\text{Cohen}}$, $f_{\\text{Cohen}}^2 = SC_{\\text{efecto}}/SC_{\\text{error}}$ y $\\omega^2$.'
        }
      ]
    }
  ],

  exercises: [
    {
      id: 't2-ej1',
      code: 'Ejercicio 2.1',
      category: 'Prueba F y conversión η² ↔ F',
      title: 'Contraste de significación F en el diseño frustración-agresión (Tema 1 → Tema 2)',
      statementHtml: '<p>Retomando el experimento de frustración y agresión ($a = 2$, $N = 8$, $SC_A = 72$, $SC_{\\text{error}} = 24$, $SC_{\\text{total}} = 96$, $\\hat{\\eta}^2 = 0{,}750$):</p>',
      questions: [
        'Calcule $gl_A$, $gl_{\\text{error}}$, $MC_A$, $MC_{\\text{error}}$ y la razón $F$ obtenida.',
        'Compruebe que se obtiene exactamente la misma $F$ usando la fórmula de conversión desde $\\hat{\\eta}^2 = 0{,}750$.',
        'Tome la decisión estadística sabiendo que $F_{\\text{tablas}}(1, 6;\\ 0{,}05) = 5{,}987$.'
      ],
      steps: [
        {
          title: 'Paso 1 · Grados de libertad y medias cuadráticas',
          html: '<p>$gl_A = a - 1 = 2 - 1 = 1$; $gl_{\\text{error}} = N - a = 8 - 2 = 6$.</p><p>$MC_A = \\dfrac{SC_A}{gl_A} = \\dfrac{72}{1} = 72$; &nbsp; $MC_{\\text{error}} = \\dfrac{SC_{\\text{error}}}{gl_{\\text{error}}} = \\dfrac{24}{6} = 4$.</p>'
        },
        {
          title: 'Paso 2 · Calcular F y comprobar la conversión desde η²',
          html: '<p>Por razón de medias cuadráticas: $$F_{1,6} = \\frac{72}{4} = \\mathbf{18{,}000}$$</p><p>Por conversión desde $\\hat{\\eta}^2 = 0{,}750$: $$F_{1,6} = \\frac{0{,}750}{1 - 0{,}750} \\cdot \\frac{6}{1} = \\frac{0{,}750}{0{,}250} \\cdot 6 = 3 \\cdot 6 = \\mathbf{18{,}000} \\;\\checkmark$$</p>'
        },
        {
          title: 'Solución final comprobada',
          isFinal: true,
          html: '<p>Como $F_{\\text{obtenida}} = 18{,}000 > F_{\\text{tablas}} = 5{,}987$, <strong>se rechaza $H_0$</strong>: existen diferencias estadísticamente significativas ($\\alpha = 0{,}05$) en agresión entre baja y alta frustración.</p>'
        }
      ]
    },
    {
      id: 't2-ej2',
      code: 'Ejercicio 2.2',
      category: 'Potencia a priori y épsilon cuadrado',
      title: 'Cálculo de épsilon cuadrado (ε̂²) y F esperada en el estudio de depresión',
      statementHtml: '<p>En el diseño de terapia vs. placebo sobre depresión ($a=2$, $n=4$ por grupo, $N=8$), se supone de antemano un efecto poblacional $\\hat{\\alpha}_1 = -5$, $\\hat{\\alpha}_2 = +5$ y se dispone de $SC_{\\text{error}} = 356$ ($gl_{\\text{error}} = 6$, $MC_{\\text{error}} = 59{,}333$).</p>',
      questions: [
        'Calcule $SC_A$ y $SC_{\\text{total}}$ esperadas.',
        'Calcule el tamaño del efecto corregido $\\hat{\\varepsilon}^2$ (por ser $N < 30$).',
        'Recalcule el valor de $F_{1,6}$ esperado a partir de ese tamaño del efecto.'
      ],
      steps: [
        {
          title: 'Paso 1 · Calcular SC_A y SC_total',
          html: '<p>$$SC_A = n(\\hat{\\alpha}_1^2 + \\hat{\\alpha}_2^2) = 4(-5)^2 + 4(5)^2 = 100 + 100 = \\mathbf{200}$$</p><p>$$SC_{\\text{total}} = SC_A + SC_{\\text{error}} = 200 + 356 = \\mathbf{556}$$</p>'
        },
        {
          title: 'Paso 2 · Calcular épsilon cuadrado (ε̂²)',
          html: '<p>$$\\hat{\\varepsilon}^2 = \\frac{SC_A - (gl_A \\cdot MC_{\\text{error}})}{SC_{\\text{total}}} = \\frac{200 - (1 \\cdot 59{,}333)}{556} = \\frac{140{,}667}{556} = \\mathbf{0{,}253}$$</p>'
        },
        {
          title: 'Paso 3 · Recalcular F esperada usando la fórmula de conversión',
          html: '<p>$$F_{1,6} = \\frac{0{,}253}{1 - 0{,}253} \\cdot \\frac{6}{1} = \\frac{0{,}253}{0{,}747} \\cdot 6 = \\mathbf{2{,}032}$$</p>'
        },
        {
          title: 'Solución final comprobada',
          isFinal: true,
          html: '<p>$SC_A = 200$, $SC_{\\text{total}} = 556$, $\\hat{\\varepsilon}^2 = 0{,}253$ y $F_{1,6} = 2{,}032$ (con $N=8$ la potencia sería muy baja, $0{,}226$, por lo que habría que aumentar $N$).</p>'
        }
      ]
    },
    {
      id: 't2-ej3',
      code: 'Ejercicio 2.3',
      category: 'Regresión lineal y prueba t',
      title: 'Recta de regresión, correlación y contraste de la pendiente (horas de estudio → aciertos)',
      statementHtml: '<p>Con $N = 5$ sujetos se miden horas de estudio ($X$: 22, 26, 25, 24, 28; $\\bar{X}=25$) y aciertos en un examen ($Y$: 4, 7, 13, 11, 15; $\\bar{Y}=10$). Se obtiene $SC_x = 20$, $SC_y = 80$ y $SP_{xy} = 29$ ($SC_{\\text{regresión}} = 42{,}050$, $SC_{\\text{error}} = 37{,}950$).</p>',
      questions: [
        'Obtenga la ecuación de la recta $\\hat{Y} = a + bX$, la correlación $r_{yx}$ y el coeficiente de determinación $r^2$.',
        'Contraste $H_0: \\beta = 0$ mediante la prueba $t_{(3)}$ y compruebe que $t^2 = F_{1,3}$.'
      ],
      steps: [
        {
          title: 'Paso 1 · Pendiente (b) e intercepto (a)',
          html: '<p>$$b = \\frac{SP_{xy}}{SC_x} = \\frac{29}{20} = \\mathbf{1{,}450} \\qquad\\qquad a = \\bar{Y} - b\\bar{X} = 10 - (1{,}450 \\cdot 25) = \\mathbf{-26{,}250}$$</p><p>Recta: $\\hat{Y} = -26{,}250 + 1{,}450 X$.</p>'
        },
        {
          title: 'Paso 2 · Correlación de Pearson y coeficiente de determinación',
          html: '<p>$$r_{yx} = \\frac{29}{\\sqrt{20 \\cdot 80}} = \\frac{29}{40} = \\mathbf{0{,}725} \\qquad\\qquad r_{xy}^2 = 0{,}725^2 = \\frac{42{,}050}{80} = \\mathbf{0{,}526}$$</p>'
        },
        {
          title: 'Paso 3 · Error típico de la pendiente y estadístico t',
          html: '<p>$$e_t = \\sqrt{\\frac{SC_{\\text{error}}}{SC_x(N-2)}} = \\sqrt{\\frac{37{,}950}{20 \\cdot 3}} = \\sqrt{\\frac{37{,}950}{60}} = 0{,}795$$</p><p>$$t_{(3)} = \\frac{b}{e_t} = \\frac{1{,}450}{0{,}795} = \\mathbf{1{,}823} \\implies [1{,}823]^2 = \\mathbf{3{,}324} = F_{1,3} = \\frac{42{,}050/1}{37{,}950/3}$$</p>'
        },
        {
          title: 'Solución final comprobada',
          isFinal: true,
          html: '<p>El IC al 95% para la pendiente es $[-1{,}081;\\ 3{,}981]$ (incluye el $0$) y $F_{1,3} = 3{,}324 < F_{\\text{tablas}}(1,3; 0{,}05) = 10{,}128$, por lo que con $N=5$ <strong>no se rechaza $H_0$</strong>.</p>'
        }
      ]
    }
  ],

  quiz: [
    {
      id: 't2-q1',
      tag: 'Errores de inferencia',
      stem: '¿Cuándo se comete exactamente un Error de Tipo II ($\\beta$)?',
      correctIndex: 1,
      options: [
        { text: 'Cuando se rechaza $H_0$ siendo verdadera en la población.', explanation: 'Incorrecto: rechazar $H_0$ siendo cierta es el Error de Tipo I ($\\alpha$).' },
        { text: 'Cuando se mantiene $H_0$ siendo falsa en la población (hay diferencias reales pero el estudio no las detecta).', explanation: 'Correcto: el Error de Tipo II ($\\beta$) consiste en no detectar un efecto que sí existe en la población; nunca puede ocurrir cuando las condiciones son realmente iguales.' },
        { text: 'Cuando se rechaza correctamente $H_0$ siendo falsa.', explanation: 'Incorrecto: eso no es un error, sino la potencia estadística ($1 - \\beta$).' },
        { text: 'Cuando las condiciones son iguales en la población y el ANOVA sale no significativo.', explanation: 'Incorrecto: mantener $H_0$ cuando es cierta es una decisión correcta (zona de confianza $1 - \\alpha$).' }
      ]
    },
    {
      id: 't2-q2',
      tag: 'Conversión η² y F',
      stem: 'En un diseño con $gl_A = 2$ y $gl_{\\text{error}} = 18$, obtenemos $F = 6$. ¿Cuánto vale $\\hat{\\eta}^2$?',
      correctIndex: 2,
      options: [
        { text: '$\\hat{\\eta}^2 = 0{,}333$', explanation: 'Incorrecto: $gl_{\\text{error}}/gl_A = 18/2 = 9$, luego $6/(6+9) = 6/15 = 0{,}400$, no $0{,}333$.' },
        { text: '$\\hat{\\eta}^2 = 0{,}667$', explanation: 'Incorrecto: $6/9$ no es la fórmula; el denominador debe ser $F + gl_{\\text{error}}/gl_A = 6 + 9 = 15$.' },
        { text: '$\\hat{\\eta}^2 = 0{,}400$', explanation: 'Correcto: usando $\\hat{\\eta}^2 = F / (F + gl_{\\text{error}}/gl_A) = 6 / (6 + 18/2) = 6 / 15 = 0{,}400$.' },
        { text: '$\\hat{\\eta}^2 = 0{,}250$', explanation: 'Incorrecto: has usado $gl_{\\text{error}} = 18$ sin dividirlo entre $gl_A = 2$ ($6/24 = 0{,}250$).' }
      ]
    },
    {
      id: 't2-q3',
      tag: 'Potencia estadística',
      stem: '¿Cuál de los siguientes factores NO forma parte de los tres determinantes de la potencia estadística ($1 - \\beta$)?',
      correctIndex: 3,
      options: [
        { text: 'La probabilidad de error de Tipo I ($\\alpha$).', explanation: 'Incorrecto: $\\alpha$ sí es uno de los tres factores que determinan la potencia.' },
        { text: 'El tamaño del efecto en la población ($\\eta^2$ o $f$ de Cohen).', explanation: 'Incorrecto: el tamaño del efecto poblacional sí determina directamente la potencia.' },
        { text: 'El tamaño de la muestra ($N$).', explanation: 'Incorrecto: el tamaño muestral $N$ es el tercer factor clave de la potencia.' },
        { text: 'El valor concreto de la media general ($\\bar{Y}$) de la muestra.', explanation: 'Correcto: la media general solo refleja la situacionalidad o escala de medida; la potencia depende de $\\alpha$, el tamaño del efecto y $N$.' }
      ]
    },
    {
      id: 't2-q4',
      tag: 'Épsilon cuadrado',
      stem: '¿Por qué se utiliza el estadístico épsilon cuadrado ($\\hat{\\varepsilon}^2$) al estimar el tamaño del efecto para calcular la potencia con $N < 30$?',
      correctIndex: 0,
      options: [
        { text: 'Porque con muestras pequeñas ($N < 30$) $\\hat{\\eta}^2$ tiende a sobreestimar el tamaño del efecto poblacional y $\\hat{\\varepsilon}^2$ corrige ese sesgo al alza.', explanation: 'Correcto: con $N < 30$ se cumple $\\eta^2 \\lesssim \\hat{\\eta}^2$, por lo que se aplica $\\hat{\\varepsilon}^2 = [SC_A - (gl_A \\cdot MC_{\\text{error}})] / SC_{\\text{total}}$.' },
        { text: 'Porque $\\hat{\\eta}^2$ solo se puede calcular cuando $N > 100$.', explanation: 'Incorrecto: $\\hat{\\eta}^2$ puede calcularse para cualquier $N$, solo que presenta sesgo positivo cuando $N$ es pequeño.' },
        { text: 'Porque $\\hat{\\varepsilon}^2$ sustituye al estadístico $F$ y elimina la necesidad de consultar tablas.', explanation: 'Incorrecto: $\\hat{\\varepsilon}^2$ es una medida corregida de tamaño del efecto, no un estadístico de contraste.' },
        { text: 'Porque $\\hat{\\varepsilon}^2$ es siempre mayor que $\\hat{\\eta}^2$ y facilita rechazar $H_0$.', explanation: 'Incorrecto: al restar $gl_A \\cdot MC_{\\text{error}}$ en el numerador, $\\hat{\\varepsilon}^2$ es menor (más conservador) que $\\hat{\\eta}^2$.' }
      ]
    },
    {
      id: 't2-q5',
      tag: 'G*Power y f de Cohen',
      stem: 'Según los valores de referencia de Cohen para $f$ en G*Power, ¿a qué equivale aproximadamente un tamaño del efecto medio ($f = 0{,}25$)?',
      correctIndex: 1,
      options: [
        { text: '$\\eta^2 \\approx 0{,}01$ (1% de varianza explicada).', explanation: 'Incorrecto: $\\eta^2 \\approx 0{,}01$ corresponde a un efecto pequeño ($f = 0{,}10$).' },
        { text: '$\\eta^2 \\approx 0{,}06$ (6% de varianza explicada).', explanation: 'Correcto: usando $\\eta^2 = f^2/(1+f^2) = 0{,}0625/1{,}0625 = 0{,}059 \\approx 0{,}06$.' },
        { text: '$\\eta^2 \\approx 0{,}14$ (14% de varianza explicada).', explanation: 'Incorrecto: $\\eta^2 \\approx 0{,}14$ corresponde a un efecto grande ($f = 0{,}40$).' },
        { text: '$\\eta^2 \\approx 0{,}25$ (25% de varianza explicada).', explanation: 'Incorrecto: $f$ no es igual a $\\eta^2$; para convertirlo hay que elevarlo al cuadrado y dividir entre $1 + f^2$.' }
      ]
    },
    {
      id: 't2-q6',
      tag: 'Regresión y ANOVA',
      stem: 'Al contrastar la hipótesis nula en una regresión lineal simple ($H_0: \\beta = 0$) o en un ANOVA con dos condiciones ($a = 2$), ¿qué relación exacta existe entre $t$ y $F$?',
      correctIndex: 2,
      options: [
        { text: '$F = \\sqrt{t}$', explanation: 'Incorrecto: la relación es cuadrática en sentido contrario ($F = t^2$, luego $t = \\sqrt{F}$).' },
        { text: '$F = 2t$', explanation: 'Incorrecto: no existe un factor multiplicativo de 2 entre $t$ y $F$.' },
        { text: '$t^2 = F$', explanation: 'Correcto: con $1$ grado de libertad en el numerador (regresión simple o ANOVA de $a=2$ grupos), el estadístico $t$ elevado al cuadrado coincide exactamente con $F$.' },
        { text: 'No guardan relación matemática porque pertenecen a modelos distintos.', explanation: 'Incorrecto: ambos forman parte del mismo modelo lineal general y dan exactamente la misma decisión estadística.' }
      ]
    }
  ],

  glossary: [
    { term: 'Error de Tipo I ($\\alpha$)', definition: 'Rechazar $H_0$ siendo cierta (falso positivo producido por variables extrañas al azar). Se fija de antemano, habitualmente en $0{,}05$.' },
    { term: 'Error de Tipo II ($\\beta$)', definition: 'Mantener $H_0$ siendo falsa (no detectar una diferencia que sí existe en la población).' },
    { term: 'Potencia estadística ($1 - \\beta$)', definition: 'Probabilidad de rechazar correctamente $H_0$ cuando es falsa. Depende de $\\alpha$, el tamaño del efecto y $N$.' },
    { term: 'Valor crítico ($F_{\\text{tablas}}$)', definition: 'Valor que delimita la zona de rechazo de $H_0$ para un $\\alpha$ y unos grados de libertad concretos ($gl_A, gl_{\\text{error}}$).' },
    { term: 'Épsilon cuadrado ($\\hat{\\varepsilon}^2$)', definition: 'Estimación del tamaño del efecto corregida por el sesgo al alza de $\\hat{\\eta}^2$ cuando la muestra es pequeña ($N < 30$).' },
    { term: '$f$ de Cohen', definition: 'Índice de tamaño del efecto usado por G*Power para pruebas F: $\\eta^2 = f^2 / (1 + f^2)$. Referencias: $0{,}10$ pequeño, $0{,}25$ medio, $0{,}40$ grande.' },
    { term: 'Suma de productos ($SP_{xy}$) y Correlación ($r_{yx}$)', definition: '$SP_{xy} = \\sum (X-\\bar{X})(Y-\\bar{Y})$; la correlación de Pearson $r_{yx} = SP_{xy}/\\sqrt{SC_x SC_y}$ tipifica la relación entre $-1$ y $+1$.' },
    { term: 'Coeficiente de determinación ($r^2$)', definition: 'Proporción de varianza de $Y$ explicada por la recta de regresión ($SC_{\\hat{y}}/SC_y$), equivalente conceptual de $\\hat{\\eta}^2$ en el ANOVA.' }
  ]
};
