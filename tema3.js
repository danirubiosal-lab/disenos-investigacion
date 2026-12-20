window.DISENOS_APP = window.DISENOS_APP || {};
window.DISENOS_APP.TOPICS = window.DISENOS_APP.TOPICS || {};

window.DISENOS_APP.TOPICS.tema3 = {
  id: 'tema3',
  code: 'TEMA 3',
  subtitle: 'Práctica 1 · SPSS y casos aplicados',
  title: 'Práctica 1. Diseño unifactorial',
  intro: 'Aplicación práctica de los Temas 1 y 2 mediante el procedimiento MANOVA de SPSS y resolución completa de los 4 supuestos oficiales: Sincronía menstrual, Selección de la dieta, Obediencia y razonamiento, y La atención y la tensión muscular.',
  exercisesIntro: 'Los 4 supuestos completos de la Práctica 1 resueltos paso a paso desde los datos brutos hasta la tabla ANOVA, la decisión sobre H₀ y la interpretación sustantiva.',

  sections: [
    {
      id: 'spss-manova-unifactorial',
      title: 'Sintaxis SPSS (procedimiento MANOVA) y lectura de la tabla ANOVA',
      blocks: [
        {
          type: 'callout',
          variant: 'definition',
          label: '¿Por qué se usa MANOVA en un diseño unifactorial?',
          html: '<p>Aunque <code>MANOVA</code> es una sintaxis clásica pensada para varias variables dependientes, también ejecuta el ANOVA unifactorial (<code>y BY a(1 2)</code>). En esta práctica se elige porque permite pedir directamente en una sola salida la <strong>potencia observada</strong> (<code>/POWER F(.05)</code>) y las <strong>medias por grupo</strong> (<code>/OMEANS VARIABLES(y)</code>).</p>'
        },
        {
          type: 'code',
          label: 'Sintaxis SPSS estándar de la Práctica 1 (ejemplo Supuesto 1)',
          code: "data list free/ a y.\nbegin data\n1 7\n1 9\n1 10\n1 6\n2 3\n2 2\n2 5\n2 6\nend data.\nVARIABLE LABELS y 'Discrepancia menstrual'.\nVARIABLE LABELS a 'Impregnación'.\nVALUE LABELS a\n 1 'Placebo'\n 2 'Olor'.\nMANOVA\n y BY a(1 2)\n /ERROR=WITHIN+RESIDUAL\n /POWER F(.05)\n /OMEANS VARIABLES(y).",
          caption: 'La estructura es idéntica en los 4 supuestos: solo cambian los datos, los nombres y las etiquetas.'
        },
        {
          type: 'table',
          headers: ['Fuente', 'SC', 'gl', 'MC', 'Razón F', 'p (Sig.)'],
          rows: [
            ['<strong>Entre</strong>', '$SC_A$', '$a - 1$', '$SC_A / gl_A$', '$MC_A / MC_{\\text{error}}$', 'Sig.'],
            ['<strong>Error</strong>', '$SC_{\\text{error}}$', '$N - a$', '$SC_{\\text{error}} / gl_{\\text{error}}$', '—', '—'],
            ['<strong>Total</strong>', '$SC_{\\text{total}}$', '$N - 1$', '—', '—', '—']
          ],
          caption: 'Tabla 3.1. Estructura de la tabla ANOVA (Tabla 2 de cada supuesto).'
        },
        {
          type: 'callout',
          variant: 'rule',
          label: 'Regla equivalente de decisión (SPSS vs. manual)',
          html: '<p><strong>Vía SPSS:</strong> si $p\\ (\\text{Sig.}) < \\alpha$ ($0{,}05$), se rechaza $H_0$.<br/><strong>Vía manual:</strong> si $F_{\\text{calculada}} > F_{\\text{tabular}}(gl_A, gl_{\\text{error}}; \\alpha)$, se rechaza $H_0$. Ambos criterios son equivalentes. Como los 4 supuestos tienen $a = 2$ grupos, rechazar $H_0$ ya identifica directamente qué grupo tiene media mayor sin necesitar contrastes múltiples (Tema 4).</p>'
        },
        {
          type: 'formula',
          label: 'Fórmulas rápidas de sumatorios directos para calcular la tabla a mano',
          math: '$$SC_{\\text{datos}} = \\sum Y^2 \\qquad SC_{\\bar{Y}} = \\frac{(\\sum Y)^2}{N} \\qquad SC_{\\text{total}} = SC_{\\text{datos}} - SC_{\\bar{Y}} \\qquad SC_A = \\sum_{j=1}^{a} \\frac{T_j^2}{n_j} - SC_{\\bar{Y}} \\qquad SC_{\\text{error}} = SC_{\\text{total}} - SC_A$$',
          caption: '$T_j$ es la suma de las puntuaciones del grupo $j$ y $n_j$ su tamaño muestral.'
        }
      ]
    },
    {
      id: 'resumen-cuatro-supuestos',
      title: 'Mapa comparativo de los 4 supuestos de la Práctica 1',
      blocks: [
        {
          type: 'table',
          headers: ['Supuesto', 'VI (Factor A)', 'VD (Y)', 'N (gl)', 'Razón F', 'η̂²', 'Decisión (α=0,05)'],
          numericCols: [4, 5],
          rows: [
            ['<strong>1. Sincronía menstrual</strong> (McClintock / Russell)', 'Impregnación: $a_1$ Placebo vs. $a_2$ Olor', 'Discrepancia menstrual (días)', '8 (1, 6)', '9,60', '0,62', 'Rechaza $H_0$ ($p\\approx 0{,}02$)'],
            ['<strong>2. Selección de la dieta</strong> (Rozin, 1968)', 'Inyección: $a_1$ Placebo vs. $a_2$ Vitamina B', 'Elección comedero con sacarina', '10 (1, 8)', '12,41', '0,61', 'Rechaza $H_0$ ($p\\approx 0{,}008$)'],
            ['<strong>3. Obediencia y razonamiento</strong> (Chapman, 1979)', 'Actuación: $a_1$ Razonada vs. $a_2$ Impositiva', 'Eficacia en tareas (cerillas)', '20 (1, 18)', '8,18', '0,31', 'Rechaza $H_0$ ($p\\approx 0{,}01$)'],
            ['<strong>4. Atención y tensión muscular</strong> (Delay y Pichot)', 'Concentración: $a_1$ Tranquilidad vs. $a_2$ Ruidos', 'Tensión muscular', '30 (1, 28)', '4,54', '0,14', 'Rechaza $H_0$ ($p\\approx 0{,}04$, ajustada)']
          ],
          caption: 'Tabla 3.2. Resumen comparativo de los resultados de los cuatro supuestos de la Práctica 1.'
        },
        {
          type: 'callout',
          variant: 'warning',
          label: 'Matices interpretativos clave de examen',
          html: '<ul class="clean-list"><li><strong>Supuesto 3 (Obediencia):</strong> aunque las órdenes impositivas resultan más eficaces en niños distraídos viendo la televisión, el material advierte que esto <em>no justifica recomendar siempre el estilo impositivo</em> en la relación paternofilial a largo plazo.</li><li><strong>Supuesto 4 (Atención y tensión):</strong> la significación es ajustada ($F = 4{,}54$ frente a $F_{\\text{tab}} = 4{,}20$, $p \\approx 0{,}04$); con un $\\alpha$ más exigente (p. ej. $0{,}01$), <em>no</em> se habría rechazado $H_0$.</li></ul>'
        }
      ]
    }
  ],

  exercises: [
    {
      id: 't3-sup1',
      code: 'Supuesto 1',
      category: 'Sincronía menstrual',
      title: 'ANOVA completo del Supuesto 1: Sincronía menstrual (N = 8)',
      statementHtml: '<p>16 mujeres emparejadas en 8 díadas asignadas al azar a Placebo ($a_1$: 7, 9, 10, 6) u Olor ($a_2$: 3, 2, 5, 6). VD: discrepancia menstrual en días (menor discrepancia = mayor sincronía).</p>',
      questions: [
        'Calcule medias, $SC_A$, $SC_{\\text{error}}$ y $SC_{\\text{total}}$.',
        'Obtenga la razón $F$, tome la decisión con $F_{\\text{tablas}}(1,6; 0{,}05) \\approx 5{,}99$ y calcule $\\hat{\\eta}_A^2$.'
      ],
      steps: [
        {
          title: 'Paso 1 · Medias de grupo y media general',
          html: '<p>$\\bar{Y}_1 = (7+9+10+6)/4 = 8$; &nbsp; $\\bar{Y}_2 = (3+2+5+6)/4 = 4$; &nbsp; $\\bar{Y} = 48/8 = 6$. Efectos: $\\hat{\\alpha}_1 = +2$, $\\hat{\\alpha}_2 = -2$.</p>'
        },
        {
          title: 'Paso 2 · Sumas de cuadrados y grados de libertad',
          html: '<p>$SC_A = 4(2^2) + 4(-2)^2 = \\mathbf{32}$; &nbsp; $SC_{\\text{error}} = (-1)^2+1^2+2^2+(-2)^2+(-1)^2+(-2)^2+1^2+2^2 = \\mathbf{20}$; &nbsp; $SC_{\\text{total}} = 32 + 20 = \\mathbf{52}$.</p><p>$gl_A = 1$, $gl_{\\text{error}} = 8 - 2 = 6$, $gl_{\\text{total}} = 7$.</p>'
        },
        {
          title: 'Paso 3 · Medias cuadráticas, razón F y tamaño del efecto',
          html: '<p>$MC_A = 32/1 = 32$; &nbsp; $MC_{\\text{error}} = 20/6 = 3{,}33$; &nbsp; $F = 32 / 3{,}33 = \\mathbf{9{,}60}$.</p><p>$\\hat{\\eta}_A^2 = 32 / 52 = \\mathbf{0{,}62}$ (62% de varianza explicada).</p>'
        },
        {
          title: 'Solución final e interpretación',
          isFinal: true,
          html: '<p>Como $9{,}60 > 5{,}99$ ($p \\approx 0{,}02$), <strong>se rechaza $H_0$</strong>: el grupo expuesto al olor mostró significativamente menor discrepancia (4 días vs. 8 días), es decir, mayor sincronía menstrual, con un efecto grande ($\\hat{\\eta}^2 = 0{,}62$).</p>'
        }
      ]
    },
    {
      id: 't3-sup2',
      code: 'Supuesto 2',
      category: 'Selección de la dieta',
      title: 'ANOVA por sumatorios directos: Selección de la dieta (Rozin, 1968)',
      statementHtml: '<p>10 ratas privadas de vitamina B divididas aleatoriamente en $a_1$ Placebo (15, 9, 12, 9, 10) y $a_2$ Vitamina B (19, 14, 20, 18, 14). VD: veces que eligen el comedero con sacarina.</p>',
      questions: [
        'Calcule $SC_{\\text{total}}$, $SC_A$ y $SC_{\\text{error}}$ usando sumatorios directos.',
        'Obtenga $F$ y decida frente a $F_{\\text{tablas}}(1,8; 0{,}05) \\approx 5{,}32$.'
      ],
      steps: [
        {
          title: 'Paso 1 · Totales, medias y SC_datos',
          html: '<p>$T_1 = 55\\ (\\bar{Y}_1 = 11)$; $T_2 = 85\\ (\\bar{Y}_2 = 17)$; $N = 10$; $\\sum Y = 140\\ (\\bar{Y} = 14)$; $SC_{\\text{datos}} = \\sum Y^2 = 2108$.</p>'
        },
        {
          title: 'Paso 2 · SC_Ȳ, SC_total, SC_A y SC_error',
          html: '<p>$SC_{\\bar{Y}} = 140^2/10 = 1960 \\Rightarrow SC_{\\text{total}} = 2108 - 1960 = \\mathbf{148}$.</p><p>$SC_A = (55^2/5 + 85^2/5) - 1960 = (605 + 1445) - 1960 = \\mathbf{90}$.</p><p>$SC_{\\text{error}} = 148 - 90 = \\mathbf{58}$.</p>'
        },
        {
          title: 'Paso 3 · Tabla ANOVA y tamaño del efecto',
          html: '<p>$gl_A = 1$, $gl_{\\text{error}} = 8$; $MC_A = 90$, $MC_{\\text{error}} = 58/8 = 7{,}25$; $F = 90 / 7{,}25 = \\mathbf{12{,}41}$; $\\hat{\\eta}_A^2 = 90/148 = \\mathbf{0{,}61}$.</p>'
        },
        {
          title: 'Solución final e interpretación',
          isFinal: true,
          html: '<p>Como $12{,}41 > 5{,}32$ ($p \\approx 0{,}008$), <strong>se rechaza $H_0$</strong>: las ratas con vitamina B ($\\bar{Y}=17$) eligieron significativamente más el alimento con sacarina que el grupo placebo ($\\bar{Y}=11$), con efecto grande ($\\hat{\\eta}^2 = 0{,}61$).</p>'
        }
      ]
    },
    {
      id: 't3-sup3',
      code: 'Supuesto 3',
      category: 'Obediencia y razonamiento',
      title: 'ANOVA del Supuesto 3: Obediencia y razonamiento (Chapman, 1979)',
      statementHtml: '<p>20 madres asignadas al azar a $a_1$ Razonada ($n=10$, $T_1 = 110$, $\\bar{Y}_1 = 11$) o $a_2$ Impositiva ($n=10$, $T_2 = 170$, $\\bar{Y}_2 = 17$) mientras sus hijos ven la televisión. Se sabe que $\\sum Y^2 = 4496$.</p>',
      questions: [
        'Calcule la tabla ANOVA completa y $\\hat{\\eta}_A^2$.',
        'Decida frente a $F_{\\text{tablas}}(1,18; 0{,}05) \\approx 4{,}41$ e interprete con cautela.'
      ],
      steps: [
        {
          title: 'Paso 1 · Sumas de cuadrados',
          html: '<p>$\\sum Y = 280$, $SC_{\\bar{Y}} = 280^2/20 = 3920$; $SC_{\\text{total}} = 4496 - 3920 = \\mathbf{576}$.</p><p>$SC_A = (110^2/10 + 170^2/10) - 3920 = (1210 + 2890) - 3920 = \\mathbf{180}$; $SC_{\\text{error}} = 576 - 180 = \\mathbf{396}$.</p>'
        },
        {
          title: 'Paso 2 · Medias cuadráticas, F y η²',
          html: '<p>$gl_A = 1$, $gl_{\\text{error}} = 18$; $MC_A = 180$, $MC_{\\text{error}} = 396/18 = 22$; $F = 180/22 = \\mathbf{8{,}18}$; $\\hat{\\eta}_A^2 = 180/576 = \\mathbf{0{,}31}$.</p>'
        },
        {
          title: 'Solución final e interpretación',
          isFinal: true,
          html: '<p>Como $8{,}18 > 4{,}41$ ($p \\approx 0{,}01$), <strong>se rechaza $H_0$</strong>: el estilo impositivo fue más eficaz ($17$ vs. $11$, $\\hat{\\eta}^2=0{,}31$) en este contexto concreto de distracción, pero sin que ello justifique recomendarlo siempre a largo plazo.</p>'
        }
      ]
    },
    {
      id: 't3-sup4',
      code: 'Supuesto 4',
      category: 'Atención y tensión muscular',
      title: 'ANOVA del Supuesto 4: La atención y la tensión muscular (Delay y Pichot, 1976)',
      statementHtml: '<p>30 sujetos descifran jeroglíficos asignados al azar a $a_1$ Tranquilidad ($n=15$, $T_1 = 345$, $\\bar{Y}_1 = 23$) o $a_2$ Ruidos ($n=15$, $T_2 = 405$, $\\bar{Y}_2 = 27$). Dato: $\\sum Y^2 = 19610$.</p>',
      questions: [
        'Calcule $SC_{\\text{total}}$, $SC_A$, $SC_{\\text{error}}$, $F$ y $\\hat{\\eta}_A^2$.',
        'Decida frente a $F_{\\text{tablas}}(1,28; 0{,}05) \\approx 4{,}20$ y comente la prudencia interpretativa.'
      ],
      steps: [
        {
          title: 'Paso 1 · Sumas de cuadrados',
          html: '<p>$\\sum Y = 750$, $SC_{\\bar{Y}} = 750^2/30 = 18750$; $SC_{\\text{total}} = 19610 - 18750 = \\mathbf{860}$.</p><p>$SC_A = (345^2/15 + 405^2/15) - 18750 = (7935 + 10935) - 18750 = \\mathbf{120}$; $SC_{\\text{error}} = 860 - 120 = \\mathbf{740}$.</p>'
        },
        {
          title: 'Paso 2 · Medias cuadráticas, F y η²',
          html: '<p>$gl_A = 1$, $gl_{\\text{error}} = 28$; $MC_A = 120$, $MC_{\\text{error}} = 740/28 = 26{,}43$; $F = 120/26{,}43 = \\mathbf{4{,}54}$; $\\hat{\\eta}_A^2 = 120/860 = \\mathbf{0{,}14}$.</p>'
        },
        {
          title: 'Solución final e interpretación',
          isFinal: true,
          html: '<p>Como $4{,}54 > 4{,}20$ ($p \\approx 0{,}04$), <strong>se rechaza $H_0$</strong> por un margen estrecho (con $\\alpha = 0{,}01$ no sería significativo). El grupo con ruidos mostró mayor tensión muscular ($27$ vs. $23$, $\\hat{\\eta}^2=0{,}14$).</p>'
        }
      ]
    }
  ],

  quiz: [
    {
      id: 't3-q1',
      tag: 'Sintaxis SPSS',
      stem: 'En la sintaxis de la Práctica 1, ¿para qué se añade la suborden <code>/POWER F(.05)</code> dentro del comando <code>MANOVA</code>?',
      correctIndex: 0,
      options: [
        { text: 'Para pedir a SPSS la potencia observada de la prueba F fijando α = 0,05.', explanation: 'Correcto: esa es precisamente la razón principal por la que se usa MANOVA en esta práctica junto con /OMEANS.' },
        { text: 'Para fijar la corrección de Bonferroni en comparaciones múltiples.', explanation: 'Incorrecto: los supuestos de esta práctica solo tienen 2 niveles y /POWER no aplica Bonferroni.' },
        { text: 'Para eliminar los valores atípicos con probabilidad inferior al 5%.', explanation: 'Incorrecto: /POWER calcula potencia estadística observada, no filtra casos.' },
        { text: 'Para cambiar el término de error de WITHIN+RESIDUAL a efecto aleatorio.', explanation: 'Incorrecto: el término de error lo fija la suborden /ERROR=WITHIN+RESIDUAL.' }
      ]
    },
    {
      id: 't3-q2',
      tag: 'Sintaxis SPSS',
      stem: '¿Qué solicita exactamente la suborden <code>/OMEANS VARIABLES(y)</code> en el comando <code>MANOVA</code> de la Práctica 1?',
      correctIndex: 2,
      options: [
        { text: 'Las medias ajustadas por una covariable.', explanation: 'Incorrecto: en ANCOVA las medias ajustadas se piden con /PMEANS, no con /OMEANS.' },
        { text: 'La matriz de correlaciones entre variables dependientes.', explanation: 'Incorrecto: aquí solo hay una VD y /OMEANS no pide correlaciones.' },
        { text: 'Las medias observadas (y desviaciones típicas) de la variable dependiente en cada grupo del factor.', explanation: 'Correcto: OMEANS (Observed Means) muestra la tabla de medias observadas por condición.' },
        { text: 'Los valores críticos de la tabla F.', explanation: 'Incorrecto: SPSS devuelve el valor p exacto (Sig.), no tablas de valores críticos.' }
      ]
    },
    {
      id: 't3-q3',
      tag: 'Diseño unifactorial (a=2)',
      stem: '¿Por qué al rechazar $H_0$ en cualquiera de los 4 supuestos de la Práctica 1 NO hace falta aplicar pruebas post hoc como Tukey o Bonferroni?',
      correctIndex: 1,
      options: [
        { text: 'Porque el procedimiento MANOVA nunca admite pruebas post hoc.', explanation: 'Incorrecto: sí existen contrastes en MANOVA; el motivo está en el número de condiciones.' },
        { text: 'Porque el factor A solo tiene dos niveles ($a = 2$), de modo que rechazar $H_0$ ya indica directamente qué media es mayor.', explanation: 'Correcto: con solo dos grupos, la diferencia significativa solo puede estar entre esos dos grupos; las comparaciones múltiples se necesitan cuando $a > 2$ (Tema 4).' },
        { text: 'Porque las varianzas descriptivas son iguales en los 4 supuestos.', explanation: 'Incorrecto: la necesidad de comparaciones múltiples depende de tener más de dos condiciones, no de la igualdad de varianzas.' },
        { text: 'Porque el tamaño del efecto $\\hat{\\eta}^2$ sustituye siempre a los contrastes específicos.', explanation: 'Incorrecto: $\\hat{\\eta}^2$ mide magnitud global, no señala qué pares de medias difieren cuando hay 3 o más grupos.' }
      ]
    },
    {
      id: 't3-q4',
      tag: 'Decisión estadística',
      stem: 'En la salida de SPSS de la Práctica 1 aparece <code>Sig. = 0,042</code> con $\\alpha = 0{,}05$. ¿Qué decisión corresponde y cuál sería si $\\alpha = 0{,}01$?',
      correctIndex: 3,
      options: [
        { text: 'Se mantiene $H_0$ tanto con $\\alpha = 0{,}05$ como con $\\alpha = 0{,}01$.', explanation: 'Incorrecto: $0{,}042 < 0{,}05$, por lo que con $\\alpha = 0{,}05$ sí se rechaza $H_0$.' },
        { text: 'Se rechaza $H_0$ con ambos niveles de significación.', explanation: 'Incorrecto: $0{,}042$ es mayor que $0{,}01$, por lo que con $\\alpha = 0{,}01$ no se rechaza $H_0$.' },
        { text: 'Se mantiene $H_0$ con $\\alpha = 0{,}05$ y se rechaza con $\\alpha = 0{,}01$.', explanation: 'Incorrecto: la regla es rechazar cuando $p < \\alpha$, justo al revés.' },
        { text: 'Se rechaza $H_0$ con $\\alpha = 0{,}05$, pero no se rechaza con $\\alpha = 0{,}01$ (caso ajustado como el Supuesto 4).', explanation: 'Correcto: $0{,}042 < 0{,}05$ (rechaza $H_0$), pero $0{,}042 \\ge 0{,}01$ (se mantiene $H_0$), lo que aconseja prudencia interpretativa.' }
      ]
    },
    {
      id: 't3-q5',
      tag: 'Supuesto 1',
      stem: 'En el Supuesto 1 (Sincronía menstrual), la media del grupo Placebo fue 8 días de discrepancia y la del grupo Olor fue 4 días ($F = 9{,}60$, $p \\approx 0{,}02$). ¿Qué concluye esto respecto a la hipótesis?',
      correctIndex: 0,
      options: [
        { text: 'Apoya la hipótesis: una menor discrepancia en días significa mayor sincronía menstrual en el grupo expuesto al olor.', explanation: 'Correcto: la VD mide discrepancia en el inicio del ciclo; menos días de diferencia equivale a mayor sincronía.' },
        { text: 'Refuta la hipótesis porque el grupo Olor obtuvo una media numérica más baja que Placebo.', explanation: 'Incorrecto: aquí una puntuación más baja en discrepancia indica precisamente mayor sincronía.' },
        { text: 'No permite concluir nada porque $F = 9{,}60$ es menor que el tamaño de muestra.', explanation: 'Incorrecto: $F$ se compara con $F_{\\text{tablas}}(1,6; 0{,}05) = 5{,}99$, no con $N$.' },
        { text: 'Indica que el olor no explica más del 10% de la varianza.', explanation: 'Incorrecto: en este supuesto $\\hat{\\eta}_A^2 = 32/52 = 0{,}62$ (62% de varianza explicada).' }
      ]
    }
  ],

  glossary: [
    { term: 'Procedimiento MANOVA (SPSS)', definition: 'Sintaxis clásica de SPSS utilizada en la Práctica 1 para ejecutar el ANOVA unifactorial obteniendo a la vez medias (/OMEANS) y potencia observada (/POWER).' },
    { term: '<code>/ERROR=WITHIN+RESIDUAL</code>', definition: 'Suborden de MANOVA que fija el término de error combinando la variabilidad intragrupo y residual (equivale al error habitual del ANOVA unifactorial).' },
    { term: '<code>/POWER F(.05)</code>', definition: 'Suborden de MANOVA que solicita la potencia estadística observada de la prueba F con $\\alpha = 0{,}05$.' },
    { term: '<code>/OMEANS VARIABLES(y)</code>', definition: 'Suborden de MANOVA que muestra las medias observadas y desviaciones típicas de la VD en cada condición.' },
    { term: 'Valor $p$ (<code>Sig.</code> en SPSS)', definition: 'Probabilidad de obtener una $F$ tan grande o mayor que la observada si $H_0$ fuese cierta. Si $p < \\alpha$, se rechaza $H_0$.' }
  ]
};
