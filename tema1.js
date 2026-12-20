window.DISENOS_APP = window.DISENOS_APP || {};
window.DISENOS_APP.TOPICS = window.DISENOS_APP.TOPICS || {};

window.DISENOS_APP.TOPICS.tema1 = {
  id: 'tema1',
  code: 'TEMA 1',
  subtitle: 'Bases y diseño unifactorial',
  title: 'Parametrización de los datos según el modelo teórico',
  intro: 'Cómo se traduce una hipótesis científica a una ecuación estructural manipulable, cómo se estiman los parámetros del modelo unifactorial (μ y α) y cómo se cuantifica el ajuste a los datos mediante grados de libertad, sumas de cuadrados y eta cuadrado (η²).',

  etaLabScenarios: [
    { label: '1º', m1: 11, m2: 11, a1: 0, a2: 0, scA: 0, scE: 200, eta: 0.000 },
    { label: '2º', m1: 10, m2: 12, a1: -1, a2: 1, scA: 8, scE: 192, eta: 0.040 },
    { label: '3º', m1: 9, m2: 13, a1: -2, a2: 2, scA: 32, scE: 168, eta: 0.160 },
    { label: '4º', m1: 8, m2: 14, a1: -3, a2: 3, scA: 72, scE: 128, eta: 0.360 },
    { label: '5º', m1: 7, m2: 15, a1: -4, a2: 4, scA: 128, scE: 72, eta: 0.640 },
    { label: '6º', m1: 6, m2: 16, a1: -5, a2: 5, scA: 200, scE: 0, eta: 1.000 }
  ],

  /* ========================================================================
     SECCIONES DE TEORÍA
     ======================================================================== */
  sections: [
    {
      id: 'modelo-diseno',
      title: 'Modelo del diseño',
      blocks: [
        {
          type: 'paragraph',
          html: 'La cuestión central de este tema es: <strong>¿cómo se contrasta la hipótesis o el modelo teórico que ha suscitado la investigación con los datos recogidos?</strong> y <strong>¿cómo se comprueba si los datos confirman esa hipótesis?</strong>'
        },
        {
          type: 'callout',
          variant: 'definition',
          label: 'Concepto clave · Principio de determinación',
          html: '<p>Cualquier fenómeno está definido por un número finito de hechos: los valores de una variable dependen de los que tomen el resto de variables con las que está relacionada. Se expresa como $Y = f(\\xi)$, donde $Y$ es la variable dependiente y $\\xi$ representa todas las variables relacionadas con ella.</p>'
        },
        {
          type: 'paragraph',
          html: 'En la práctica es imposible medir todas las variables relacionadas con la variable dependiente ($\\xi_1, \\xi_2, \\xi_3, \\dots$). Por eso, la metodología experimental organiza las observaciones seleccionando una o varias <strong>variables independientes</strong> para manipularlas y controlando el resto como <strong>variables extrañas</strong>.'
        },
        {
          type: 'table',
          headers: ['Tipo de variable', 'Papel en la metodología experimental'],
          rows: [
            ['<strong>Variable independiente (VI)</strong>', 'Se <strong>manipula (cambia)</strong> deliberadamente: es la causa que se pone a prueba.'],
            ['<strong>Variable dependiente (VD)</strong>', 'Se <strong>mide</strong>: es el efecto o resultado que se observa.'],
            ['<strong>Variables extrañas</strong>', 'Se <strong>controlan</strong>: guardan relación con la VD y, si no se mantienen constantes o se aleatorizan, pasan a formar parte del error del diseño.'],
            ['<strong>Variables irrelevantes</strong>', 'Se <strong>ignoran</strong>: no guardan relación alguna con la VD.']
          ],
          caption: 'Tabla 1.1. Clasificación de las variables según su función en el diseño experimental.'
        },
        {
          type: 'formula',
          label: 'Ecuación estructural general del modelo',
          math: '$$Y = f(X) + e$$',
          caption: '$Y$: variable dependiente observada · $X$: variable independiente (componente primario) · $e$: error (componente estocástico formado por las variables extrañas no controladas).'
        },
        {
          type: 'subheading',
          text: 'Diseño unifactorial: puntuaciones directas y de diferencia'
        },
        {
          type: 'paragraph',
          html: 'El <strong>diseño unifactorial</strong> es el diseño experimental más sencillo: consta de una única variable independiente (llamada <em>factor $A$</em>), con dos o más condiciones experimentales ($a_1, a_2, \\dots$), y una variable dependiente ($Y$).'
        },
        {
          type: 'formula',
          label: 'Ecuación estructural del diseño unifactorial',
          math: '$$\\text{Puntuaciones directas: } Y = \\bar{Y} + A + E \\qquad\\qquad \\text{Puntuaciones de diferencia: } y = \\hat{\\alpha} + e$$',
          caption: 'En puntuaciones directas, la VD ($Y$) equivale a la media general ($\\bar{Y}$) más el efecto de la VI ($A$) más el error ($E$). Al restar $\\bar{Y}$ pasamos a puntuaciones de diferencia ($y = Y - \\bar{Y}$), un simple cambio de escala que conserva toda la información.'
        },
        {
          type: 'callout',
          variant: 'example',
          label: 'Ejemplo guía del tema · Frustración y agresión (Lagerspetz y Nurmi, 1964)',
          html: `
            <p><strong>Objetivo:</strong> comprobar que la frustración produce agresión.<br/>
            <strong>Hipótesis:</strong> a mayor frustración, mayor agresión se producirá.<br/>
            <strong>Procedimiento:</strong> se entrena a 8 ratones para recorrer una pista recibiendo comida al final. Después, aleatoriamente, la mitad reciben comida ($a_1$, frustración baja) y la otra mitad no ($a_2$, frustración alta); todos encuentran a otro ratón al final y se mide su agresión ($Y$).</p>
          `
        },
        {
          type: 'table',
          headers: ['Condición del Factor A (Frustración)', 'Manipulación', 'Observaciones en Y (Agresión)'],
          rows: [
            ['$a_1$ Baja', 'Reciben comida', '9, 6, 10, 7'],
            ['$a_2$ Alta', 'No reciben comida', '14, 11, 16, 15']
          ],
          caption: 'Tabla 1.2. Observaciones experimentales del estudio de frustración y agresión ($N = 8$, $a = 2$, $n = 4$).'
        }
      ]
    },
    {
      id: 'parametrizacion',
      title: 'Parametrización del modelo y grados de libertad',
      blocks: [
        {
          type: 'callout',
          variant: 'definition',
          label: 'Concepto clave · ¿Qué es un parámetro y qué significa parametrizar?',
          html: `
            <ul class="clean-list">
              <li><strong>Perspectiva semántica (María Moliner, 1990):</strong> dato que permanece fijo en el planteamiento de una cuestión y la caracteriza. Del griego <em>pará</em> («más allá») y latín <em>metrum</em> («medida»): <em>«más allá de las medidas»</em>.</li>
              <li><strong>Perspectiva algebraica:</strong> transformar los datos del experimento en otros algebraicamente equivalentes que permitan contrastar la hipótesis estadísticamente.</li>
              <li><strong>Perspectiva de la investigación:</strong> estimar qué parte de la VD se debe a la manipulación de la VI, atribuyendo el resto a las variables extrañas.</li>
            </ul>
          `
        },
        {
          type: 'subheading',
          text: '1. Primer parámetro: la media general (μ, estimada por Ȳ)'
        },
        {
          type: 'paragraph',
          html: 'Desde la perspectiva de la investigación, $\\mu$ estima el efecto asociado a la <strong>«situacionalidad»</strong> propia del planteamiento experimental: cómo se ha manipulado la VI, cómo se ha medido la VD y cuánto tiempo actúa la VI sobre la VD. Recoge lo común a toda la muestra, con independencia de la condición.'
        },
        {
          type: 'formula',
          label: 'Estimación muestral de μ y puntuaciones de diferencia',
          math: '$$\\bar{Y} = \\frac{\\sum_{j=1}^{N} Y_j}{N} \\qquad\\qquad y_j = Y_j - \\bar{Y}$$',
          caption: 'En el ejemplo frustración-agresión: $\\bar{Y} = (9+6+10+7+14+11+16+15)/8 = 88/8 = 11$.'
        },
        {
          type: 'table',
          headers: ['Concepto', 'Estadístico', 'Parámetro'],
          rows: [
            ['<strong>Definición</strong>', 'Cantidad calculada con las observaciones de un experimento concreto ($N$ finito).', 'Cantidad calculada con todas las observaciones de todos los experimentos posibles ($N = \\infty$).'],
            ['<strong>En el ejemplo</strong>', '$\\bar{Y} = 11$, $N = 8$', '$\\mu = ?$, $N = \\infty$ (se aproxima mediante $\\mu \\approx \\bar{Y}$)']
          ],
          caption: 'Tabla 1.3. Diferencia entre estadístico (muestral) y parámetro (poblacional).'
        },
        {
          type: 'subheading',
          text: '2. Segundo parámetro: el efecto de cada condición (α)'
        },
        {
          type: 'paragraph',
          html: 'Determina el efecto que ha tenido la manipulación de la VI sobre la VD. Indica cuánto se aleja la media de cada condición experimental respecto de la media general. Un efecto positivo indica que esa condición eleva la VD por encima del promedio; uno negativo, que la reduce.'
        },
        {
          type: 'formula',
          label: 'Efecto estimado de la condición i',
          math: '$$\\hat{\\alpha}_i = \\bar{Y}_{a_i} - \\bar{Y}$$',
          caption: 'En el ejemplo: $\\bar{Y}_{a_1} = 32/4 = 8 \\Rightarrow \\hat{\\alpha}_1 = 8 - 11 = -3$; $\\bar{Y}_{a_2} = 56/4 = 14 \\Rightarrow \\hat{\\alpha}_2 = 14 - 11 = +3$. Como $\\bar{Y}_{a_1} (8) < \\bar{Y}_{a_2} (14)$, los datos van en el sentido de la hipótesis.'
        },
        {
          type: 'subheading',
          text: '3. Formulación del modelo: pronóstico (Ŷ) y error (e)'
        },
        {
          type: 'formula',
          label: 'Pronóstico del modelo y error residual',
          math: '$$\\hat{Y}_i = \\bar{Y} + \\hat{\\alpha}_i \\quad (\\text{en diferencia: } \\hat{y}_i = \\hat{\\alpha}_i) \\qquad\\qquad e_j = Y_j - \\hat{Y}_i$$',
          caption: 'El error $e_j$ es lo que el modelo no logra explicar: la <strong>REALIDAD</strong> ($Y_j$) menos lo que <strong>SE SUPONE</strong> según el modelo ($\\hat{Y}_i$).'
        },
        {
          type: 'table',
          headers: ['N', 'a', 'Y', 'Ȳ', 'y', 'A (α̂)', 'Ŷ', 'E (e)'],
          numericCols: [0, 1, 2, 3, 4, 5, 6, 7],
          rows: [
            ['1', '1', '9', '11', '-2', '-3', '8', '1'],
            ['2', '1', '6', '11', '-5', '-3', '8', '-2'],
            ['3', '1', '10', '11', '-1', '-3', '8', '2'],
            ['4', '1', '7', '11', '-4', '-3', '8', '-1'],
            ['5', '2', '14', '11', '3', '3', '14', '0'],
            ['6', '2', '11', '11', '0', '3', '14', '-3'],
            ['7', '2', '16', '11', '5', '3', '14', '2'],
            ['8', '2', '15', '11', '4', '3', '14', '1'],
            { summary: true, cells: ['SC', '', '1064', '968', '96', '72', '1040', '24'] },
            { summary: true, cells: ['gl', '', '8', '1', '7', '1', '2', '6'] }
          ],
          caption: 'Tabla 1.4. Ecuación estructural completa del ejemplo frustración-agresión, con sumas de cuadrados (SC) y grados de libertad (gl).'
        },
        {
          type: 'subheading',
          text: '4. Grados de libertad (gl)'
        },
        {
          type: 'callout',
          variant: 'definition',
          label: 'Concepto clave · Grados de libertad (gl)',
          html: '<p>Son la cantidad de datos independientes que hace falta conocer para poder completar una columna entera de la ecuación estructural, sabiendo ya sus totales o medias. Por ejemplo, si conocemos la media de una condición y $n-1$ puntuaciones, la puntuación restante queda determinada automáticamente.</p>'
        },
        {
          type: 'formula',
          label: 'Fórmulas de grados de libertad en el diseño unifactorial',
          math: '$$gl_{\\text{datos}} = N \\quad|\\quad gl_{\\bar{Y}} = 1 \\quad|\\quad gl_{\\text{total}} = N - 1 \\quad|\\quad gl_A = a - 1 \\quad|\\quad gl_{\\text{error}} = N - a$$',
          caption: 'Además, los grados de libertad del pronóstico suman los de la media y el factor: $gl_{\\hat{Y}} = gl_{\\bar{Y}} + gl_A = 1 + (a - 1) = a$.'
        },
        {
          type: 'callout',
          variant: 'rule',
          label: 'Regla de comprobación · Principio de aditividad de los gl',
          html: '<p>Igual que las puntuaciones de diferencia cumplen $y_j = \\hat{\\alpha}_i + e_j$, sus grados de libertad se suman exactamente: $$gl_{\\text{total}} = gl_A + gl_{\\text{error}}$$ En el ejemplo: $7 = 1 + 6$. Si en un ejercicio esta suma no cuadra, hay un error de cálculo. En el Tema 2, $gl_A$ y $gl_{\\text{error}}$ serán el numerador y denominador del estadístico $F$.</p>'
        }
      ]
    },
    {
      id: 'ajuste-efecto',
      title: 'Ajuste del modelo a los datos: sumas de cuadrados y tamaño del efecto',
      blocks: [
        {
          type: 'paragraph',
          html: 'La razón última del modelo es expresar la hipótesis en términos mensurables. Para resumir la variación de cada fuente sin que las desviaciones positivas y negativas se cancelen (su suma simple siempre daría $0$), elevamos al cuadrado las puntuaciones de diferencia y las sumamos: así obtenemos las <strong>Sumas de Cuadrados (SC)</strong>.'
        },
        {
          type: 'subheading',
          text: 'Fórmulas de las Sumas de Cuadrados (SC)'
        },
        {
          type: 'formula',
          label: 'SC del factor A (entre grupos): matricial, por efectos y por sumas/medias',
          math: '$$SC_A = \\mathbf{A}\'\\mathbf{A} = \\sum_{i=1}^{a} n_i \\hat{\\alpha}_i^2 = \\sum_{i=1}^{a} \\frac{(\\sum Y_{a_i})^2}{n_i} - \\frac{(\\sum Y)^2}{N}$$',
          caption: 'Si todas las condiciones tienen el mismo tamaño muestral ($n_1 = n_2 = \\dots = n$), la fórmula de efectos se simplifica a $SC_A = n \\sum \\hat{\\alpha}_i^2$. En el ejemplo: $SC_A = 4(-3)^2 + 4(3)^2 = 36 + 36 = 72$.'
        },
        {
          type: 'formula',
          label: 'SC total y SC del error (intragrupo)',
          math: '$$SC_{\\text{total}} = \\mathbf{y}\'\\mathbf{y} = \\sum Y^2 - \\frac{(\\sum Y)^2}{N} \\qquad\\qquad SC_{\\text{error}} = \\sum_{i=1}^{a} n_i s_i^2 \\quad \\left(s_i^2 = \\frac{SC_i}{n_i}\\right)$$',
          caption: 'Se cumple el principio de aditividad de las SC: $SC_{\\text{total}} = SC_A + SC_{\\text{error}}$. En el ejemplo: $96 = 72 + 24$.'
        },
        {
          type: 'callout',
          variant: 'warning',
          label: 'Atención de examen · Varianza descriptiva en este curso (s² = SC / n)',
          html: '<p>En esta asignatura, la varianza de una condición usada para reconstruir $SC_{\\text{error}}$ se calcula dividiendo entre $n$ ($s_i^2 = SC_i / n_i$), <strong>no</strong> entre $n-1$. Así, al multiplicar por $n_i$ se recupera directamente la $SC$ de cada grupo: en el ejemplo, $s_1^2 = 10/4 = 2{,}5$ y $s_2^2 = 14/4 = 3{,}5$, luego $SC_{\\text{error}} = 4(2{,}5) + 4(3{,}5) = 10 + 14 = 24$.</p>'
        },
        {
          type: 'subheading',
          text: 'El tamaño del efecto: Eta cuadrado (η²)'
        },
        {
          type: 'formula',
          label: 'Tamaño del efecto (Eta cuadrado)',
          math: '$$\\hat{\\eta}_A^2 = \\frac{SC_A}{SC_{\\text{total}}}$$',
          caption: 'En el ejemplo frustración-agresión: $\\hat{\\eta}_A^2 = 72 / 96 = 0{,}750$. El factor $A$ (frustración) explica el 75% de las diferencias observadas en la agresión.'
        },
        {
          type: 'callout',
          variant: 'rule',
          label: 'Propiedades clave de η²',
          html: `
            <ul class="clean-list">
              <li>Es una <strong>proporción relativizada sin unidades de medida</strong>: permite comparar tamaños del efecto entre estudios distintos.</li>
              <li>En análisis de datos (y regresión) se denomina también $R^2$.</li>
              <li>Su rango va siempre de <strong>0</strong> (el factor $A$ no explica nada) a <strong>1</strong> (el factor $A$ explica el 100% de la variación).</li>
              <li>Aumenta cuanto mayor es la proporción de variación atribuible al factor $A$ respecto al total de variables relacionadas con la VD.</li>
            </ul>
          `
        },
        {
          type: 'eta-lab'
        }
      ]
    }
  ],

  /* ========================================================================
     EJERCICIOS EXPLICADOS PASO A PASO (de 01_001eje.pdf y Apuntes Completos)
     ======================================================================== */
  exercises: [
    {
      id: 'ej-1-1',
      code: 'Ejercicio 1.1',
      category: 'Reconstrucción desde efecto y errores',
      title: 'Reconstruir la ecuación estructural a partir de α̂₁, Ȳ y errores parciales',
      statementHtml: `
        <p>Se ha aplicado un diseño unifactorial con <strong>dos condiciones experimentales</strong> ($a = 2$) y <strong>cuatro observaciones por condición</strong> ($n = 4$, $N = 8$), obteniendo los siguientes resultados parciales:</p>
        <p style="font-family:var(--font-mono);font-size:13.5px;margin-top:8px;">
          $\\hat{\\alpha}_1 = -3$, &nbsp; $\\bar{Y} = 15$, &nbsp; $e_1 = 4$, &nbsp; $e_2 = -3$, &nbsp; $e_3 = 3$, &nbsp; $e_5 = 3$, &nbsp; $e_6 = -2$, &nbsp; $e_8 = -3$
        </p>
      `,
      questions: [
        '¿Cuál ha sido la puntuación de la observación octava ($Y_8$)?',
        '¿Cuál es la media de la segunda condición experimental ($\\bar{Y}_{a_2}$)?',
        '¿Cuál es el valor de la suma de cuadrados del error ($SC_{\\text{error}}$)?',
        '¿Y la proporción de varianza explicada ($\\hat{\\eta}_A^2$)?'
      ],
      steps: [
        {
          title: 'Paso 1 · Hallar el efecto de la segunda condición (α̂₂)',
          html: '<p>Como las dos condiciones tienen el mismo número de observaciones ($n_1 = n_2 = 4$), los efectos ponderados siempre suman $0$: $n_1 \\hat{\\alpha}_1 + n_2 \\hat{\\alpha}_2 = 0$.</p><p>Por tanto: $$\\hat{\\alpha}_2 = -\\hat{\\alpha}_1 = -(-3) = +3$$</p>'
        },
        {
          title: 'Paso 2 · Calcular las medias (pronósticos) de cada condición',
          html: '<p>Aplicamos $\\hat{Y}_i = \\bar{Y} + \\hat{\\alpha}_i$:</p><ul class="clean-list"><li>Condición 1: $\\bar{Y}_{a_1} = \\hat{Y}_{a_1} = 15 + (-3) = 12$</li><li>Condición 2: $\\bar{Y}_{a_2} = \\hat{Y}_{a_2} = 15 + 3 = \\mathbf{18}$</li></ul>'
        },
        {
          title: 'Paso 3 · Deducir los errores que faltan (e₄ y e₇)',
          html: '<p>Dentro de cada condición experimental, los errores siempre suman $0$:</p><ul class="clean-list"><li>Condición 1: $4 + (-3) + 3 + e_4 = 0 \\Rightarrow 4 + e_4 = 0 \\Rightarrow \\mathbf{e_4 = -4}$</li><li>Condición 2: $3 + (-2) + e_7 + (-3) = 0 \\Rightarrow -2 + e_7 = 0 \\Rightarrow \\mathbf{e_7 = +2}$</li></ul>'
        },
        {
          title: 'Paso 4 · Reconstruir las puntuaciones directas (Y = Ŷ + e)',
          html: '<p>Sumamos el pronóstico de cada condición más el error de cada sujeto:</p><ul class="clean-list"><li>Condición 1 ($\\hat{Y}=12$): $Y_1=16,\\ Y_2=9,\\ Y_3=15,\\ Y_4=8$</li><li>Condición 2 ($\\hat{Y}=18$): $Y_5=21,\\ Y_6=16,\\ Y_7=20,\\ \\mathbf{Y_8 = 18 + (-3) = 15}$</li></ul>'
        },
        {
          title: 'Paso 5 · Calcular $SC_{\\text{error}}$, $SC_A$, $SC_{\\text{total}}$ y $\\hat{\\eta}_A^2$',
          html: '<p>Elevamos al cuadrado y sumamos:</p><ul class="clean-list"><li>$SC_{\\text{error}} = 4^2 + (-3)^2 + 3^2 + (-4)^2 + 3^2 + (-2)^2 + 2^2 + (-3)^2 = 16+9+9+16+9+4+4+9 = \\mathbf{76}$</li><li>$SC_A = n(\\hat{\\alpha}_1^2 + \\hat{\\alpha}_2^2) = 4[(-3)^2 + 3^2] = 4(18) = \\mathbf{72}$</li><li>$SC_{\\text{total}} = SC_A + SC_{\\text{error}} = 72 + 76 = \\mathbf{148}$</li><li>$\\hat{\\eta}_A^2 = \\dfrac{SC_A}{SC_{\\text{total}}} = \\dfrac{72}{148} = \\mathbf{0{,}486}$</li></ul>'
        },
        {
          title: 'Solución final comprobada',
          isFinal: true,
          html: '<p><strong>a)</strong> $Y_8 = 15$ &nbsp;|&nbsp; <strong>b)</strong> $\\bar{Y}_{a_2} = 18$ &nbsp;|&nbsp; <strong>c)</strong> $SC_{\\text{error}} = 76$ &nbsp;|&nbsp; <strong>d)</strong> $\\hat{\\eta}_A^2 = 0{,}486$ (48,6% de varianza explicada).</p>'
        }
      ]
    },
    {
      id: 'ej-2-1',
      code: 'Ejercicio 2.1',
      category: 'Reconstrucción desde puntuaciones de diferencia',
      title: 'Reconstruir la ecuación estructural a partir de las puntuaciones de diferencia (y)',
      statementHtml: `
        <p>En un diseño unifactorial ($a = 2$, $n = 4$ por condición) se conocen la media general y siete de las ocho puntuaciones de diferencia:</p>
        <p style="font-family:var(--font-mono);font-size:13.5px;margin-top:8px;">
          $\\bar{Y} = 18$, &nbsp; $y_1 = 1$, &nbsp; $y_2 = -5$, &nbsp; $y_3 = 0$, &nbsp; $y_5 = -2$, &nbsp; $y_6 = 6$, &nbsp; $y_7 = 7$, &nbsp; $y_8 = 1$ &nbsp; (falta $y_4$)
        </p>
      `,
      questions: [
        '¿Cuál ha sido la puntuación directa de la observación cuarta ($Y_4$)?',
        '¿Cuál es la media de la primera condición experimental ($\\bar{Y}_{a_1}$)?',
        '¿Cuál es el valor de la suma de cuadrados del error ($SC_{\\text{error}}$)?',
        '¿Y la proporción de varianza explicada ($\\hat{\\eta}_A^2$)?'
      ],
      steps: [
        {
          title: 'Paso 1 · Hallar la puntuación de diferencia que falta (y₄)',
          html: '<p>La suma de todas las puntuaciones de diferencia respecto a la media general es siempre exactamente $0$ ($\\sum y_j = 0$):</p><p>$$1 + (-5) + 0 + y_4 + (-2) + 6 + 7 + 1 = 0 \\Rightarrow 8 + y_4 = 0 \\Rightarrow \\mathbf{y_4 = -8}$$</p>'
        },
        {
          title: 'Paso 2 · Obtener el efecto de cada condición (α̂₁ y α̂₂)',
          html: '<p>El efecto de una condición equivale exactamente al promedio de las puntuaciones de diferencia $y$ de esa condición:</p><ul class="clean-list"><li>Condición 1 ($1, -5, 0, -8$): $\\hat{\\alpha}_1 = \\dfrac{1 - 5 + 0 - 8}{4} = \\dfrac{-12}{4} = \\mathbf{-3}$</li><li>Condición 2 ($-2, 6, 7, 1$): $\\hat{\\alpha}_2 = \\dfrac{-2 + 6 + 7 + 1}{4} = \\dfrac{12}{4} = \\mathbf{+3}$</li></ul>'
        },
        {
          title: 'Paso 3 · Calcular errores (e = y − α̂), puntuación directa Y₄ y media de a₁',
          html: '<p>Restamos $\\hat{\\alpha}_i$ a cada puntuación de diferencia ($e_j = y_j - \\hat{\\alpha}_i$):</p><ul class="clean-list"><li>Errores condición 1 ($\\hat{\\alpha}_1 = -3$): $1-(-3)=4$, $-5-(-3)=-2$, $0-(-3)=3$, $-8-(-3)=-5$ (suman $0$).</li><li>Errores condición 2 ($\\hat{\\alpha}_2 = 3$): $-2-3=-5$, $6-3=3$, $7-3=4$, $1-3=-2$ (suman $0$).</li><li>Puntuación directa 4ª: $Y_4 = y_4 + \\bar{Y} = -8 + 18 = \\mathbf{10}$.</li><li>Media de la condición 1: $\\bar{Y}_{a_1} = \\bar{Y} + \\hat{\\alpha}_1 = 18 - 3 = \\mathbf{15}$.</li></ul>'
        },
        {
          title: 'Paso 4 · Calcular $SC_{\\text{error}}$, $SC_A$, $SC_{\\text{total}}$ y $\\hat{\\eta}_A^2$',
          html: '<ul class="clean-list"><li>$SC_{\\text{error}} = 4^2+(-2)^2+3^2+(-5)^2+(-5)^2+3^2+4^2+(-2)^2 = 16+4+9+25+25+9+16+4 = \\mathbf{108}$</li><li>$SC_A = 4(-3)^2 + 4(3)^2 = \\mathbf{72}$</li><li>$SC_{\\text{total}} = 72 + 108 = \\mathbf{180}$ (comprobación: $\\sum y_j^2 = 1+25+0+64+4+36+49+1 = 180$ ✓)</li><li>$\\hat{\\eta}_A^2 = \\dfrac{72}{180} = \\mathbf{0{,}400}$</li></ul>'
        },
        {
          title: 'Solución final comprobada',
          isFinal: true,
          html: '<p><strong>a)</strong> $Y_4 = 10$ &nbsp;|&nbsp; <strong>b)</strong> $\\bar{Y}_{a_1} = 15$ &nbsp;|&nbsp; <strong>c)</strong> $SC_{\\text{error}} = 108$ &nbsp;|&nbsp; <strong>d)</strong> $\\hat{\\eta}_A^2 = 0{,}400$ (40% de varianza explicada).</p>'
        }
      ]
    },
    {
      id: 'ej-3-1',
      code: 'Ejercicios 3.1 y 3.2',
      category: 'Grados de libertad',
      title: 'Cálculo y comprobación de grados de libertad de las tres fuentes de variación',
      statementHtml: `
        <p><strong>Ejercicio 3.1:</strong> Se pretende aplicar un diseño unifactorial con $a = 4$ condiciones experimentales y $n = 19$ observaciones por condición. Calcule los grados de libertad de las tres fuentes de variación.</p>
        <p style="margin-top:8px;"><strong>Ejercicio 3.2:</strong> Repita el cálculo para una variable independiente con $a = 5$ condiciones y $n = 83$ observaciones por condición.</p>
      `,
      questions: [],
      steps: [
        {
          title: 'Paso 1 · Resolver el Ejercicio 3.1 (a = 4, n = 19)',
          html: '<p>Primero hallamos el total de observaciones: $N = a \\cdot n = 4 \\cdot 19 = 76$.</p><ul class="clean-list"><li>$gl_{\\text{total}} = N - 1 = 76 - 1 = \\mathbf{75}$</li><li>$gl_A = a - 1 = 4 - 1 = \\mathbf{3}$</li><li>$gl_{\\text{error}} = N - a = 76 - 4 = \\mathbf{72}$</li></ul><p><strong>Comprobación (aditividad):</strong> $gl_A + gl_{\\text{error}} = 3 + 72 = 75 = gl_{\\text{total}}$ ✓</p>'
        },
        {
          title: 'Paso 2 · Resolver el Ejercicio 3.2 (a = 5, n = 83)',
          html: '<p>Total de observaciones: $N = a \\cdot n = 5 \\cdot 83 = 415$.</p><ul class="clean-list"><li>$gl_{\\text{total}} = N - 1 = 415 - 1 = \\mathbf{414}$</li><li>$gl_A = a - 1 = 5 - 1 = \\mathbf{4}$</li><li>$gl_{\\text{error}} = N - a = 415 - 5 = \\mathbf{410}$</li></ul><p><strong>Comprobación (aditividad):</strong> $4 + 410 = 414 = gl_{\\text{total}}$ ✓</p>'
        },
        {
          title: 'Nota práctica para completar toda la ecuación estructural',
          isFinal: true,
          html: '<p>Recuerda que además siempre puedes indicar los otros tres grados de libertad de la tabla: $gl_{\\text{datos}} = N$, $gl_{\\bar{Y}} = 1$ y $gl_{\\hat{Y}} = gl_{\\bar{Y}} + gl_A = a$ (en 3.1 serían 76, 1 y 4; en 3.2 serían 415, 1 y 5).</p>'
        }
      ]
    },
    {
      id: 'ej-4-1',
      code: 'Ejercicio 4.1',
      category: 'Fórmulas de sumatorios',
      title: 'Sumas de cuadrados y η² a partir de sumas de cada condición',
      statementHtml: `
        <p>En una investigación se ha aplicado un diseño unifactorial con <strong>tres condiciones experimentales</strong> ($a = 3$) y <strong>siete observaciones por condición</strong> ($n = 7$, $N = 21$). Se sabe que:</p>
        <p style="font-family:var(--font-mono);font-size:13.5px;margin-top:8px;">
          $\\sum Y_{a_1} = 70$, &nbsp; $\\sum Y_{a_2} = 56$, &nbsp; $\\sum Y_{a_3} = 63$, &nbsp; $\\sum Y^2 = 1740$
        </p>
      `,
      questions: [
        'Calcule la suma de cuadrados total ($SC_{\\text{total}}$).',
        '¿Cuál será el valor de la suma de cuadrados entre ($SC_A$)?',
        'Determine la proporción de la varianza explicada ($\\hat{\\eta}_A^2$).'
      ],
      steps: [
        {
          title: 'Paso 1 · Calcular el sumatorio total ($\\sum Y$) y el término de corrección $SC_{\\bar{Y}}$',
          html: '<p>Sumamos los totales de las tres condiciones:</p><p>$$\\sum Y = 70 + 56 + 63 = 189$$</p><p>Calculamos el término de la media general ($SC_{\\bar{Y}} = (\\sum Y)^2 / N$):</p><p>$$\\frac{(\\sum Y)^2}{N} = \\frac{189^2}{21} = \\frac{35721}{21} = \\mathbf{1701}$$</p>'
        },
        {
          title: 'Paso 2 · Calcular $SC_{\\text{total}}$',
          html: '<p>Aplicamos $SC_{\\text{total}} = \\sum Y^2 - \\dfrac{(\\sum Y)^2}{N}$:</p><p>$$SC_{\\text{total}} = 1740 - 1701 = \\mathbf{39}$$</p>'
        },
        {
          title: 'Paso 3 · Calcular $SC_A$ con la fórmula de sumatorios por condición',
          html: '<p>Primero sumamos $(\\sum Y_{a_i})^2 / n_i$ para cada condición:</p><p>$$\\sum_{i=1}^{3} \\frac{(\\sum Y_{a_i})^2}{n_i} = \\frac{70^2}{7} + \\frac{56^2}{7} + \\frac{63^2}{7} = 700 + 448 + 567 = 1715$$</p><p>Restamos el término de corrección:</p><p>$$SC_A = 1715 - 1701 = \\mathbf{14}$$</p>'
        },
        {
          title: 'Paso 4 · Determinar la proporción de varianza explicada (η²)',
          html: '<p>$$\\hat{\\eta}_A^2 = \\frac{SC_A}{SC_{\\text{total}}} = \\frac{14}{39} = \\mathbf{0{,}359}$$</p><p><em>(Extra: si te pidieran $SC_{\\text{error}}$, sale por resta directa: $39 - 14 = 25$.)</em></p>'
        },
        {
          title: 'Solución final comprobada',
          isFinal: true,
          html: '<p><strong>a)</strong> $SC_{\\text{total}} = 39$ &nbsp;|&nbsp; <strong>b)</strong> $SC_A = 14$ &nbsp;|&nbsp; <strong>c)</strong> $\\hat{\\eta}_A^2 = 0{,}359$ (35,9%).</p>'
        }
      ]
    },
    {
      id: 'ej-6-1',
      code: 'Ejercicio 6.1',
      category: 'Datos brutos con calculadora',
      title: 'Medias, varianzas descriptivas, SC y η² a partir de datos brutos',
      statementHtml: `
        <p>En un diseño unifactorial con asignación aleatoria y manipulación ($a = 2$, $n = 10$ por condición, $N = 20$) se obtuvieron las siguientes puntuaciones:</p>
        <ul class="clean-list" style="margin-top:8px;">
          <li><strong>Condición 1:</strong> 25, 28, 18, 27, 16, 26, 20, 16, 23, 21</li>
          <li><strong>Condición 2:</strong> 33, 26, 32, 31, 24, 24, 25, 23, 32, 30</li>
        </ul>
      `,
      questions: [
        'Calcule la media y la varianza descriptiva ($s^2 = SC/n$) de cada condición.',
        'Calcule la suma de cuadrados entre grupos ($SC_A$).',
        'Calcule la suma de cuadrados del error ($SC_{\\text{error}}$).',
        'Calcule el tamaño del efecto mediante eta cuadrado ($\\hat{\\eta}_A^2$).'
      ],
      steps: [
        {
          title: 'Paso 1 · Media y varianza descriptiva de cada condición',
          html: '<ul class="clean-list"><li><strong>Condición 1:</strong> $\\sum Y_{a_1} = 220 \\Rightarrow \\bar{Y}_{a_1} = 220/10 = \\mathbf{22}$. Desviaciones respecto a 22: $3, 6, -4, 5, -6, 4, -2, -6, 1, -1$; suma de cuadrados: $SC_1 = 9+36+16+25+36+16+4+36+1+1 = 180 \\Rightarrow s_1^2 = 180/10 = \\mathbf{18}$.</li><li><strong>Condición 2:</strong> $\\sum Y_{a_2} = 280 \\Rightarrow \\bar{Y}_{a_2} = 280/10 = \\mathbf{28}$. Desviaciones respecto a 28: $5, -2, 4, 3, -4, -4, -3, -5, 4, 2$; suma de cuadrados: $SC_2 = 25+4+16+9+16+16+9+25+16+4 = 140 \\Rightarrow s_2^2 = 140/10 = \\mathbf{14}$.</li></ul>'
        },
        {
          title: 'Paso 2 · Media general y efectos estimados (α̂₁, α̂₂)',
          html: '<p>$$\\bar{Y} = \\frac{220 + 280}{20} = \\frac{500}{20} = 25$$</p><p>$$\\hat{\\alpha}_1 = 22 - 25 = -3 \\qquad\\qquad \\hat{\\alpha}_2 = 28 - 25 = +3$$</p>'
        },
        {
          title: 'Paso 3 · $SC$ entre grupos ($SC_A$) y $SC$ del error ($SC_{\\text{error}}$)',
          html: '<ul class="clean-list"><li>$SC_A = n(\\hat{\\alpha}_1^2 + \\hat{\\alpha}_2^2) = 10 \\cdot (-3)^2 + 10 \\cdot 3^2 = 90 + 90 = \\mathbf{180}$</li><li>$SC_{\\text{error}} = n_1 s_1^2 + n_2 s_2^2 = 10 \\cdot 18 + 10 \\cdot 14 = 180 + 140 = \\mathbf{320}$</li></ul>'
        },
        {
          title: 'Paso 4 · $SC_{\\text{total}}$ y tamaño del efecto ($\\hat{\\eta}_A^2$)',
          html: '<p>$$SC_{\\text{total}} = SC_A + SC_{\\text{error}} = 180 + 320 = 500$$</p><p>$$\\hat{\\eta}_A^2 = \\frac{180}{500} = \\mathbf{0{,}360}$$</p>'
        },
        {
          title: 'Solución final comprobada',
          isFinal: true,
          html: '<p><strong>a)</strong> $\\bar{Y}_{a_1}=22,\\ s_1^2=18$; $\\bar{Y}_{a_2}=28,\\ s_2^2=14$ &nbsp;|&nbsp; <strong>b)</strong> $SC_A = 180$ &nbsp;|&nbsp; <strong>c)</strong> $SC_{\\text{error}} = 320$ &nbsp;|&nbsp; <strong>d)</strong> $\\hat{\\eta}_A^2 = 0{,}360$.</p>'
        }
      ]
    }
  ],

  /* ========================================================================
     TEST INTERACTIVO CON FEEDBACK COMPLETO (ACIERTOS Y FALLOS)
     ======================================================================== */
  quiz: [
    {
      id: 't1-q1',
      tag: 'Modelo del diseño',
      stem: 'En la ecuación estructural general del modelo experimental $Y = f(X) + e$, ¿qué representa el componente estocástico ($e$)?',
      correctIndex: 1,
      options: [
        {
          text: 'El efecto sistemático producido por la manipulación deliberada de la variable independiente.',
          explanation: 'El efecto de la manipulación de la variable independiente corresponde al componente primario $f(X)$, no al término de error $e$.'
        },
        {
          text: 'La influencia conjunta de las variables extrañas no controladas que también afectan a la variable dependiente.',
          explanation: 'Según el principio de determinación $Y = f(\\xi)$, todas las variables relacionadas con $Y$ que no son la VI manipulada y no se controlan pasan a formar parte del componente estocástico o error ($e$).'
        },
        {
          text: 'El conjunto de variables irrelevantes que no guardan relación alguna con la variable dependiente.',
          explanation: 'Las variables irrelevantes simplemente se ignoran porque no se relacionan con la VD; no generan variación en $Y$ ni forman parte del error.'
        },
        {
          text: 'La media general de todas las observaciones recogidas en el experimento.',
          explanation: 'La media general ($\\bar{Y}$) es el estimador del primer parámetro ($\\mu$), que recoge la situacionalidad común del experimento, no el error residual.'
        }
      ]
    },
    {
      id: 't1-q2',
      tag: 'Puntuaciones de diferencia',
      stem: 'Al transformar las puntuaciones directas ($Y_j$) en puntuaciones de diferencia ($y_j = Y_j - \\bar{Y}$), ¿qué ocurre con la información contenida en los datos?',
      correctIndex: 0,
      options: [
        {
          text: 'Se conserva exactamente la misma información, pues solo se ha realizado un cambio de escala restando la media general.',
          explanation: 'Pasar de $Y_j$ a $y_j = Y_j - \\bar{Y}$ es una transformación algebraica equivalente que no pierde ninguna información; simplemente expresa cada dato como distancia respecto a la media general.'
        },
        {
          text: 'Se pierde la variabilidad debida al error, conservando únicamente el efecto del factor A.',
          explanation: 'La puntuación de diferencia sigue conteniendo tanto el efecto como el error ($y_j = \\hat{\\alpha}_i + e_j$); lo único que se ha restado es la constante $\\bar{Y}$.'
        },
        {
          text: 'Se elimina la unidad de medida original y los valores quedan siempre acotados entre 0 y 1.',
          explanation: 'Eso describe a una proporción relativizada como $\\hat{\\eta}^2$, no a las puntuaciones de diferencia, que conservan la unidad de medida original y pueden ser positivas, negativas o cero.'
        },
        {
          text: 'Se altera la magnitud del efecto estimado $\\hat{\\alpha}_i$ de cada condición experimental.',
          explanation: 'El efecto $\\hat{\\alpha}_i = \\bar{Y}_{a_i} - \\bar{Y}$ coincide exactamente con la media de las puntuaciones de diferencia de esa condición, por lo que no se altera.'
        }
      ]
    },
    {
      id: 't1-q3',
      tag: 'Parámetros del modelo',
      stem: 'Desde la perspectiva de la investigación, ¿qué estima el primer parámetro del modelo ($\\mu$, estimado muestralmente por $\\bar{Y}$)?',
      correctIndex: 2,
      options: [
        {
          text: 'La magnitud de la diferencia entre la condición experimental con media más alta y la más baja.',
          explanation: 'Las diferencias entre condiciones respecto al promedio general las estima el segundo parámetro ($\\alpha$), no $\\mu$.'
        },
        {
          text: 'La variabilidad interna existente dentro de cada condición experimental.',
          explanation: 'La variabilidad interna dentro de cada condición corresponde al error ($E$ o $SC_{\\text{error}}$), no a la media general $\\mu$.'
        },
        {
          text: 'El efecto asociado a la «situacionalidad» común del planteamiento experimental (cómo se manipula la VI, cómo se mide la VD y el tiempo de actuación).',
          explanation: '$\\mu$ recoge lo que es común a toda la muestra por el propio planteamiento del experimento, con independencia de la condición concreta en la que esté cada sujeto.'
        },
        {
          text: 'La proporción de varianza explicada por el factor A sobre el total de los datos.',
          explanation: 'La proporción de varianza explicada es el tamaño del efecto $\\hat{\\eta}_A^2 = SC_A / SC_{\\text{total}}$, no el parámetro $\\mu$.'
        }
      ]
    },
    {
      id: 't1-q4',
      tag: 'Estadístico vs. Parámetro',
      stem: '¿Cuál es la diferencia fundamental entre un estadístico (como $\\bar{Y}$) y un parámetro (como $\\mu$)?',
      correctIndex: 1,
      options: [
        {
          text: 'El estadístico se usa en diseños unifactoriales y el parámetro solo en diseños factoriales.',
          explanation: 'La distinción estadístico/parámetro se aplica a cualquier diseño estadístico, sea unifactorial o multifactorial.'
        },
        {
          text: 'El estadístico se calcula con las observaciones de un experimento concreto ($N$ finito), mientras que el parámetro correspondería a todas las observaciones de todos los experimentos posibles ($N = \\infty$).',
          explanation: 'Como nunca disponemos de infinitas observaciones, el parámetro poblacional ($\\mu$) es desconocido y se estima mediante el estadístico muestral ($\\mu \\approx \\bar{Y}$).'
        },
        {
          text: 'El estadístico siempre toma valores entre 0 y 1, mientras que el parámetro puede tomar cualquier valor real.',
          explanation: 'Un estadístico como $\\bar{Y} = 11$ no está acotado entre 0 y 1; depende de la escala de la variable dependiente.'
        },
        {
          text: 'El parámetro se obtiene sumando los errores y el estadístico sumando las puntuaciones directas.',
          explanation: 'Ambos conceptos se refieren a la misma magnitud (por ejemplo, la media), diferenciándose únicamente en si se calcula sobre la muestra ($N$ finito) o sobre la población teórica ($N = \\infty$).'
        }
      ]
    },
    {
      id: 't1-q5',
      tag: 'Pronóstico y error',
      stem: 'En un experimento, la media general es $\\bar{Y} = 20$ y el efecto estimado de la condición $a_1$ es $\\hat{\\alpha}_1 = -4$. Si un participante de la condición $a_1$ obtiene una puntuación observada de $Y_j = 13$, ¿cuál es su error residual ($e_j$)?',
      correctIndex: 3,
      options: [
        {
          text: '$e_j = +3$',
          explanation: 'Has restado en el orden inverso ($\\hat{Y}_1 - Y_j = 16 - 13 = +3$). Recuerda la regla: el error es REALIDAD menos lo que SE SUPONE ($e_j = Y_j - \\hat{Y}_i$).'
        },
        {
          text: '$e_j = -7$',
          explanation: '$-7$ es la puntuación de diferencia respecto a la media general ($y_j = 13 - 20 = -7$), no el error residual. Te falta descontar el efecto de la condición ($\\hat{\\alpha}_1 = -4$).'
        },
        {
          text: '$e_j = +16$',
          explanation: '$16$ es el pronóstico del modelo para la condición $a_1$ ($\\hat{Y}_1 = \\bar{Y} + \\hat{\\alpha}_1 = 20 - 4 = 16$), no el error residual.'
        },
        {
          text: '$e_j = -3$',
          explanation: 'Primero calculamos el pronóstico de la condición $a_1$: $\\hat{Y}_1 = \\bar{Y} + \\hat{\\alpha}_1 = 20 + (-4) = 16$. Después restamos realidad menos pronóstico: $e_j = Y_j - \\hat{Y}_1 = 13 - 16 = -3$.'
        }
      ]
    },
    {
      id: 't1-q6',
      tag: 'Grados de libertad',
      stem: 'Un diseño unifactorial tiene $a = 5$ condiciones experimentales con $n = 12$ sujetos por condición ($N = 60$). ¿Cuáles son los grados de libertad de las fuentes total ($y$), factor $A$ y error?',
      correctIndex: 0,
      options: [
        {
          text: '$gl_{\\text{total}} = 59$, $gl_A = 4$, $gl_{\\text{error}} = 55$',
          explanation: '$gl_{\\text{total}} = N - 1 = 60 - 1 = 59$; $gl_A = a - 1 = 5 - 1 = 4$; $gl_{\\text{error}} = N - a = 60 - 5 = 55$. Además se verifica la aditividad: $4 + 55 = 59$.'
        },
        {
          text: '$gl_{\\text{total}} = 60$, $gl_A = 5$, $gl_{\\text{error}} = 55$',
          explanation: '$60$ son los grados de libertad de los datos ($gl_{\\text{datos}} = N$) y $5$ son los del pronóstico ($gl_{\\hat{Y}} = a$). Para $gl_{\\text{total}}$ y $gl_A$ siempre se resta $1$.'
        },
        {
          text: '$gl_{\\text{total}} = 59$, $gl_A = 5$, $gl_{\\text{error}} = 54$',
          explanation: '$gl_A$ no es $a$, sino $a - 1 = 4$ (porque conocida la media general y $a-1$ efectos, el último queda determinado). Además $gl_{\\text{error}} = N - a = 55$.'
        },
        {
          text: '$gl_{\\text{total}} = 59$, $gl_A = 11$, $gl_{\\text{error}} = 48$',
          explanation: 'Has usado $n - 1 = 11$ en lugar de $a - 1 = 4$ para el factor $A$. Los grados de libertad de $A$ dependen del número de condiciones ($a$), no del número de sujetos por grupo ($n$).'
        }
      ]
    },
    {
      id: 't1-q7',
      tag: 'Grados de libertad',
      stem: 'En la tabla completa de la ecuación estructural de un diseño unifactorial con $a = 3$ condiciones y $N = 24$ observaciones, ¿cuántos grados de libertad tiene la columna del pronóstico ($\\hat{Y}$)?',
      correctIndex: 2,
      options: [
        {
          text: '$gl_{\\hat{Y}} = 2$',
          explanation: '$2$ es únicamente $gl_A = a - 1$. Como $\\hat{Y}_i = \\bar{Y} + \\hat{\\alpha}_i$, el pronóstico suma también el grado de libertad de la media general ($gl_{\\bar{Y}} = 1$).'
        },
        {
          text: '$gl_{\\hat{Y}} = 21$',
          explanation: '$21$ corresponde a los grados de libertad del error ($gl_{\\text{error}} = N - a = 24 - 3 = 21$), no del pronóstico.'
        },
        {
          text: '$gl_{\\hat{Y}} = 3$',
          explanation: 'Por el principio de aditividad aplicado a $\\hat{Y}_i = \\bar{Y} + \\hat{\\alpha}_i$, se cumple que $gl_{\\hat{Y}} = gl_{\\bar{Y}} + gl_A = 1 + (3 - 1) = 3$.'
        },
        {
          text: '$gl_{\\hat{Y}} = 23$',
          explanation: '$23$ es $gl_{\\text{total}} = N - 1$, que corresponde a las puntuaciones de diferencia ($y$), no al pronóstico ($\\hat{Y}$).'
        }
      ]
    },
    {
      id: 't1-q8',
      tag: 'Sumas de cuadrados',
      stem: 'En un diseño unifactorial equilibrado con $a = 2$ condiciones y $n = 6$ observaciones por condición, los efectos estimados son $\\hat{\\alpha}_1 = -5$ y $\\hat{\\alpha}_2 = +5$. ¿Cuánto vale $SC_A$?',
      correctIndex: 1,
      options: [
        {
          text: '$SC_A = 50$',
          explanation: 'Has sumado $(-5)^2 + 5^2 = 50$ olvidando multiplicar por el número de observaciones de cada condición ($n = 6$).'
        },
        {
          text: '$SC_A = 300$',
          explanation: 'Aplicando $SC_A = n \\sum \\hat{\\alpha}_i^2 = 6 \\cdot [(-5)^2 + 5^2] = 6 \\cdot (25 + 25) = 6 \\cdot 50 = 300$.'
        },
        {
          text: '$SC_A = 0$',
          explanation: 'La suma de los efectos sin elevar al cuadrado sí es $0$, pero precisamente las sumas de cuadrados elevan al cuadrado cada desviación antes de sumar para evitar que se cancelen.'
        },
        {
          text: '$SC_A = 600$',
          explanation: 'Has multiplicado por $N = 12$ en lugar de por $n = 6$ (el número de observaciones de cada condición).'
        }
      ]
    },
    {
      id: 't1-q9',
      tag: 'Varianza y $SC_{\\text{error}}$',
      stem: 'En un diseño unifactorial con $a = 2$ condiciones y $n = 5$ sujetos por condición, las varianzas descriptivas calculadas según el criterio del curso ($s^2 = SC/n$) son $s_1^2 = 6$ y $s_2^2 = 10$. ¿Cuál es el valor de $SC_{\\text{error}}$?',
      correctIndex: 2,
      options: [
        {
          text: '$SC_{\\text{error}} = 16$',
          explanation: '$16$ es solo la suma de las varianzas ($s_1^2 + s_2^2$). Falta multiplicar por el tamaño de cada grupo ($n = 5$).'
        },
        {
          text: '$SC_{\\text{error}} = 64$',
          explanation: 'Has multiplicado por $n - 1 = 4$ asumiendo varianza muestral insesgada. En este curso se usa la varianza descriptiva $s^2 = SC/n$, por lo que se multiplica por $n = 5$.'
        },
        {
          text: '$SC_{\\text{error}} = 80$',
          explanation: 'Usando $SC_{\\text{error}} = \\sum n_i s_i^2 = n(s_1^2 + s_2^2) = 5 \\cdot (6 + 10) = 5 \\cdot 16 = 80$.'
        },
        {
          text: '$SC_{\\text{error}} = 160$',
          explanation: 'Has multiplicado por $N = 10$ en vez de por $n = 5$ observaciones de cada condición.'
        }
      ]
    },
    {
      id: 't1-q10',
      tag: 'Tamaño del efecto (η²)',
      stem: 'Si en un diseño unifactorial obtenemos $SC_A = 90$ y $SC_{\\text{error}} = 210$, ¿qué valor toma $\\hat{\\eta}_A^2$ y cómo se interpreta?',
      correctIndex: 0,
      options: [
        {
          text: '$\\hat{\\eta}_A^2 = 0{,}300$: el factor $A$ explica el 30% de la variación total observada en la VD.',
          explanation: 'Primero calculamos $SC_{\\text{total}} = SC_A + SC_{\\text{error}} = 90 + 210 = 300$. Después, $\\hat{\\eta}_A^2 = 90 / 300 = 0{,}300$ (30% de la varianza total).'
        },
        {
          text: '$\\hat{\\eta}_A^2 = 0{,}429$: el factor $A$ explica el 42,9% de la variación total.',
          explanation: 'Has dividido $SC_A / SC_{\\text{error}}$ ($90 / 210 = 0{,}429$), pero el denominador de $\\hat{\\eta}_A^2$ es siempre $SC_{\\text{total}} = SC_A + SC_{\\text{error}}$, no $SC_{\\text{error}}$.'
        },
        {
          text: '$\\hat{\\eta}_A^2 = 0{,}700$: el factor $A$ explica el 70% de la variación total.',
          explanation: '$210 / 300 = 0{,}700$ es la proporción de varianza NO explicada (atribuible al error), no la explicada por el factor $A$.'
        },
        {
          text: 'No se puede calcular sin conocer el número de observaciones $N$.',
          explanation: '$\\hat{\\eta}_A^2$ depende exclusivamente de $SC_A$ y $SC_{\\text{total}} = SC_A + SC_{\\text{error}}$; no requiere conocer $N$.'
        }
      ]
    },
    {
      id: 't1-q11',
      tag: 'Propiedades de η²',
      stem: 'Manteniendo fija la suma de cuadrados total ($SC_{\\text{total}} = 200$), ¿qué sucede si en un experimento las medias de las condiciones $a_1$ y $a_2$ se separan cada vez más entre sí?',
      correctIndex: 3,
      options: [
        {
          text: 'Aumentan simultáneamente $SC_A$ y $SC_{\\text{error}}$, por lo que $\\hat{\\eta}_A^2$ permanece constante.',
          explanation: 'Como $SC_{\\text{total}} = SC_A + SC_{\\text{error}}$ está fija en $200$, no pueden aumentar ambas a la vez; lo que gana una lo pierde exactamente la otra.'
        },
        {
          text: 'Disminuye $SC_A$, aumenta $SC_{\\text{error}}$ y $\\hat{\\eta}_A^2$ se acerca a $0$.',
          explanation: 'Ocurre justo lo contrario. Al separarse las medias, crecen los efectos $|\\hat{\\alpha}_i|$, lo que hace aumentar $SC_A$ y acercar $\\hat{\\eta}_A^2$ a $1$.'
        },
        {
          text: '$\\hat{\\eta}_A^2$ puede llegar a superar el valor $1$ si la separación entre medias es muy grande.',
          explanation: '$\\hat{\\eta}_A^2$ es una proporción acotada siempre entre $0$ y $1$. Como máximo, cuando $SC_{\\text{error}} = 0$, $SC_A = SC_{\\text{total}}$ y $\\hat{\\eta}_A^2 = 1$.'
        },
        {
          text: 'Aumenta $SC_A$, disminuye $SC_{\\text{error}}$ en la misma cuantía y $\\hat{\\eta}_A^2$ crece hacia $1$.',
          explanation: 'Al separarse las medias crecen los efectos $\\hat{\\alpha}_i$, por lo que $SC_A$ aumenta y, al ser $SC_{\\text{total}}$ fija, $SC_{\\text{error}}$ se reduce en la misma medida, aproximando $\\hat{\\eta}_A^2$ a $1$.'
        }
      ]
    },
    {
      id: 't1-q12',
      tag: 'Reconstrucción estructural',
      stem: 'En un diseño unifactorial con $a = 2$ y $n = 4$, conoces tres de los cuatro errores de la condición $a_1$: $e_1 = +5$, $e_2 = -2$, $e_3 = +1$. ¿Cuánto debe valer necesariamente $e_4$?',
      correctIndex: 1,
      options: [
        {
          text: '$e_4 = +4$',
          explanation: 'Si $e_4 = +4$, la suma de los errores de $a_1$ sería $5 - 2 + 1 + 4 = +8 \\neq 0$, lo cual es imposible.'
        },
        {
          text: '$e_4 = -4$',
          explanation: 'Dentro de cada condición experimental, la suma de los errores siempre es $0$. Así, $5 + (-2) + 1 + e_4 = 0 \\Rightarrow 4 + e_4 = 0 \\Rightarrow e_4 = -4$.'
        },
        {
          text: '$e_4 = 0$',
          explanation: 'Si $e_4 = 0$, la suma sería $+4$, incumpliendo la propiedad de que los errores de cada grupo suman cero.'
        },
        {
          text: 'No se puede determinar sin conocer los errores de la condición $a_2$.',
          explanation: 'Los errores suman $0$ <em>dentro de cada condición por separado</em>, por lo que no necesitas ningún dato de $a_2$ para hallar $e_4$.'
        }
      ]
    }
  ],

  /* ========================================================================
     GLOSARIO DEL TEMA 1
     ======================================================================== */
  glossary: [
    {
      term: 'Principio de determinación — $Y = f(\\xi)$',
      definition: 'Supuesto general según el cual cualquier fenómeno está definido por un número finito de hechos: los valores de una variable dependen de los que tomen el resto de variables con las que está relacionada.'
    },
    {
      term: 'Variable independiente (VI) / Factor A',
      definition: 'Variable que el investigador manipula deliberadamente (cambia) para poner a prueba su efecto causal sobre la variable dependiente. Consta de dos o más condiciones experimentales ($a_1, a_2, \\dots$).'
    },
    {
      term: 'Variable dependiente (VD)',
      definition: 'Variable que se mide en la investigación para observar el efecto producido por la manipulación de la variable independiente.'
    },
    {
      term: 'Variables extrañas',
      definition: 'Resto de variables relacionadas con la VD que no son la VI. Deben controlarse; si no se controlan, pasan a formar parte del componente estocástico o error ($E$).'
    },
    {
      term: 'Variables irrelevantes',
      definition: 'Variables que no guardan relación alguna con la VD y, por tanto, se ignoran en el diseño experimental.'
    },
    {
      term: 'Diseño unifactorial',
      definition: 'Diseño experimental con una sola variable independiente (Factor $A$), con dos o más condiciones experimentales, y una variable dependiente. Ecuación: $Y = \\bar{Y} + A + E$.'
    },
    {
      term: 'Parámetro vs. Estadístico',
      definition: 'Un parámetro ($\\mu$) es una cantidad teórica calculada sobre todas las observaciones de todos los experimentos posibles ($N = \\infty$). Un estadístico ($\\bar{Y}$) se calcula con las observaciones de un experimento concreto ($N$ finito) y sirve para estimar el parámetro.'
    },
    {
      term: 'Media general ($\\mu$, estimada por $\\bar{Y}$)',
      definition: 'Primer parámetro del modelo. Es el promedio de todas las observaciones de la VD y estima la «situacionalidad» común del planteamiento experimental.'
    },
    {
      term: 'Puntuación de diferencia ($y_j = Y_j - \\bar{Y}$)',
      definition: 'Puntuación directa expresada como distancia respecto a la media general. Es un cambio de escala que conserva toda la información y cuya suma total siempre es $0$.'
    },
    {
      term: 'Efecto de una condición ($\\hat{\\alpha}_i = \\bar{Y}_{a_i} - \\bar{Y}$)',
      definition: 'Segundo parámetro del modelo. Indica cuánto se aleja la media de una condición experimental concreta respecto de la media general.'
    },
    {
      term: 'Pronóstico del modelo ($\\hat{Y}_i = \\bar{Y} + \\hat{\\alpha}_i$)',
      definition: 'Valor que el modelo predice para cualquier observación perteneciente a la condición $i$. Coincide con la media de esa condición ($\\bar{Y}_{a_i}$).'
    },
    {
      term: 'Error del modelo o residual ($e_j = Y_j - \\hat{Y}_i$)',
      definition: 'Diferencia entre la puntuación real observada y el pronóstico del modelo (REALIDAD menos lo que SE SUPONE). Dentro de cada condición, los errores siempre suman $0$.'
    },
    {
      term: 'Grados de libertad ($gl$)',
      definition: 'Número de datos independientes necesarios para completar una columna de la ecuación estructural conocidas sus medias o totales. Cumplen aditividad: $gl_{\\text{total}} (N-1) = gl_A (a-1) + gl_{\\text{error}} (N-a)$.'
    },
    {
      term: 'Suma de cuadrados ($SC$)',
      definition: 'Suma de los cuadrados de las puntuaciones de diferencia de una fuente de variación. Resume la variabilidad evitando que desviaciones positivas y negativas se cancelen. Cumple $SC_{\\text{total}} = SC_A + SC_{\\text{error}}$.'
    },
    {
      term: 'Varianza de una condición ($s_i^2 = SC_i / n_i$)',
      definition: 'Medida de dispersión interna de una condición experimental. En este curso se usa la versión descriptiva (dividiendo entre $n_i$, no entre $n_i - 1$) para reconstruir $SC_{\\text{error}} = \\sum n_i s_i^2$.'
    },
    {
      term: 'Eta cuadrado ($\\hat{\\eta}_A^2 = SC_A / SC_{\\text{total}}$)',
      definition: 'Índice de tamaño del efecto (también llamado $R^2$). Proporción relativizada y sin unidades (entre $0$ y $1$) de la variación total de los datos atribuible al factor $A$.'
    }
  ]
};
