window.DISENOS_APP = window.DISENOS_APP || {};
window.DISENOS_APP.TOPICS = window.DISENOS_APP.TOPICS || {};

window.DISENOS_APP.TOPICS.tema15 = {
  id: 'tema15',
  code: 'TEMA 15',
  subtitle: 'Análisis de covarianza',
  title: 'Diseños con variables covariadas. ANCOVA',
  intro: 'Control estadístico de una variable extraña continua en escala de intervalo (covariada X) combinando ANOVA y regresión: parte explicada y parte ajustada, los tres supuestos principales (independencia X–A, homogeneidad de pendientes y relación X–Y), tabla ANCOVA, medias ajustadas, distancia crítica de Bryan y Paulson y sintaxis SPSS.',
  exercisesIntro: 'El ejemplo completo del tema (método tradicional vs. nuevo con pretest X y postest Y) resuelto paso a paso: SC ajustadas, verificación de los 3 supuestos, tabla ANCOVA y medias ajustadas.',

  sections: [
    {
      id: 'covariada-descomposicion',
      title: 'Qué es el ANCOVA y descomposición en parte explicada y ajustada',
      blocks: [
        {
          type: 'callout',
          variant: 'definition',
          label: 'Concepto clave · Variable covariada y ANCOVA',
          html: '<p>Una <strong>covariada ($X$)</strong> es una variable extraña continua (escala de intervalo) relacionada con la VD que no tiene interés teórico propio (p. ej., rendimiento previo en un pretest). El <strong>ANCOVA</strong> combina regresión y ANOVA: elimina de la VD la parte que se predice por $X$ y compara las condiciones de la VI sobre la parte ajustada resultante.</p>'
        },
        {
          type: 'formula',
          label: 'Parte explicada por X y parte ajustada de Y',
          math: '$$r_{XY} = \\frac{SP_{YX}}{\\sqrt{SC_Y \\cdot SC_X}} \\qquad\\qquad SC_{Y.X} = SC_Y \\cdot r_{XY}^2 \\qquad\\qquad SC_Y^* = SC_Y - SC_{Y.X}$$',
          caption: 'Primero se calcula el ajuste para el <strong>Total</strong> y para el <strong>Error</strong> (intragrupo); la fila <strong>Entre ($A$)</strong> se obtiene siempre por diferencia ($\\text{Total} - \\text{Error}$).'
        }
      ]
    },
    {
      id: 'supuestos-medias-ajustadas',
      title: 'Verificación de supuestos, tabla ANCOVA y medias ajustadas',
      blocks: [
        {
          type: 'callout',
          variant: 'rule',
          label: 'Los 3 supuestos principales del ANCOVA (+ 2 adicionales)',
          html: '<ol class="clean-list"><li><strong>Supuesto 1 — Independencia entre $X$ y $A$:</strong> en metodología experimental no debe haber diferencias significativas en la covariada $X$ entre condiciones (ANOVA de $X$ por $A$ no sig.). Exige la secuencia: 1º medir $X$, 2º asignar aleatoriamente a $A$, 3º medir $Y$.</li><li><strong>Supuesto 2 — Homogeneidad de pendientes (ausencia de interacción $X \\times A$):</strong> la pendiente de regresión de $Y$ sobre $X$ debe ser igual en todos los grupos ($X \\times A = \\text{Error}^* - \\text{Error}_a^*$ no sig.). Si se incumple, habría que usar el procedimiento de <em>Rogosa (1980)</em>.</li><li><strong>Supuesto 3 — Relación entre $X$ e $Y$:</strong> la regresión intragrupo de $Y$ sobre $X$ debe reducir significativamente el error ($F = MC_X / MC_{\\text{error}^*}$ sig.).</li></ol><p><em>Supuestos adicionales:</em> relación <strong>lineal</strong> entre $X$ e $Y$, y medición <strong>fiable</strong> de la covariada (su falta de fiabilidad es especialmente grave en diseños cuasi-experimentales y no-experimentales).</p>'
        },
        {
          type: 'formula',
          label: 'Grados de libertad ajustados, pendiente intragrupo y medias ajustadas',
          math: '$$gl_X = 1, \\quad gl_{\\text{error}^*} = gl_{\\text{error}} - 1 \\qquad\\qquad b_a = \\frac{SP_{\\text{error}}}{SC_{\\text{error}, X}} \\qquad\\qquad \\bar{Y}_a^* = \\bar{Y}_a - b_a(\\bar{X}_a - \\bar{X})$$',
          caption: 'Las conclusiones del ANCOVA se interpretan sobre las <strong>medias ajustadas</strong> ($\\bar{Y}_a^*$): las medias que se habrían obtenido si todos los grupos hubieran partido de la misma media general $\\bar{X}$.'
        },
        {
          type: 'callout',
          variant: 'warning',
          label: 'Comparaciones múltiples en ANCOVA: Bryan y Paulson (1976), NO Tukey',
          html: '<p>Cuando hay más de dos condiciones en $A$, para comparar todos los pares de medias ajustadas <strong>no se aplica Tukey</strong>, sino la distancia crítica de <strong>Bryan y Paulson (1976)</strong>: $$|\\bar{Y}_g^* - \\bar{Y}_h^*| \\ge BP_{\\alpha, a, gl_{\\text{error}^*}} \\sqrt{\\frac{MC_{\\text{error}^*}}{n}\\left(1 + \\frac{MC_{\\text{entre}, X}}{SC_{\\text{error}, X}}\\right)}$$</p>'
        },
        {
          type: 'table',
          headers: ['Aspecto', 'Bloqueo (Tema 8)', 'ANCOVA (Tema 15)'],
          rows: [
            ['<strong>Variable extraña</strong>', 'Categórica (factor de bloqueo $B$)', 'Continua en escala de intervalo (covariada $X$)'],
            ['<strong>Momento del control</strong>', 'En el diseño, antes de recoger datos (estratificación)', 'En el análisis, sobre datos ya recogidos (regresión)'],
            ['<strong>Supuesto compartido</strong>', 'No interacción $A \\times B$', 'No interacción $X \\times A$ (homogeneidad de pendientes)'],
            ['<strong>Efecto en medias</strong>', 'Reduce error sin ajustar medias', 'Reduce error y además <strong>ajusta las medias</strong>'],
            ['<strong>Comparación de pares</strong>', 'Tukey, Bonferroni, Scheffé...', '<strong>Bryan y Paulson (1976)</strong>, no Tukey']
          ],
          caption: 'Tabla 15.1. Comparativa entre bloqueo (Tema 8) y ANCOVA (Tema 15).'
        },
        {
          type: 'code',
          label: 'Sintaxis SPSS · ANCOVA y verificación completa en 4 pasos con MANOVA',
          code: 'UNIANOVA Y BY A WITH X\n  /METHOD = SSTYPE(3) /INTERCEPT = INCLUDE\n  /EMMEANS = TABLES(A) WITH(X = MEAN)\n  /DESIGN = X A.\n\n* Verificación encadenada de supuestos + ANCOVA con MANOVA:\nMANOVA Y BY A(1 2) WITH X /METHOD = SEQUENTIAL\n  /ANALYSIS = X /DESIGN\n  /ANALYSIS = Y /DESIGN X, A, X*A\n  /ANALYSIS = Y WITH X /PMEANS TABLES(A) /DESIGN\n  /ANALYSIS = Y /DESIGN.',
          caption: 'En <code>UNIANOVA</code>, <code>WITH(X = MEAN)</code> devuelve las medias ajustadas; en <code>MANOVA</code> lo hace <code>/PMEANS TABLES(A)</code>.'
        }
      ]
    }
  ],

  exercises: [
    {
      id: 't15-ej1',
      code: 'Ejercicio 15.1',
      category: 'Supuestos y tabla ANCOVA',
      title: 'Método tradicional vs. nuevo con pretest (X) y postest (Y): ANCOVA completo',
      statementHtml: '<p>Dos métodos ($a_1$ Tradicional: $\\bar{X}_1 = 11$, $\\bar{Y}_1 = 10$; $a_2$ Nuevo: $\\bar{X}_2 = 7$, $\\bar{Y}_2 = 20$; $n=4$, $N=8$, $\\bar{X}=9$, $\\bar{Y}=15$). Datos de $SC/SP$: Total ($SC_Y=324, SC_X=110, SP_{YX}=7$); Error intragrupo ($SC_Y=124, SC_X=78, SP_{YX}=87$). Al ajustar pendientes separadas por grupo se obtiene $SC_Y^*(\\text{Error}_a) = 14{,}816$.</p>',
      questions: [
        'Calcule $SC_Y^*$ para Total, Error y Entre ($A^*$).',
        'Compruebe los supuestos 2 ($F_{\\text{tab}}(1,4;0{,}05)=7{,}709$) y 3 ($F_{\\text{tab}}(1,5;0{,}05)=6{,}608$), calcule $F_{A^*}$ y obtenga las medias ajustadas.'
      ],
      steps: [
        {
          title: 'Paso 1 · Descomposición de SC en Total, Error y Entre',
          html: '<ul class="clean-list"><li><strong>Total:</strong> $r = 7/\\sqrt{324\\cdot 110} = 0{,}037$; $SC_{Y.X} = 0{,}445$; $SC_Y^* = 324 - 0{,}445 = \\mathbf{323{,}555}$.</li><li><strong>Error:</strong> $r = 87/\\sqrt{124\\cdot 78} = 0{,}885$; $r^2 = 0{,}783$; $SC_{Y.X} = 97{,}038$; $SC_Y^* = 124 - 97{,}038 = \\mathbf{26{,}962}$ ($gl_{\\text{error}^*} = 6 - 1 = 5$).</li><li><strong>Entre ($A^*$):</strong> $SC_Y^*(\\text{entre}) = 323{,}555 - 26{,}962 = \\mathbf{296{,}593}$ ($gl = 1$).</li></ul>'
        },
        {
          title: 'Paso 2 · Comprobación de Supuesto 2 (X × A) y Supuesto 3 (regresión X → Y)',
          html: '<ul class="clean-list"><li><strong>Supuesto 2:</strong> $SC_{X\\times A} = 26{,}962 - 14{,}816 = 12{,}146$ ($gl=1$); $MC_{\\text{error}_a^*} = 14{,}816/4 = 3{,}704$; $F_{1,4} = 12{,}146 / 3{,}704 = \\mathbf{3{,}279} < 7{,}709$ → pendientes homogéneas ✓.</li><li><strong>Supuesto 3:</strong> $MC_{\\text{error}^*} = 26{,}962/5 = 5{,}392$; $F_{1,5} = 97{,}038 / 5{,}392 = \\mathbf{17{,}996} > 6{,}608$ → la covariada reduce significativamente el error ✓.</li></ul>'
        },
        {
          title: 'Paso 3 · Prueba ANCOVA final y medias ajustadas',
          html: '<p>$F_{A^*} = 296{,}593 / 5{,}392 = \\mathbf{55{,}003} > 6{,}608 \\Rightarrow$ <strong>se rechaza $H_0$</strong>.</p><p>Pendiente común: $b_a = SP_{\\text{error}}/SC_{\\text{error}, X} = 87/78 = \\mathbf{1{,}115}$.</p><ul class="clean-list"><li>Tradicional: $\\bar{Y}_1^* = 10 - 1{,}115(11 - 9) = \\mathbf{7{,}769}$ (corrige hacia abajo porque partía de mayor pretest).</li><li>Nuevo: $\\bar{Y}_2^* = 20 - 1{,}115(7 - 9) = \\mathbf{22{,}231}$ (corrige hacia arriba porque partía de menor pretest).</li></ul>'
        },
        {
          title: 'Solución final comprobada',
          isFinal: true,
          html: '<p>Al controlar el pretest, $SC_{\\text{error}}$ cayó de $124$ a $26{,}962$, dando $F_{1,5} = 55{,}003$ ($p < 0{,}05$) a favor del método nuevo ($\\bar{Y}_2^* = 22{,}231$ vs. $\\bar{Y}_1^* = 7{,}769$).</p>'
        }
      ]
    }
  ],

  quiz: [
    {
      id: 't15-q1',
      tag: 'Supuestos del ANCOVA',
      stem: '¿Qué significa el supuesto de homogeneidad de pendientes en el ANCOVA y qué debe hacerse si se incumple?',
      correctIndex: 1,
      options: [
        { text: 'Que las medias de $X$ deben ser iguales en todos los grupos; si se incumple se usa Tukey.', explanation: 'Incorrecto: la igualdad de medias de $X$ es el Supuesto 1 (independencia $X$–$A$), no la homogeneidad de pendientes.' },
        { text: 'Que no hay interacción $X \\times A$ (la pendiente de regresión de $Y$ sobre $X$ es igual en todas las condiciones); si se incumple se trata como VI o se aplica Rogosa (1980).', explanation: 'Correcto: si la relación entre covariada y VD cambia según el grupo, no puede resumirse con una única pendiente común $b_a$.' },
        { text: 'Que la correlación entre $X$ e $Y$ debe ser igual a $0$.', explanation: 'Incorrecto: el Supuesto 3 exige precisamente que SÍ exista relación entre $X$ e $Y$.' },
        { text: 'Que $gl_{\\text{error}^*}$ es igual a $gl_{\\text{error}} + 1$.', explanation: 'Incorrecto: estimar la pendiente común consume 1 grado de libertad, por lo que $gl_{\\text{error}^*} = gl_{\\text{error}} - 1$.' }
      ]
    },
    {
      id: 't15-q2',
      tag: 'Medias ajustadas',
      stem: 'Si la pendiente intragrupo es $b_a = +1{,}2$, la media general de la covariada es $\\bar{X} = 10$, y el grupo $a_1$ tiene $\\bar{X}_1 = 15$ y $\\bar{Y}_1 = 30$, ¿cuál es su media ajustada $\\bar{Y}_1^*$?',
      correctIndex: 0,
      options: [
        { text: '$\\bar{Y}_1^* = 24$', explanation: 'Correcto: $\\bar{Y}_1^* = 30 - 1{,}2(15 - 10) = 30 - 6 = 24$. Como partía con ventaja en la covariada ($15 > 10$), su media se corrige hacia abajo.' },
        { text: '$\\bar{Y}_1^* = 36$', explanation: 'Incorrecto: has sumado en vez de restar $b_a(\\bar{X}_1 - \\bar{X})$. Un grupo que ya partía más alto en $X$ debe ajustarse a la baja.' },
        { text: '$\\bar{Y}_1^* = 30$', explanation: 'Incorrecto: $30$ es la media bruta sin ajustar.' },
        { text: '$\\bar{Y}_1^* = 18$', explanation: 'Incorrecto: $1{,}2 \\cdot 5 = 6$, no $12$.' }
      ]
    },
    {
      id: 't15-q3',
      tag: 'Comparaciones múltiples',
      stem: 'En un ANCOVA con 4 condiciones en $A$, ¿qué procedimiento se utiliza para comparar todos los pares de medias ajustadas?',
      correctIndex: 2,
      options: [
        { text: 'La prueba de Tukey habitual con las medias brutas.', explanation: 'Incorrecto: en ANCOVA no se usan medias brutas ni Tukey estándar.' },
        { text: 'La prueba de Mauchly.', explanation: 'Incorrecto: Mauchly contrasta la esfericidad en diseños de medidas repetidas (Tema 17).' },
        { text: 'El procedimiento de Bryan y Paulson (1976).', explanation: 'Correcto: Bryan y Paulson adapta la distancia crítica exhaustiva por pares para tener en cuenta el carácter aleatorio de la covariada.' },
        { text: 'La prueba de Rogosa (1980).', explanation: 'Incorrecto: Rogosa se aplica cuando se incumple la homogeneidad de pendientes, no para comparar pares bajo supuestos válidos.' }
      ]
    },
    {
      id: 't15-q4',
      tag: 'Bloqueo vs. ANCOVA',
      stem: '¿Cuál es la diferencia principal entre controlar una variable extraña mediante bloqueo (Tema 8) o mediante ANCOVA (Tema 15)?',
      correctIndex: 3,
      options: [
        { text: 'El ANCOVA solo sirve para diseños con varias variables dependientes.', explanation: 'Incorrecto: eso es el MANOVA (Tema 14); el ANCOVA controla una covariada continua.' },
        { text: 'El bloqueo exige homogeneidad de pendientes y el ANCOVA no.', explanation: 'Incorrecto: ambos exigen ausencia de interacción entre VI y variable extraña.' },
        { text: 'El bloqueo ajusta las medias y el ANCOVA nunca las ajusta.', explanation: 'Incorrecto: es al revés; el ANCOVA además de reducir el error calcula medias ajustadas.' },
        { text: 'El bloqueo controla una variable categórica en el diseño (antes de recoger datos), mientras el ANCOVA controla una variable continua en el análisis mediante regresión.', explanation: 'Correcto: ambos persiguen reducir el error aislando una variable extraña, eligiendo según su escala de medida (categórica → bloqueo; continua → ANCOVA).' }
      ]
    }
  ],

  glossary: [
    { term: 'Variable covariada ($X$)', definition: 'Variable extraña continua (escala de intervalo) relacionada con la VD que se incluye en el ANCOVA únicamente para controlarla estadísticamente.' },
    { term: 'Homogeneidad de pendientes', definition: 'Supuesto 2 del ANCOVA: ausencia de interacción $X \\times A$, es decir, la pendiente de regresión de $Y$ sobre $X$ es igual en todas las condiciones de $A$.' },
    { term: 'Medias ajustadas ($\\bar{Y}_a^*$)', definition: 'Medias de la VD que se habrían obtenido si todas las condiciones hubieran tenido la misma media general en la covariada: $\\bar{Y}_a^* = \\bar{Y}_a - b_a(\\bar{X}_a - \\bar{X})$.' },
    { term: 'Bryan y Paulson (1976)', definition: 'Procedimiento de distancia crítica para comparar todos los pares de medias ajustadas en el ANCOVA (sustituye a Tukey).' }
  ]
};
