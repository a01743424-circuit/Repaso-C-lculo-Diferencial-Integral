const SUBTOPIC_LABELS = {
  "algebra": "Álgebra y Factorización",
  "exponentes": "Leyes de los Exponentes",
  "logaritmos": "Propiedades de los Logaritmos",
  "radicales": "Radicales",
  "funciones": "Funciones y Gráficas",
  "fund-derivacion": "Fundamentos de la Derivación",
  "fund-integracion": "Fundamentos de la Integración",
  "diff-potencia": "Regla de la Potencia y Constante",
  "diff-producto-cociente": "Reglas del Producto y del Cociente",
  "diff-trig": "Derivadas Trigonométricas",
  "diff-exp-log": "Derivadas Exponenciales y Logarítmicas",
  "diff-inversas": "Derivadas Trigonométricas Inversas",
  "diff-cadena": "Regla de la Cadena",
  "diff-implicita": "Derivación Implícita",
  "diff-extremos": "Números Críticos y Extremos Absolutos",
  "diff-optimizacion": "Optimización en Ingeniería",
  "int-polinomios": "Integrales de Polinomios y Potencias",
  "int-exp-log": "Integrales Exponenciales y Logarítmicas",
  "int-trig-basicas": "Integrales Trigonométricas Básicas",
  "int-sustitucion": "Cambio de Variable y Diferencial",
  "int-partes": "Integración por Partes",
  "int-potencias-trig": "Potencias Trigonométricas",
  "int-sust-trig": "Sustitución Trigonométrica"
};

const DIAGNOSTIC_BANK = [
  {
    "id": "diag-alg-1",
    "subtopic": "algebra",
    "prompt": "Factoriza completamente la expresión cuadrática $x^2 - 7x + 12$:",
    "options": [
      "$(x - 3)(x - 4)$",
      "$(x + 3)(x - 4)$",
      "$(x - 2)(x - 6)$",
      "$(x + 3)(x + 4)$"
    ],
    "correct": 0,
    "solution": "Buscamos dos números que multiplicados den $+12$ y sumados den $-7$. Esos números son $-3$ y $-4$. Por tanto: $x^2 - 7x + 12 = (x - 3)(x - 4)$."
  },
  {
    "id": "diag-alg-2",
    "subtopic": "algebra",
    "prompt": "Simplifica la fracción algebraica $\\dfrac{x^2 - 9}{x^2 - 3x}$ para $x \\neq 0, 3$:",
    "options": [
      "$\\dfrac{x + 3}{x}$",
      "$\\dfrac{x - 3}{x}$",
      "$x + 3$",
      "$\\dfrac{3}{x}$"
    ],
    "correct": 0,
    "solution": "Factorizamos numerador (diferencia de cuadrados) y denominador (factor común): $\\dfrac{(x - 3)(x + 3)}{x(x - 3)}$. Cancelando $(x - 3)$ resulta $\\dfrac{x + 3}{x}$."
  },
  {
    "id": "diag-alg-3",
    "subtopic": "algebra",
    "prompt": "Desarrolla y simplifica el producto notable $(2x - 5)^2$:",
    "options": [
      "$4x^2 - 20x + 25$",
      "$4x^2 - 10x + 25$",
      "$4x^2 - 25$",
      "$2x^2 - 20x + 25$"
    ],
    "correct": 0,
    "solution": "Aplicamos $(a - b)^2 = a^2 - 2ab + b^2$ con $a = 2x$ y $b = 5$: $(2x)^2 - 2(2x)(5) + 5^2 = 4x^2 - 20x + 25$."
  },
  {
    "id": "diag-alg-4",
    "subtopic": "algebra",
    "prompt": "Factoriza el trinomio $2x^2 + 5x - 3$:",
    "options": [
      "$(2x - 1)(x + 3)$",
      "$(2x + 1)(x - 3)$",
      "$(2x - 3)(x + 1)$",
      "$(x - 1)(2x + 3)$"
    ],
    "correct": 0,
    "solution": "Buscamos descomponer $5x = 6x - x$: $2x^2 + 6x - x - 3 = 2x(x + 3) - 1(x + 3) = (2x - 1)(x + 3)$."
  },
  {
    "id": "diag-alg-5",
    "subtopic": "algebra",
    "prompt": "Completa el cuadrado para reescribir $x^2 + 6x + 13$ en la forma $(x + h)^2 + k$:",
    "options": [
      "$(x + 3)^2 + 4$",
      "$(x + 3)^2 + 13$",
      "$(x + 6)^2 - 23$",
      "$(x - 3)^2 + 4$"
    ],
    "correct": 0,
    "solution": "Tomamos la mitad de $6$, que es $3$, y sumamos/restamos $3^2 = 9$: $(x^2 + 6x + 9) - 9 + 13 = (x + 3)^2 + 4$."
  },
  {
    "id": "diag-exp-1",
    "subtopic": "exponentes",
    "prompt": "Simplifica la expresión $\\dfrac{(2x^3)^2 \\cdot x^{-1}}{4x^2}$ (con $x \\neq 0$):",
    "options": [
      "$x^3$",
      "$2x^3$",
      "$x^4$",
      "$\\dfrac{x^3}{2}$"
    ],
    "correct": 0,
    "solution": "Primero elevamos la potencia: $(2x^3)^2 = 4x^6$. Multiplicamos por $x^{-1}$: $4x^{6-1} = 4x^5$. Dividimos entre $4x^2$: $\\dfrac{4x^5}{4x^2} = x^{5-2} = x^3$."
  },
  {
    "id": "diag-exp-2",
    "subtopic": "exponentes",
    "prompt": "Evalúa el valor numérico exacto de $27^{-2/3}$:",
    "options": [
      "$\\dfrac{1}{9}$",
      "$-9$",
      "$-\\dfrac{1}{9}$",
      "$\\dfrac{1}{18}$"
    ],
    "correct": 0,
    "solution": "Un exponente negativo invierte la base: $27^{-2/3} = \\dfrac{1}{27^{2/3}} = \\dfrac{1}{(\\sqrt[3]{27})^2} = \\dfrac{1}{3^2} = \\dfrac{1}{9}$."
  },
  {
    "id": "diag-exp-3",
    "subtopic": "exponentes",
    "prompt": "Reescribe $\\dfrac{5}{x^3} - \\dfrac{2}{x}$ usando exclusivamente exponentes negativos (útil antes de derivar):",
    "options": [
      "$5x^{-3} - 2x^{-1}$",
      "$5^{-3}x - 2^{-1}x$",
      "$(5x)^{-3} - (2x)^{-1}$",
      "$5x^3 - 2x$"
    ],
    "correct": 0,
    "solution": "Aplicamos $\\dfrac{1}{x^n} = x^{-n}$ únicamente a la variable $x$, manteniendo los coeficientes intactos: $5x^{-3} - 2x^{-1}$."
  },
  {
    "id": "diag-exp-4",
    "subtopic": "exponentes",
    "prompt": "Simplifica $\\left(\\dfrac{a^2 b^{-3}}{a^{-1} b^2}\\right)^2$ dejando exponentes positivos:",
    "options": [
      "$\\dfrac{a^6}{b^{10}}$",
      "$\\dfrac{a^2}{b^2}$",
      "$\\dfrac{a^6}{b^2}$",
      "$a^6 b^{10}$"
    ],
    "correct": 0,
    "solution": "Simplificamos dentro del paréntesis: $a^{2 - (-1)} b^{-3 - 2} = a^3 b^{-5}$. Al elevar al cuadrado: $(a^3)^2 (b^{-5})^2 = a^6 b^{-10} = \\dfrac{a^6}{b^{10}}$."
  },
  {
    "id": "diag-log-1",
    "subtopic": "logaritmos",
    "prompt": "Expande completamente $\\ln\\!\\left(\\dfrac{x^3 \\sqrt{y}}{e^2}\\right)$ usando propiedades de logaritmos ($x, y > 0$):",
    "options": [
      "$3\\ln(x) + \\dfrac{1}{2}\\ln(y) - 2$",
      "$3\\ln(x) \\cdot \\dfrac{1}{2}\\ln(y) - 2$",
      "$3\\ln(x) + 2\\ln(y) - e^2$",
      "$3\\ln(x) - \\dfrac{1}{2}\\ln(y) - 2$"
    ],
    "correct": 0,
    "solution": "Usamos $\\ln(AB/C) = \\ln A + \\ln B - \\ln C$ y $\\ln(u^k) = k\\ln u$: $\\ln(x^3) + \\ln(y^{1/2}) - \\ln(e^2) = 3\\ln(x) + \\dfrac{1}{2}\\ln(y) - 2$."
  },
  {
    "id": "diag-log-2",
    "subtopic": "logaritmos",
    "prompt": "Resuelve la ecuación exponencial $e^{2x - 1} = 7$ para $x$:",
    "options": [
      "$x = \\dfrac{\\ln(7) + 1}{2}$",
      "$x = \\dfrac{\\ln(8)}{2}$",
      "$x = \\ln\\!\\left(\\dfrac{7 + 1}{2}\\right)$",
      "$x = \\dfrac{e^7 + 1}{2}$"
    ],
    "correct": 0,
    "solution": "Aplicamos logaritmo natural en ambos lados: $\\ln(e^{2x-1}) = \\ln(7) \\Rightarrow 2x - 1 = \\ln(7) \\Rightarrow 2x = \\ln(7) + 1 \\Rightarrow x = \\dfrac{\\ln(7) + 1}{2}$."
  },
  {
    "id": "diag-log-3",
    "subtopic": "logaritmos",
    "prompt": "Simplifica la expresión $2\\log_3(x) - \\log_3(9)$ en un solo logaritmo ($x > 0$):",
    "options": [
      "$\\log_3\\!\\left(\\dfrac{x^2}{9}\\right)$",
      "$\\log_3(2x - 9)$",
      "$\\log_3\\!\\left(\\dfrac{2x}{9}\\right)$",
      "$\\log_3(x^2 - 9)$"
    ],
    "correct": 0,
    "solution": "Subimos el coeficiente como exponente: $2\\log_3(x) = \\log_3(x^2)$. Luego aplicamos la regla de la resta: $\\log_3(x^2) - \\log_3(9) = \\log_3\\!\\left(\\dfrac{x^2}{9}\\right)$."
  },
  {
    "id": "diag-log-4",
    "subtopic": "logaritmos",
    "prompt": "¿Cuál es el valor exacto de $\\log_2(32) + \\ln(1) - \\log_{10}(0.01)$?",
    "options": [
      "$7$",
      "$3$",
      "$5$",
      "$8$"
    ],
    "correct": 0,
    "solution": "Evaluamos cada término: $\\log_2(2^5) = 5$, $\\ln(1) = 0$, y $\\log_{10}(10^{-2}) = -2$. Por lo tanto: $5 + 0 - (-2) = 7$."
  },
  {
    "id": "diag-rad-1",
    "subtopic": "radicales",
    "prompt": "Expresa $\\dfrac{x^2}{\\sqrt[3]{x}}$ como una sola potencia de $x$ ($x > 0$):",
    "options": [
      "$x^{5/3}$",
      "$x^{7/3}$",
      "$x^{2/3}$",
      "$x^{6}$"
    ],
    "correct": 0,
    "solution": "Escribimos $\\sqrt[3]{x} = x^{1/3}$. Al dividir potencias de igual base restamos exponentes: $x^{2 - 1/3} = x^{6/3 - 1/3} = x^{5/3}$."
  },
  {
    "id": "diag-rad-2",
    "subtopic": "radicales",
    "prompt": "Racionaliza el denominador de $\\dfrac{6}{\\sqrt{5} - \\sqrt{2}}$:",
    "options": [
      "$2(\\sqrt{5} + \\sqrt{2})$",
      "$2(\\sqrt{5} - \\sqrt{2})$",
      "$6(\\sqrt{5} + \\sqrt{2})$",
      "$\\dfrac{6(\\sqrt{5} + \\sqrt{2})}{7}$"
    ],
    "correct": 0,
    "solution": "Multiplicamos por el conjugado $\\dfrac{\\sqrt{5} + \\sqrt{2}}{\\sqrt{5} + \\sqrt{2}}$: $\\dfrac{6(\\sqrt{5} + \\sqrt{2})}{5 - 2} = \\dfrac{6(\\sqrt{5} + \\sqrt{2})}{3} = 2(\\sqrt{5} + \\sqrt{2})$."
  },
  {
    "id": "diag-rad-3",
    "subtopic": "radicales",
    "prompt": "Simplifica la suma de radicales $\\sqrt{50} - \\sqrt{18} + \\sqrt{8}$:",
    "options": [
      "$4\\sqrt{2}$",
      "$\\sqrt{40}$",
      "$6\\sqrt{2}$",
      "$2\\sqrt{2}$"
    ],
    "correct": 0,
    "solution": "Extraemos cuadrados perfectos: $\\sqrt{50} = 5\\sqrt{2}$, $\\sqrt{18} = 3\\sqrt{2}$, $\\sqrt{8} = 2\\sqrt{2}$. Sumando términos semejantes: $(5 - 3 + 2)\\sqrt{2} = 4\\sqrt{2}$."
  },
  {
    "id": "diag-rad-4",
    "subtopic": "radicales",
    "prompt": "Simplifica $\\sqrt[4]{16x^8 y^4}$ asumiendo que $x > 0, y > 0$:",
    "options": [
      "$2x^2 y$",
      "$4x^2 y$",
      "$2x^4 y$",
      "$4x^4 y^2$"
    ],
    "correct": 0,
    "solution": "Aplicamos la raíz cuarta a cada factor: $\\sqrt[4]{16} = 2$, $(x^8)^{1/4} = x^2$ y $(y^4)^{1/4} = y$. Resultado: $2x^2 y$."
  },
  {
    "id": "diag-fun-1",
    "subtopic": "funciones",
    "prompt": "Determina el dominio natural de la función $f(x) = \\dfrac{\\sqrt{x - 2}}{x - 5}$:",
    "options": [
      "$[2, 5) \\cup (5, \\infty)$",
      "$(2, \\infty)$",
      "$[2, \\infty)$",
      "$(-\\infty, 5) \\cup (5, \\infty)$"
    ],
    "correct": 0,
    "solution": "Para la raíz cuadrada requerimos $x - 2 \\ge 0 \\Rightarrow x \\ge 2$. Además el denominador no puede ser cero: $x - 5 \\neq 0 \\Rightarrow x \\neq 5$. Así, el dominio es $[2, 5) \\cup (5, \\infty)$."
  },
  {
    "id": "diag-fun-2",
    "subtopic": "funciones",
    "prompt": "Si $f(x) = x^2 + 1$ y $g(x) = 3x - 2$, calcula la función compuesta $(f \\circ g)(x)$:",
    "options": [
      "$9x^2 - 12x + 5$",
      "$3x^2 + 1$",
      "$9x^2 + 5$",
      "$3x^2 - 2$"
    ],
    "correct": 0,
    "solution": "$(f \\circ g)(x) = f(g(x)) = (3x - 2)^2 + 1 = (9x^2 - 12x + 4) + 1 = 9x^2 - 12x + 5$."
  },
  {
    "id": "diag-fun-3",
    "subtopic": "funciones",
    "prompt": "La gráfica de $y = (x - 3)^2 + 4$ se obtiene al trasladar la parábola $y = x^2$:",
    "options": [
      "$3$ unidades a la derecha y $4$ unidades hacia arriba",
      "$3$ unidades a la izquierda y $4$ unidades hacia arriba",
      "$3$ unidades a la derecha y $4$ unidades hacia abajo",
      "$4$ unidades a la derecha y $3$ unidades hacia arriba"
    ],
    "correct": 0,
    "solution": "Reemplazar $x$ por $(x - h)$ con $h = 3 > 0$ desplaza la gráfica $3$ unidades a la derecha; sumar $+4$ afuera la sube $4$ unidades. Su vértice está en $(3, 4)$."
  },
  {
    "id": "diag-fun-4",
    "subtopic": "funciones",
    "prompt": "Encuentra la pendiente y la ordenada al origen de la recta $3x - 2y + 8 = 0$:",
    "options": [
      "$m = \\dfrac{3}{2},\\; b = 4$",
      "$m = -\\dfrac{3}{2},\\; b = 4$",
      "$m = \\dfrac{3}{2},\\; b = -4$",
      "$m = 3,\\; b = 8$"
    ],
    "correct": 0,
    "solution": "Despejamos $y$: $2y = 3x + 8 \\Rightarrow y = \\dfrac{3}{2}x + 4$. Comparando con $y = mx + b$, obtenemos $m = \\dfrac{3}{2}$ y $b = 4$."
  },
  {
    "id": "diag-der-1",
    "subtopic": "fund-derivacion",
    "prompt": "Geométricamente, ¿qué representa la derivada $f'(a)$ evaluada en un punto $x = a$?",
    "options": [
      "La pendiente de la recta tangente a la curva $y = f(x)$ en $x = a$",
      "El área bajo la curva $y = f(x)$ desde $0$ hasta $a$",
      "La pendiente de la recta secante entre $x = 0$ y $x = a$",
      "El valor máximo de la función en todo su dominio"
    ],
    "correct": 0,
    "solution": "Por definición, $f'(a) = \\lim_{h \\to 0}\\dfrac{f(a+h) - f(a)}{h}$ es el límite de las pendientes secantes, que corresponde a la pendiente de la recta tangente y la razón de cambio instantánea en $x = a$."
  },
  {
    "id": "diag-der-2",
    "subtopic": "fund-derivacion",
    "prompt": "Calcula la derivada de $f(x) = 5x^3 - 4x + 9$:",
    "options": [
      "$15x^2 - 4$",
      "$15x^2 - 4x$",
      "$15x^2 - 4 + 9$",
      "$5x^2 - 4$"
    ],
    "correct": 0,
    "solution": "Aplicando la regla de la potencia $\\frac{d}{dx}(x^n)=nx^{n-1}$ y derivada de constante cero: $f'(x) = 5(3x^2) - 4(1) + 0 = 15x^2 - 4$."
  },
  {
    "id": "diag-der-3",
    "subtopic": "fund-derivacion",
    "prompt": "Si la posición de un proyectil en metros está dada por $s(t) = 4t^2 + 6t$ (con $t$ en segundos), ¿cuál es su velocidad instantánea en $t = 3\\text{ s}$?",
    "options": [
      "$30\\text{ m/s}$",
      "$54\\text{ m/s}$",
      "$24\\text{ m/s}$",
      "$18\\text{ m/s}$"
    ],
    "correct": 0,
    "solution": "La velocidad es la derivada de la posición: $v(t) = s'(t) = 8t + 6$. Evaluando en $t = 3$: $v(3) = 8(3) + 6 = 30\\text{ m/s}$."
  },
  {
    "id": "diag-der-4",
    "subtopic": "fund-derivacion",
    "prompt": "Obtén la derivada de $g(x) = 3e^x - 2\\sin(x)$:",
    "options": [
      "$3e^x - 2\\cos(x)$",
      "$3e^x + 2\\cos(x)$",
      "$3xe^{x-1} - 2\\cos(x)$",
      "$3e^x - 2\\sin(x)$"
    ],
    "correct": 0,
    "solution": "Recordamos que $(e^x)' = e^x$ y $(\\sin x)' = \\cos x$. Por linealidad: $g'(x) = 3e^x - 2\\cos(x)$."
  },
  {
    "id": "diag-der-5",
    "subtopic": "fund-derivacion",
    "prompt": "Halla la ecuación de la recta tangente a $f(x) = x^2$ en el punto $(2, 4)$:",
    "options": [
      "$y = 4x - 4$",
      "$y = 2x$",
      "$y = 4x + 4$",
      "$y = 4x - 2$"
    ],
    "correct": 0,
    "solution": "La derivada es $f'(x) = 2x$, por lo que la pendiente en $x = 2$ es $m = f'(2) = 4$. Con punto-pendiente: $y - 4 = 4(x - 2) \\Rightarrow y = 4x - 4$."
  },
  {
    "id": "diag-int-1",
    "subtopic": "fund-integracion",
    "prompt": "Calcula la integral indefinida $\\displaystyle\\int (6x^2 + 4x - 3)\\,dx$:",
    "options": [
      "$2x^3 + 2x^2 - 3x + C$",
      "$12x + 4 + C$",
      "$6x^3 + 4x^2 - 3x + C$",
      "$2x^3 + 2x^2 - 3 + C$"
    ],
    "correct": 0,
    "solution": "Aplicamos $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$ término a término: $6\\cdot\\frac{x^3}{3} + 4\\cdot\\frac{x^2}{2} - 3x + C = 2x^3 + 2x^2 - 3x + C$."
  },
  {
    "id": "diag-int-2",
    "subtopic": "fund-integracion",
    "prompt": "Evalúa la integral definida $\\displaystyle\\int_{0}^{2} 3x^2\\,dx$ usando el Teorema Fundamental del Cálculo:",
    "options": [
      "$8$",
      "$12$",
      "$6$",
      "$4$"
    ],
    "correct": 0,
    "solution": "Una antiderivada de $3x^2$ es $F(x) = x^3$. Evaluando en los límites: $F(2) - F(0) = 2^3 - 0^3 = 8$."
  },
  {
    "id": "diag-int-3",
    "subtopic": "fund-integracion",
    "prompt": "¿Cuál es la antiderivada general de $f(x) = \\dfrac{4}{x}$ (para $x \\neq 0$)?",
    "options": [
      "$4\\ln|x| + C$",
      "$-\\dfrac{4}{x^2} + C$",
      "$\\dfrac{4x^0}{0} + C$",
      "$4e^x + C$"
    ],
    "correct": 0,
    "solution": "Para $n = -1$ no aplica la regla de la potencia; en su lugar $\\int \\frac{1}{x}\\,dx = \\ln|x| + C$. Por tanto $\\int \\frac{4}{x}\\,dx = 4\\ln|x| + C$."
  },
  {
    "id": "diag-int-4",
    "subtopic": "fund-integracion",
    "prompt": "Calcula $\\displaystyle\\int (\\cos(x) + e^x)\\,dx$:",
    "options": [
      "$\\sin(x) + e^x + C$",
      "$-\\sin(x) + e^x + C$",
      "$\\sin(x) + \\dfrac{e^{x+1}}{x+1} + C$",
      "$-\\sin(x) + xe^x + C$"
    ],
    "correct": 0,
    "solution": "Como $(\\sin x)' = \\cos x$ y $(e^x)' = e^x$, integramos directamente: $\\sin(x) + e^x + C$."
  }
];

const DIFFERENTIAL_TOPICS = [
  {
    "id": "diff-basicas",
    "branch": "diferencial",
    "order": 1,
    "title": "Reglas Básicas de Derivación",
    "shortTitle": "1. Reglas Básicas",
    "description": "Derivadas de constantes, potencias (incluyendo fracciones y raíces), sumas, productos y cocientes.",
    "tags": [
      "Constante",
      "Potencia",
      "Producto",
      "Cociente"
    ],
    "questions": [
      {
        "id": "db-1",
        "subtopic": "diff-potencia",
        "prompt": "Calcula la derivada de $f(x) = 4x^5 - 3x^2 + \\dfrac{2}{\\sqrt{x}} - 12$:",
        "options": [
          "$20x^4 - 6x - x^{-3/2}$",
          "$20x^4 - 6x + x^{-3/2}$",
          "$20x^4 - 6x - 2x^{-3/2}$",
          "$20x^4 - 6x - x^{-1/2} - 12$"
        ],
        "correct": 0,
        "solution": "Reescribimos $\\frac{2}{\\sqrt{x}} = 2x^{-1/2}$. Derivando término a término: $f'(x) = 20x^4 - 6x + 2\\left(-\\frac{1}{2}x^{-3/2}\\right) - 0 = 20x^4 - 6x - x^{-3/2}$."
      },
      {
        "id": "db-2",
        "subtopic": "diff-producto-cociente",
        "prompt": "Aplica la regla del producto para derivar $h(x) = (x^2 + 3)(2x - 5)$:",
        "options": [
          "$6x^2 - 10x + 6$",
          "$4x$",
          "$6x^2 + 10x + 6$",
          "$2x^2 - 10x + 6$"
        ],
        "correct": 0,
        "solution": "Con $u = x^2 + 3$ ($u' = 2x$) y $v = 2x - 5$ ($v' = 2$): $h'(x) = u'v + uv' = 2x(2x - 5) + (x^2 + 3)(2) = 4x^2 - 10x + 2x^2 + 6 = 6x^2 - 10x + 6$."
      },
      {
        "id": "db-3",
        "subtopic": "diff-producto-cociente",
        "prompt": "Usa la regla del cociente para derivar $y = \\dfrac{x^2 + 1}{x - 2}$:",
        "options": [
          "$\\dfrac{x^2 - 4x - 1}{(x - 2)^2}$",
          "$\\dfrac{3x^2 - 4x + 1}{(x - 2)^2}$",
          "$\\dfrac{x^2 - 4x + 1}{(x - 2)^2}$",
          "$2x$"
        ],
        "correct": 0,
        "solution": "Aplicamos $\\frac{u'v - uv'}{v^2}$ con $u = x^2+1, u' = 2x, v = x-2, v' = 1$: $y' = \\dfrac{2x(x-2) - (x^2+1)(1)}{(x-2)^2} = \\dfrac{2x^2 - 4x - x^2 - 1}{(x-2)^2} = \\dfrac{x^2 - 4x - 1}{(x-2)^2}$."
      },
      {
        "id": "db-4",
        "subtopic": "diff-potencia",
        "prompt": "Deriva la función $g(t) = \\dfrac{3t^4 - 6t^2 + t}{t}$ simplificando primero algebraicamente ($t \\neq 0$):",
        "options": [
          "$9t^2 - 6$",
          "$9t^2 - 6 + 1$",
          "$12t^3 - 12t + 1$",
          "$3t^2 - 6$"
        ],
        "correct": 0,
        "solution": "Dividimos cada término entre $t$: $g(t) = 3t^3 - 6t + 1$. Ahora derivamos con la regla de la potencia: $g'(t) = 9t^2 - 6$."
      },
      {
        "id": "db-5",
        "subtopic": "diff-producto-cociente",
        "prompt": "Calcula $f'(1)$ si $f(x) = \\dfrac{3x}{x + 2}$:",
        "options": [
          "$\\dfrac{2}{3}$",
          "$\\dfrac{6}{3}$",
          "$\\dfrac{4}{9}$",
          "$1$"
        ],
        "correct": 0,
        "solution": "Por regla del cociente: $f'(x) = \\dfrac{3(x+2) - 3x(1)}{(x+2)^2} = \\dfrac{6}{(x+2)^2}$. Evaluando en $x = 1$: $f'(1) = \\dfrac{6}{3^2} = \\dfrac{6}{9} = \\dfrac{2}{3}$."
      }
    ]
  },
  {
    "id": "diff-trasc",
    "branch": "diferencial",
    "order": 2,
    "title": "Derivadas Trascendentes e Inversas",
    "shortTitle": "2. Trascendentes e Inversas",
    "description": "Derivación de funciones trigonométricas, exponenciales ($e^x, a^x$), logarítmicas ($\\ln x, \\log_a x$) y trigonométricas inversas.",
    "tags": [
      "Trigonométricas",
      "Exponenciales",
      "Logarítmicas",
      "Inversas"
    ],
    "questions": [
      {
        "id": "dt-1",
        "subtopic": "diff-exp-log",
        "prompt": "Deriva $g(x) = 5e^x - 3^x + 4\\ln(x)$:",
        "options": [
          "$5e^x - 3^x\\ln(3) + \\dfrac{4}{x}$",
          "$5e^x - x\\cdot 3^{x-1} + \\dfrac{4}{x}$",
          "$5e^x - \\dfrac{3^x}{\\ln(3)} + \\dfrac{4}{x}$",
          "$5e^x - 3^x\\ln(3) + 4\\ln(x)$"
        ],
        "correct": 0,
        "solution": "Usamos $(e^x)' = e^x$, $(a^x)' = a^x\\ln(a)$ y $(\\ln x)' = \\frac{1}{x}$: $g'(x) = 5e^x - 3^x\\ln(3) + \\dfrac{4}{x}$."
      },
      {
        "id": "dt-2",
        "subtopic": "diff-trig",
        "prompt": "Calcula la derivada de $h(x) = x^3\\sin(x) + 2\\tan(x)$:",
        "options": [
          "$3x^2\\sin(x) + x^3\\cos(x) + 2\\sec^2(x)$",
          "$3x^2\\cos(x) + 2\\sec^2(x)$",
          "$3x^2\\sin(x) - x^3\\cos(x) + 2\\sec^2(x)$",
          "$3x^2\\sin(x) + x^3\\cos(x) + 2\\sec(x)\\tan(x)$"
        ],
        "correct": 0,
        "solution": "Aplicamos regla del producto a $x^3\\sin(x)$ y $(\\tan x)' = \\sec^2(x)$: $h'(x) = 3x^2\\sin(x) + x^3\\cos(x) + 2\\sec^2(x)$."
      },
      {
        "id": "dt-3",
        "subtopic": "diff-inversas",
        "prompt": "Encuentra la derivada de $p(x) = 3\\arcsin(x) - 5\\arctan(x)$:",
        "options": [
          "$\\dfrac{3}{\\sqrt{1 - x^2}} - \\dfrac{5}{1 + x^2}$",
          "$\\dfrac{3}{1 + x^2} - \\dfrac{5}{\\sqrt{1 - x^2}}$",
          "$-\\dfrac{3}{\\sqrt{1 - x^2}} - \\dfrac{5}{1 + x^2}$",
          "$\\dfrac{3}{\\sqrt{1 + x^2}} - \\dfrac{5}{1 - x^2}$"
        ],
        "correct": 0,
        "solution": "Recordamos $(\\arcsin x)' = \\dfrac{1}{\\sqrt{1-x^2}}$ y $(\\arctan x)' = \\dfrac{1}{1+x^2}$. Por linealidad: $p'(x) = \\dfrac{3}{\\sqrt{1-x^2}} - \\dfrac{5}{1+x^2}$."
      },
      {
        "id": "dt-4",
        "subtopic": "diff-exp-log",
        "prompt": "Obtén $y'$ para $y = \\dfrac{e^x}{x}$ ($x \\neq 0$):",
        "options": [
          "$\\dfrac{e^x(x - 1)}{x^2}$",
          "$\\dfrac{e^x(x + 1)}{x^2}$",
          "$e^x$",
          "$\\dfrac{e^x(1 - x)}{x^2}$"
        ],
        "correct": 0,
        "solution": "Por regla del cociente: $y' = \\dfrac{e^x \\cdot x - e^x \\cdot 1}{x^2} = \\dfrac{e^x(x - 1)}{x^2}$."
      },
      {
        "id": "dt-5",
        "subtopic": "diff-trig",
        "prompt": "Calcula la derivada de $f(x) = 4\\sec(x) - \\cos(x)$:",
        "options": [
          "$4\\sec(x)\\tan(x) + \\sin(x)$",
          "$4\\sec(x)\\tan(x) - \\sin(x)$",
          "$4\\tan^2(x) + \\sin(x)$",
          "$-4\\sec(x)\\tan(x) + \\sin(x)$"
        ],
        "correct": 0,
        "solution": "Usamos $(\\sec x)' = \\sec x\\tan x$ y $(\\cos x)' = -\\sin x$: $f'(x) = 4\\sec(x)\\tan(x) - (-\\sin x) = 4\\sec(x)\\tan(x) + \\sin(x)$."
      }
    ]
  },
  {
    "id": "diff-cadena",
    "branch": "diferencial",
    "order": 3,
    "title": "Regla de la Cadena y Derivación Implícita",
    "shortTitle": "3. Regla de la Cadena",
    "description": "Derivación de funciones compuestas (potencias, trigonométricas, exponenciales, logarítmicas) y curvas definidas implícitamente.",
    "tags": [
      "Regla de la Cadena",
      "Compuestas",
      "Derivación Implícita"
    ],
    "questions": [
      {
        "id": "dc-1",
        "subtopic": "diff-cadena",
        "prompt": "Aplica la regla de la cadena para derivar $y = (3x^2 - 5x + 2)^5$:",
        "options": [
          "$5(3x^2 - 5x + 2)^4(6x - 5)$",
          "$5(3x^2 - 5x + 2)^4$",
          "$5(6x - 5)^4$",
          "$(3x^2 - 5x + 2)^4(6x - 5)$"
        ],
        "correct": 0,
        "solution": "Con $u = 3x^2 - 5x + 2$, $y = u^5 \\Rightarrow y' = 5u^4 \\cdot u' = 5(3x^2 - 5x + 2)^4(6x - 5)$."
      },
      {
        "id": "dc-2",
        "subtopic": "diff-cadena",
        "prompt": "Calcula la derivada de $f(x) = \\ln(x^2 + 4x) + \\arctan(3x)$:",
        "options": [
          "$\\dfrac{2x + 4}{x^2 + 4x} + \\dfrac{3}{1 + 9x^2}$",
          "$\\dfrac{1}{x^2 + 4x} + \\dfrac{1}{1 + 9x^2}$",
          "$\\dfrac{2x + 4}{x^2 + 4x} + \\dfrac{3}{1 + 3x^2}$",
          "$\\dfrac{2x + 4}{x^2 + 4x} + \\dfrac{1}{1 + 9x^2}$"
        ],
        "correct": 0,
        "solution": "Por regla de la cadena: $(\\ln u)' = \\frac{u'}{u} = \\frac{2x+4}{x^2+4x}$ y $(\\arctan(3x))' = \\frac{3}{1 + (3x)^2} = \\frac{3}{1 + 9x^2}$."
      },
      {
        "id": "dc-3",
        "subtopic": "diff-cadena",
        "prompt": "Deriva la función compuesta $g(x) = e^{2x^2} + \\cos(5x)$:",
        "options": [
          "$4xe^{2x^2} - 5\\sin(5x)$",
          "$2e^{2x^2} - 5\\sin(5x)$",
          "$4xe^{2x^2} + 5\\sin(5x)$",
          "$e^{2x^2} - \\sin(5x)$"
        ],
        "correct": 0,
        "solution": "$(e^{2x^2})' = e^{2x^2}\\cdot(4x) = 4xe^{2x^2}$ y $(\\cos(5x))' = -\\sin(5x)\\cdot 5 = -5\\sin(5x)$."
      },
      {
        "id": "dc-4",
        "subtopic": "diff-cadena",
        "prompt": "Deriva y simplifica $y = x^2\\sqrt{1 - x^2}$ (producto + regla de la cadena):",
        "options": [
          "$\\dfrac{2x - 3x^3}{\\sqrt{1 - x^2}}$",
          "$\\dfrac{2x - x^3}{\\sqrt{1 - x^2}}$",
          "$2x\\sqrt{1 - x^2} + \\dfrac{x^3}{\\sqrt{1 - x^2}}$",
          "$\\dfrac{-2x^2}{\\sqrt{1 - x^2}}$"
        ],
        "correct": 0,
        "solution": "Aplicamos producto y cadena: $y' = 2x\\sqrt{1-x^2} + x^2\\cdot\\frac{-2x}{2\\sqrt{1-x^2}} = \\frac{2x(1-x^2) - x^3}{\\sqrt{1-x^2}} = \\dfrac{2x - 3x^3}{\\sqrt{1-x^2}}$."
      },
      {
        "id": "dc-5",
        "subtopic": "diff-implicita",
        "prompt": "Usa derivación implícita para encontrar $\\dfrac{dy}{dx}$ en la curva $x^2 + y^2 = 25$:",
        "options": [
          "$-\\dfrac{x}{y}$",
          "$\\dfrac{x}{y}$",
          "$-\\dfrac{y}{x}$",
          "$\\dfrac{25 - 2x}{2y}$"
        ],
        "correct": 0,
        "solution": "Derivamos respecto a $x$: $2x + 2y\\dfrac{dy}{dx} = 0 \\Rightarrow 2y\\dfrac{dy}{dx} = -2x \\Rightarrow \\dfrac{dy}{dx} = -\\dfrac{x}{y}$."
      }
    ]
  },
  {
    "id": "diff-optimizacion",
    "branch": "diferencial",
    "order": 4,
    "title": "Extremos y Optimización en Ingeniería",
    "shortTitle": "4. Optimización",
    "description": "Números críticos, criterios de primera y segunda derivada, extremos absolutos y modelado de máximos/mínimos en ingeniería.",
    "tags": [
      "Números Críticos",
      "Extremos Absolutos",
      "Optimización"
    ],
    "questions": [
      {
        "id": "do-1",
        "subtopic": "diff-extremos",
        "prompt": "Encuentra los números críticos de $f(x) = x^3 - 3x^2 - 9x + 5$:",
        "options": [
          "$x = -1$ y $x = 3$",
          "$x = 1$ y $x = -3$",
          "$x = 0$ y $x = 3$",
          "$x = -1$ y $x = 9$"
        ],
        "correct": 0,
        "solution": "Calculamos $f'(x) = 3x^2 - 6x - 9 = 3(x^2 - 2x - 3) = 3(x - 3)(x + 1)$. Igualando a $0$, obtenemos $x = -1$ y $x = 3$."
      },
      {
        "id": "do-2",
        "subtopic": "diff-extremos",
        "prompt": "Determina el valor máximo absoluto de $f(x) = 2x^3 - 3x^2 - 12x + 1$ en el intervalo cerrado $[-2, 3]$:",
        "options": [
          "$8$ (en $x = -1$)",
          "$-19$ (en $x = 2$)",
          "$1$ (en $x = 0$)",
          "$-8$ (en $x = 3$)"
        ],
        "correct": 0,
        "solution": "$f'(x) = 6x^2 - 6x - 12 = 6(x - 2)(x + 1) = 0 \\Rightarrow x = -1, 2$. Evaluamos críticos y extremos: $f(-2) = -3$, $f(-1) = 8$, $f(2) = -19$, $f(3) = -8$. El máximo absoluto es $8$."
      },
      {
        "id": "do-3",
        "subtopic": "diff-optimizacion",
        "prompt": "Se cuenta con $120\\text{ m}$ de malla para cercar un terreno rectangular. ¿Cuál es el área máxima posible que puede encerrarse?",
        "options": [
          "$900\\text{ m}^2$",
          "$1200\\text{ m}^2$",
          "$600\\text{ m}^2$",
          "$3600\\text{ m}^2$"
        ],
        "correct": 0,
        "solution": "Perímetro $2x + 2y = 120 \\Rightarrow y = 60 - x$. Área $A(x) = x(60 - x) = 60x - x^2$. Derivamos: $A'(x) = 60 - 2x = 0 \\Rightarrow x = 30\\text{ m}$, $y = 30\\text{ m}$. Área máxima: $30 \\times 30 = 900\\text{ m}^2$."
      },
      {
        "id": "do-4",
        "subtopic": "diff-optimizacion",
        "prompt": "Un granjero usa $800\\text{ m}$ de cerca para delimitar un rectángulo y dividirlo en $3$ corrales paralelos con $2$ cercas interiores paralelas al lado $x$. ¿Qué dimensiones maximizan el área total?",
        "options": [
          "$x = 100\\text{ m},\\; y = 200\\text{ m}$ ($20{,}000\\text{ m}^2$)",
          "$x = 200\\text{ m},\\; y = 200\\text{ m}$ ($40{,}000\\text{ m}^2$)",
          "$x = 100\\text{ m},\\; y = 100\\text{ m}$ ($10{,}000\\text{ m}^2$)",
          "$x = 150\\text{ m},\\; y = 100\\text{ m}$ ($15{,}000\\text{ m}^2$)"
        ],
        "correct": 0,
        "solution": "Se usan $4$ tramos de longitud $x$ y $2$ de longitud $y$: $4x + 2y = 800 \\Rightarrow y = 400 - 2x$. Así $A(x) = 400x - 2x^2$. $A'(x) = 400 - 4x = 0 \\Rightarrow x = 100\\text{ m}$ y $y = 200\\text{ m}$, con $A_{\\max} = 20{,}000\\text{ m}^2$."
      },
      {
        "id": "do-5",
        "subtopic": "diff-optimizacion",
        "prompt": "Una caja abierta (sin tapa) de base cuadrada debe tener un volumen de $32\\text{ cm}^3$. ¿Qué lado $x$ de la base minimiza el material empleado?",
        "options": [
          "$x = 4\\text{ cm}$",
          "$x = 2\\text{ cm}$",
          "$x = 8\\text{ cm}$",
          "$x = 3\\text{ cm}$"
        ],
        "correct": 0,
        "solution": "$V = x^2 h = 32 \\Rightarrow h = \\frac{32}{x^2}$. Área superficial: $S(x) = x^2 + 4xh = x^2 + \\frac{128}{x}$. Derivamos: $S'(x) = 2x - \\frac{128}{x^2} = 0 \\Rightarrow 2x^3 = 128 \\Rightarrow x^3 = 64 \\Rightarrow x = 4\\text{ cm}$."
      }
    ]
  }
];

const INTEGRAL_TOPICS = [
  {
    "id": "int-inmediatas",
    "branch": "integral",
    "order": 1,
    "title": "Integrales Inmediatas",
    "shortTitle": "1. Integrales Inmediatas",
    "description": "Integración directa de polinomios, potencias fraccionarias/negativas, funciones exponenciales, logarítmicas y trigonométricas básicas.",
    "tags": [
      "Polinomios",
      "Potencia",
      "Exponenciales",
      "Logarítmicas",
      "Trigonométricas"
    ],
    "questions": [
      {
        "id": "ii-1",
        "subtopic": "int-polinomios",
        "prompt": "Calcula $\\displaystyle\\int \\left(6x^5 - 4x^3 + 3\\sqrt{x}\\right)dx$:",
        "options": [
          "$x^6 - x^4 + 2x^{3/2} + C$",
          "$30x^4 - 12x^2 + \\dfrac{3}{2\\sqrt{x}} + C$",
          "$x^6 - x^4 + \\dfrac{9}{2}x^{3/2} + C$",
          "$6x^6 - 4x^4 + 2x^{3/2} + C$"
        ],
        "correct": 0,
        "solution": "Reescribimos $3\\sqrt{x} = 3x^{1/2}$ e integramos término a término: $\\frac{6x^6}{6} - \\frac{4x^4}{4} + 3\\cdot\\frac{x^{3/2}}{3/2} + C = x^6 - x^4 + 2x^{3/2} + C$."
      },
      {
        "id": "ii-2",
        "subtopic": "int-exp-log",
        "prompt": "Resuelve $\\displaystyle\\int \\left(4e^x + 2^x - \\dfrac{7}{x}\\right)dx$:",
        "options": [
          "$4e^x + \\dfrac{2^x}{\\ln(2)} - 7\\ln|x| + C$",
          "$4e^x + 2^x\\ln(2) - 7\\ln|x| + C$",
          "$4e^x + \\dfrac{2^{x+1}}{x+1} - 7\\ln|x| + C$",
          "$4e^x + \\dfrac{2^x}{\\ln(2)} + \\dfrac{7}{x^2} + C$"
        ],
        "correct": 0,
        "solution": "Usamos $\\int e^x dx = e^x$, $\\int a^x dx = \\frac{a^x}{\\ln a}$ y $\\int \\frac{1}{x}dx = \\ln|x|$: $4e^x + \\dfrac{2^x}{\\ln(2)} - 7\\ln|x| + C$."
      },
      {
        "id": "ii-3",
        "subtopic": "int-trig-basicas",
        "prompt": "Calcula $\\displaystyle\\int \\left(3\\cos(x) - 5\\sin(x) + 4\\sec^2(x)\\right)dx$:",
        "options": [
          "$3\\sin(x) + 5\\cos(x) + 4\\tan(x) + C$",
          "$-3\\sin(x) - 5\\cos(x) + 4\\tan(x) + C$",
          "$3\\sin(x) - 5\\cos(x) + 4\\tan(x) + C$",
          "$3\\sin(x) + 5\\cos(x) + 4\\sec(x) + C$"
        ],
        "correct": 0,
        "solution": "Sabemos que $\\int \\cos x\\,dx = \\sin x$, $\\int \\sin x\\,dx = -\\cos x$ y $\\int \\sec^2 x\\,dx = \\tan x$. Con cuidado en el doble signo $-5(-\\cos x) = +5\\cos x$: $3\\sin(x) + 5\\cos(x) + 4\\tan(x) + C$."
      },
      {
        "id": "ii-4",
        "subtopic": "int-polinomios",
        "prompt": "Obtén $\\displaystyle\\int \\dfrac{x^3 - 5}{x^2}\\,dx$ dividiendo primero el integrando:",
        "options": [
          "$\\dfrac{x^2}{2} + \\dfrac{5}{x} + C$",
          "$\\dfrac{x^2}{2} - \\dfrac{5}{x} + C$",
          "$\\dfrac{x^2}{2} - 5\\ln|x| + C$",
          "$x^2 + \\dfrac{5}{x} + C$"
        ],
        "correct": 0,
        "solution": "Separamos la fracción: $\\int (x - 5x^{-2})\\,dx = \\dfrac{x^2}{2} - 5\\cdot\\dfrac{x^{-1}}{-1} + C = \\dfrac{x^2}{2} + \\dfrac{5}{x} + C$."
      },
      {
        "id": "ii-5",
        "subtopic": "int-exp-log",
        "prompt": "Evalúa la integral definida $\\displaystyle\\int_{1}^{e} \\dfrac{3}{x}\\,dx$:",
        "options": [
          "$3$",
          "$3e$",
          "$0$",
          "$3e - 3$"
        ],
        "correct": 0,
        "solution": "La antiderivada es $3\\ln|x|$. Evaluando entre $1$ y $e$: $3\\ln(e) - 3\\ln(1) = 3(1) - 3(0) = 3$."
      }
    ]
  },
  {
    "id": "int-sustitucion",
    "branch": "integral",
    "order": 2,
    "title": "Cambio de Variable y Completar el Diferencial",
    "shortTitle": "2. Sustitución (u-sub)",
    "description": "Integración por sustitución algebraica, ajuste de constantes en el diferencial $du$ e integrales que conducen a logaritmos y exponenciales.",
    "tags": [
      "Cambio de Variable",
      "Completar el Diferencial",
      "Logarítmicas"
    ],
    "questions": [
      {
        "id": "is-1",
        "subtopic": "int-sustitucion",
        "prompt": "Resuelve por sustitución $\\displaystyle\\int \\dfrac{6x}{3x^2 + 5}\\,dx$:",
        "options": [
          "$\\ln(3x^2 + 5) + C$",
          "$6\\ln(3x^2 + 5) + C$",
          "$\\dfrac{1}{2}\\ln(3x^2 + 5) + C$",
          "$\\dfrac{-6x}{(3x^2 + 5)^2} + C$"
        ],
        "correct": 0,
        "solution": "Sea $u = 3x^2 + 5$, entonces $du = 6x\\,dx$. La integral se transforma directamente en $\\int \\frac{du}{u} = \\ln|u| + C = \\ln(3x^2 + 5) + C$."
      },
      {
        "id": "is-2",
        "subtopic": "int-sustitucion",
        "prompt": "Calcula $\\displaystyle\\int x\\,e^{x^2}\\,dx$ completando el diferencial:",
        "options": [
          "$\\dfrac{1}{2}e^{x^2} + C$",
          "$e^{x^2} + C$",
          "$2e^{x^2} + C$",
          "$\\dfrac{x^2}{2}e^{x^2} + C$"
        ],
        "correct": 0,
        "solution": "Elegimos $u = x^2 \\Rightarrow du = 2x\\,dx \\Rightarrow x\\,dx = \\frac{du}{2}$. Integrando: $\\frac{1}{2}\\int e^u\\,du = \\frac{1}{2}e^u + C = \\dfrac{1}{2}e^{x^2} + C$."
      },
      {
        "id": "is-3",
        "subtopic": "int-sustitucion",
        "prompt": "Resuelve $\\displaystyle\\int (4x - 1)^5\\,dx$:",
        "options": [
          "$\\dfrac{(4x - 1)^6}{24} + C$",
          "$\\dfrac{(4x - 1)^6}{6} + C$",
          "$\\dfrac{4(4x - 1)^6}{6} + C$",
          "$20(4x - 1)^4 + C$"
        ],
        "correct": 0,
        "solution": "Sea $u = 4x - 1 \\Rightarrow du = 4\\,dx \\Rightarrow dx = \\frac{du}{4}$. Entonces $\\frac{1}{4}\\int u^5\\,du = \\frac{1}{4}\\cdot\\frac{u^6}{6} + C = \\dfrac{(4x - 1)^6}{24} + C$."
      },
      {
        "id": "is-4",
        "subtopic": "int-sustitucion",
        "prompt": "Calcula $\\displaystyle\\int \\dfrac{\\ln(x)}{x}\\,dx$:",
        "options": [
          "$\\dfrac{(\\ln x)^2}{2} + C$",
          "$\\ln|\\ln x| + C$",
          "$\\dfrac{1}{x^2} + C$",
          "$(\\ln x)^2 + C$"
        ],
        "correct": 0,
        "solution": "Tomamos $u = \\ln(x)$, por lo que $du = \\frac{1}{x}\\,dx$. La integral es $\\int u\\,du = \\frac{u^2}{2} + C = \\dfrac{(\\ln x)^2}{2} + C$."
      },
      {
        "id": "is-5",
        "subtopic": "int-sustitucion",
        "prompt": "Calcula $\\displaystyle\\int \\sin(3x)\\,dx$:",
        "options": [
          "$-\\dfrac{1}{3}\\cos(3x) + C$",
          "$\\dfrac{1}{3}\\cos(3x) + C$",
          "$-3\\cos(3x) + C$",
          "$-\\cos(3x) + C$"
        ],
        "correct": 0,
        "solution": "Sea $u = 3x \\Rightarrow du = 3\\,dx \\Rightarrow dx = \\frac{du}{3}$. Entonces $\\frac{1}{3}\\int \\sin(u)\\,du = -\\frac{1}{3}\\cos(u) + C = -\\dfrac{1}{3}\\cos(3x) + C$."
      }
    ]
  },
  {
    "id": "int-partes",
    "branch": "integral",
    "order": 3,
    "title": "Integración por Partes",
    "shortTitle": "3. Integración por Partes",
    "description": "Aplicación de $\\int u\\,dv = uv - \\int v\\,du$ con la guía ILATE para productos algebraico-trascendentes, logaritmos e inversas.",
    "tags": [
      "ILATE",
      "Algebraica × Exponencial",
      "Logarítmica",
      "Inversas"
    ],
    "questions": [
      {
        "id": "ip-1",
        "subtopic": "int-partes",
        "prompt": "Resuelve por partes $\\displaystyle\\int x\\,e^{3x}\\,dx$:",
        "options": [
          "$\\dfrac{1}{3}xe^{3x} - \\dfrac{1}{9}e^{3x} + C$",
          "$\\dfrac{1}{3}xe^{3x} + \\dfrac{1}{9}e^{3x} + C$",
          "$3xe^{3x} - 9e^{3x} + C$",
          "$\\dfrac{x^2}{2}\\cdot\\dfrac{e^{3x}}{3} + C$"
        ],
        "correct": 0,
        "solution": "Elegimos $u = x$ ($du = dx$) y $dv = e^{3x}dx$ ($v = \\frac{1}{3}e^{3x}$). Aplicamos $uv - \\int v\\,du$: $\\frac{1}{3}xe^{3x} - \\frac{1}{3}\\int e^{3x}dx = \\dfrac{1}{3}xe^{3x} - \\dfrac{1}{9}e^{3x} + C$."
      },
      {
        "id": "ip-2",
        "subtopic": "int-partes",
        "prompt": "Calcula $\\displaystyle\\int x^2\\ln(x)\\,dx$:",
        "options": [
          "$\\dfrac{x^3}{3}\\ln(x) - \\dfrac{x^3}{9} + C$",
          "$\\dfrac{x^3}{3}\\ln(x) + \\dfrac{x^3}{9} + C$",
          "$x^3\\ln(x) - \\dfrac{x^3}{3} + C$",
          "$\\dfrac{x^3}{3}\\ln(x) - \\dfrac{x^2}{2} + C$"
        ],
        "correct": 0,
        "solution": "Por ILATE, $u = \\ln(x)$ ($du = \\frac{1}{x}dx$) y $dv = x^2dx$ ($v = \\frac{x^3}{3}$). Así: $\\frac{x^3}{3}\\ln(x) - \\frac{1}{3}\\int x^2dx = \\dfrac{x^3}{3}\\ln(x) - \\dfrac{x^3}{9} + C$."
      },
      {
        "id": "ip-3",
        "subtopic": "int-partes",
        "prompt": "Encuentra $\\displaystyle\\int x\\cos(x)\\,dx$:",
        "options": [
          "$x\\sin(x) + \\cos(x) + C$",
          "$x\\sin(x) - \\cos(x) + C$",
          "$-x\\sin(x) + \\cos(x) + C$",
          "$\\dfrac{x^2}{2}\\sin(x) + C$"
        ],
        "correct": 0,
        "solution": "Sea $u = x$ ($du = dx$) y $dv = \\cos(x)dx$ ($v = \\sin(x)$): $x\\sin(x) - \\int \\sin(x)dx = x\\sin(x) - (-\\cos x) + C = x\\sin(x) + \\cos(x) + C$."
      },
      {
        "id": "ip-4",
        "subtopic": "int-partes",
        "prompt": "Calcula $\\displaystyle\\int \\ln(x)\\,dx$:",
        "options": [
          "$x\\ln(x) - x + C$",
          "$\\dfrac{1}{x} + C$",
          "$x\\ln(x) + x + C$",
          "$\\dfrac{(\\ln x)^2}{2} + C$"
        ],
        "correct": 0,
        "solution": "Tomamos $u = \\ln(x)$ ($du = \\frac{dx}{x}$) y $dv = dx$ ($v = x$): $x\\ln(x) - \\int x\\cdot\\frac{dx}{x} = x\\ln(x) - \\int dx = x\\ln(x) - x + C$."
      },
      {
        "id": "ip-5",
        "subtopic": "int-partes",
        "prompt": "Resuelve $\\displaystyle\\int \\arctan(x)\\,dx$:",
        "options": [
          "$x\\arctan(x) - \\dfrac{1}{2}\\ln(1 + x^2) + C$",
          "$x\\arctan(x) + \\dfrac{1}{2}\\ln(1 + x^2) + C$",
          "$x\\arctan(x) - \\ln(1 + x^2) + C$",
          "$\\dfrac{1}{1 + x^2} + C$"
        ],
        "correct": 0,
        "solution": "Sea $u = \\arctan(x)$ ($du = \\frac{dx}{1+x^2}$) y $dv = dx$ ($v = x$). Obtenemos $x\\arctan(x) - \\int \\frac{x}{1+x^2}dx$. Con $w = 1+x^2$, $dw = 2x\\,dx$, resulta $x\\arctan(x) - \\dfrac{1}{2}\\ln(1 + x^2) + C$."
      }
    ]
  },
  {
    "id": "int-potencias-trig",
    "branch": "integral",
    "order": 4,
    "title": "Integrales de Potencias Trigonométricas",
    "shortTitle": "4. Potencias Trigonométricas",
    "description": "Uso de identidades pitagóricas ($\\sin^2 x + \\cos^2 x = 1$, $\\sec^2 x = 1 + \\tan^2 x$) y fórmulas de ángulo medio para integrar potencias.",
    "tags": [
      "Seno y Coseno",
      "Tangente y Secante",
      "Ángulo Medio"
    ],
    "questions": [
      {
        "id": "ipt-1",
        "subtopic": "int-potencias-trig",
        "prompt": "Calcula $\\displaystyle\\int \\cos^3(2x)\\sin(2x)\\,dx$:",
        "options": [
          "$-\\dfrac{1}{8}\\cos^4(2x) + C$",
          "$\\dfrac{1}{8}\\cos^4(2x) + C$",
          "$-\\dfrac{1}{4}\\cos^4(2x) + C$",
          "$\\dfrac{1}{4}\\sin^4(2x) + C$"
        ],
        "correct": 0,
        "solution": "Sea $u = \\cos(2x)$, entonces $du = -2\\sin(2x)\\,dx \\Rightarrow \\sin(2x)\\,dx = -\\frac{du}{2}$. Integrando: $-\\frac{1}{2}\\int u^3\\,du = -\\frac{1}{2}\\cdot\\frac{u^4}{4} + C = -\\dfrac{1}{8}\\cos^4(2x) + C$."
      },
      {
        "id": "ipt-2",
        "subtopic": "int-potencias-trig",
        "prompt": "Resuelve $\\displaystyle\\int \\sin^3(x)\\cos^2(x)\\,dx$:",
        "options": [
          "$\\dfrac{1}{5}\\cos^5(x) - \\dfrac{1}{3}\\cos^3(x) + C$",
          "$\\dfrac{1}{3}\\cos^3(x) - \\dfrac{1}{5}\\cos^5(x) + C$",
          "$\\dfrac{1}{4}\\sin^4(x)\\cdot\\dfrac{1}{3}\\cos^3(x) + C$",
          "$-\\dfrac{1}{5}\\sin^5(x) + \\dfrac{1}{3}\\sin^3(x) + C$"
        ],
        "correct": 0,
        "solution": "Separamos un $\\sin(x)$: $\\int (1 - \\cos^2 x)\\cos^2 x\\sin x\\,dx$. Sea $u = \\cos x$, $du = -\\sin x\\,dx$: $-\\int (u^2 - u^4)\\,du = \\frac{u^5}{5} - \\frac{u^3}{3} + C = \\dfrac{1}{5}\\cos^5(x) - \\dfrac{1}{3}\\cos^3(x) + C$."
      },
      {
        "id": "ipt-3",
        "subtopic": "int-potencias-trig",
        "prompt": "Calcula $\\displaystyle\\int \\tan^4(t)\\sec^2(t)\\,dt$:",
        "options": [
          "$\\dfrac{1}{5}\\tan^5(t) + C$",
          "$\\dfrac{1}{4}\\tan^4(t) + C$",
          "$\\dfrac{1}{3}\\sec^3(t) + C$",
          "$4\\tan^3(t)\\sec^2(t) + C$"
        ],
        "correct": 0,
        "solution": "Tomamos $u = \\tan(t) \\Rightarrow du = \\sec^2(t)\\,dt$. Así $\\int u^4\\,du = \\frac{u^5}{5} + C = \\dfrac{1}{5}\\tan^5(t) + C$."
      },
      {
        "id": "ipt-4",
        "subtopic": "int-potencias-trig",
        "prompt": "Usa la identidad de ángulo medio $\\cos^2(x) = \\dfrac{1 + \\cos(2x)}{2}$ para hallar $\\displaystyle\\int \\cos^2(x)\\,dx$:",
        "options": [
          "$\\dfrac{x}{2} + \\dfrac{\\sin(2x)}{4} + C$",
          "$\\dfrac{x}{2} - \\dfrac{\\sin(2x)}{4} + C$",
          "$\\dfrac{x}{2} + \\dfrac{\\sin(2x)}{2} + C$",
          "$\\dfrac{\\cos^3(x)}{3} + C$"
        ],
        "correct": 0,
        "solution": "$\\int \\frac{1 + \\cos(2x)}{2}\\,dx = \\frac{1}{2}\\left(x + \\frac{\\sin(2x)}{2}\\right) + C = \\dfrac{x}{2} + \\dfrac{\\sin(2x)}{4} + C$."
      },
      {
        "id": "ipt-5",
        "subtopic": "int-potencias-trig",
        "prompt": "Calcula $\\displaystyle\\int \\tan^2(x)\\,dx$ usando una identidad pitagórica:",
        "options": [
          "$\\tan(x) - x + C$",
          "$\\tan(x) + x + C$",
          "$\\dfrac{\\tan^3(x)}{3} + C$",
          "$\\sec^2(x) - x + C$"
        ],
        "correct": 0,
        "solution": "Recordamos $\\tan^2(x) = \\sec^2(x) - 1$. Integrando directamente: $\\int (\\sec^2 x - 1)\\,dx = \\tan(x) - x + C$."
      }
    ]
  },
  {
    "id": "int-sust-trig",
    "branch": "integral",
    "order": 5,
    "title": "Sustitución Trigonométrica",
    "shortTitle": "5. Sustitución Trigonométrica",
    "description": "Integrales con radicales $\\sqrt{a^2 - x^2}$, $\\sqrt{x^2 + a^2}$ y $\\sqrt{x^2 - a^2}$ mediante triángulo rectángulo de referencia.",
    "tags": [
      "√(a² - x²)",
      "√(x² + a²)",
      "√(x² - a²)",
      "Triángulo Rectángulo"
    ],
    "questions": [
      {
        "id": "ist-1",
        "subtopic": "int-sust-trig",
        "prompt": "¿Cuál es la sustitución trigonométrica adecuada para eliminar el radical en $\\displaystyle\\int \\dfrac{dx}{\\sqrt{9 - x^2}}$?",
        "options": [
          "$x = 3\\sin(\\theta)$",
          "$x = 3\\tan(\\theta)$",
          "$x = 3\\sec(\\theta)$",
          "$x = 9\\sin(\\theta)$"
        ],
        "correct": 0,
        "solution": "Para la forma $\\sqrt{a^2 - x^2}$ con $a^2 = 9$ ($a = 3$), usamos $x = a\\sin(\\theta) = 3\\sin(\\theta)$, lo que convierte $\\sqrt{9 - 9\\sin^2\\theta} = 3\\cos(\\theta)$."
      },
      {
        "id": "ist-2",
        "subtopic": "int-sust-trig",
        "prompt": "Resuelve mediante sustitución trigonométrica $\\displaystyle\\int \\dfrac{dx}{x^2\\sqrt{9 - x^2}}$:",
        "options": [
          "$-\\dfrac{\\sqrt{9 - x^2}}{9x} + C$",
          "$\\dfrac{\\sqrt{9 - x^2}}{9x} + C$",
          "$-\\dfrac{x}{9\\sqrt{9 - x^2}} + C$",
          "$\\dfrac{1}{3}\\arcsin\\!\\left(\\dfrac{x}{3}\\right) + C$"
        ],
        "correct": 0,
        "solution": "Sea $x = 3\\sin\\theta$, $dx = 3\\cos\\theta\\,d\\theta$, $\\sqrt{9-x^2} = 3\\cos\\theta$. Resulta $\\int \\frac{3\\cos\\theta\\,d\\theta}{9\\sin^2\\theta(3\\cos\\theta)} = \\frac{1}{9}\\int \\csc^2\\theta\\,d\\theta = -\\frac{1}{9}\\cot\\theta + C$. Del triángulo rectángulo, $\\cot\\theta = \\frac{\\sqrt{9-x^2}}{x}$, dando $-\\dfrac{\\sqrt{9 - x^2}}{9x} + C$."
      },
      {
        "id": "ist-3",
        "subtopic": "int-sust-trig",
        "prompt": "Calcula $\\displaystyle\\int \\dfrac{dx}{(x^2 + 4)^{3/2}}$ usando $x = 2\\tan(\\theta)$:",
        "options": [
          "$\\dfrac{x}{4\\sqrt{x^2 + 4}} + C$",
          "$\\dfrac{x}{2\\sqrt{x^2 + 4}} + C$",
          "$\\dfrac{1}{2}\\arctan\\!\\left(\\dfrac{x}{2}\\right) + C$",
          "$-\\dfrac{x}{4\\sqrt{x^2 + 4}} + C$"
        ],
        "correct": 0,
        "solution": "Con $x = 2\\tan\\theta$, $dx = 2\\sec^2\\theta\\,d\\theta$ y $(x^2+4)^{3/2} = (2\\sec\\theta)^3 = 8\\sec^3\\theta$. La integral es $\\frac{2}{8}\\int \\cos\\theta\\,d\\theta = \\frac{1}{4}\\sin\\theta + C$. Del triángulo, $\\sin\\theta = \\frac{x}{\\sqrt{x^2+4}}$, por tanto $\\dfrac{x}{4\\sqrt{x^2+4}} + C$."
      },
      {
        "id": "ist-4",
        "subtopic": "int-sust-trig",
        "prompt": "Al sustituir $x = 4\\sec(\\theta)$ en $\\displaystyle\\int \\dfrac{\\sqrt{x^2 - 16}}{x}\\,dx$ (con $x > 4$), ¿qué integral trigonométrica se obtiene?",
        "options": [
          "$4\\displaystyle\\int \\tan^2(\\theta)\\,d\\theta$",
          "$4\\displaystyle\\int \\sec^2(\\theta)\\,d\\theta$",
          "$\\displaystyle\\int \\tan(\\theta)\\sec(\\theta)\\,d\\theta$",
          "$16\\displaystyle\\int \\tan^2(\\theta)\\,d\\theta$"
        ],
        "correct": 0,
        "solution": "Con $x = 4\\sec\\theta$, $dx = 4\\sec\\theta\\tan\\theta\\,d\\theta$ y $\\sqrt{x^2 - 16} = 4\\tan\\theta$. Sustituyendo: $\\int \\frac{4\\tan\\theta}{4\\sec\\theta}\\cdot 4\\sec\\theta\\tan\\theta\\,d\\theta = 4\\int \\tan^2(\\theta)\\,d\\theta$."
      },
      {
        "id": "ist-5",
        "subtopic": "int-sust-trig",
        "prompt": "Evalúa la integral $\\displaystyle\\int \\dfrac{dx}{\\sqrt{25 - x^2}}$:",
        "options": [
          "$\\arcsin\\!\\left(\\dfrac{x}{5}\\right) + C$",
          "$\\dfrac{1}{5}\\arcsin\\!\\left(\\dfrac{x}{5}\\right) + C$",
          "$\\arctan\\!\\left(\\dfrac{x}{5}\\right) + C$",
          "$\\dfrac{1}{5}\\ln\\!\\left|25 - x^2\\right| + C$"
        ],
        "correct": 0,
        "solution": "Usando $x = 5\\sin\\theta$, $dx = 5\\cos\\theta\\,d\\theta$, $\\sqrt{25-x^2} = 5\\cos\\theta$: $\\int \\frac{5\\cos\\theta}{5\\cos\\theta}\\,d\\theta = \\int d\\theta = \\theta + C = \\arcsin\\!\\left(\\dfrac{x}{5}\\right) + C$."
      }
    ]
  }
];

const REINFORCEMENT_BANK = [
  {
    "id": "reinf-alg-1",
    "subtopic": "algebra",
    "formulaTip": "Diferencia de cuadrados: $a^2 - b^2 = (a - b)(a + b)$. Trinomio $x^2 + bx + c = (x + p)(x + q)$ con $p+q=b, pq=c$.",
    "prompt": "Refuerzo — Factoriza completamente $x^2 - 5x - 14$:",
    "options": [
      "$(x - 7)(x + 2)$",
      "$(x + 7)(x - 2)$",
      "$(x - 7)(x - 2)$",
      "$(x - 14)(x + 1)$"
    ],
    "correct": 0,
    "hint": "Busca dos números que multiplicados den $-14$ y sumados den $-5$.",
    "solution": "Los números son $-7$ y $+2$ porque $(-7)(2) = -14$ y $-7 + 2 = -5$. Por lo tanto: $(x - 7)(x + 2)$."
  },
  {
    "id": "reinf-alg-2",
    "subtopic": "algebra",
    "formulaTip": "Factor común primero, luego diferencia de cuadrados o cancelación válida.",
    "prompt": "Refuerzo — Simplifica $\\dfrac{x^2 - 16}{x^2 + 4x}$ para $x \\neq 0, -4$:",
    "options": [
      "$\\dfrac{x - 4}{x}$",
      "$\\dfrac{x + 4}{x}$",
      "$x - 4$",
      "$-\\dfrac{4}{x}$"
    ],
    "correct": 0,
    "hint": "Factoriza numerador como $(x-4)(x+4)$ y denominador sacando factor común $x$.",
    "solution": "$\\dfrac{(x - 4)(x + 4)}{x(x + 4)} = \\dfrac{x - 4}{x}$ al cancelar $(x + 4)$."
  },
  {
    "id": "reinf-exp-1",
    "subtopic": "exponentes",
    "formulaTip": "Leyes clave: $(a^m)^n = a^{mn}$, $a^m \\cdot a^n = a^{m+n}$, $\\dfrac{a^m}{a^n} = a^{m-n}$ y $a^{-n} = \\dfrac{1}{a^n}$.",
    "prompt": "Refuerzo — Simplifica $\\dfrac{(3x^2)^3}{9x^4}$ ($x \\neq 0$):",
    "options": [
      "$3x^2$",
      "$x^2$",
      "$3x^4$",
      "$9x^2$"
    ],
    "correct": 0,
    "hint": "Recuerda elevar también el coeficiente: $3^3 = 27$ y $(x^2)^3 = x^6$.",
    "solution": "$(3x^2)^3 = 27x^6$. Dividiendo entre $9x^4$: $\\dfrac{27}{9}x^{6-4} = 3x^2$."
  },
  {
    "id": "reinf-exp-2",
    "subtopic": "exponentes",
    "formulaTip": "Exponente fraccionario negativo: $a^{-m/n} = \\dfrac{1}{(\\sqrt[n]{a})^m}$.",
    "prompt": "Refuerzo — Calcula el valor exacto de $16^{-3/4}$:",
    "options": [
      "$\\dfrac{1}{8}$",
      "$-8$",
      "$\\dfrac{1}{12}$",
      "$-\\dfrac{1}{8}$"
    ],
    "correct": 0,
    "hint": "Primero saca la raíz cuarta de $16$ (que es $2$), luego elévala al cubo e invierte por el signo negativo.",
    "solution": "$16^{-3/4} = \\dfrac{1}{(\\sqrt[4]{16})^3} = \\dfrac{1}{2^3} = \\dfrac{1}{8}$."
  },
  {
    "id": "reinf-log-1",
    "subtopic": "logaritmos",
    "formulaTip": "$\\ln(AB) = \\ln A + \\ln B$, $\\ln(A/B) = \\ln A - \\ln B$, $\\ln(A^k) = k\\ln A$, y $\\ln(e^u) = u$.",
    "prompt": "Refuerzo — Expande $\\ln(e^4 x^2)$ para $x > 0$:",
    "options": [
      "$4 + 2\\ln(x)$",
      "$4\\ln(x^2)$",
      "$e^4 + 2\\ln(x)$",
      "$8\\ln(x)$"
    ],
    "correct": 0,
    "hint": "Separa el producto en una suma de logaritmos y recuerda que $\\ln(e^4) = 4$.",
    "solution": "$\\ln(e^4 x^2) = \\ln(e^4) + \\ln(x^2) = 4 + 2\\ln(x)$."
  },
  {
    "id": "reinf-log-2",
    "subtopic": "logaritmos",
    "formulaTip": "Para despejar $x$ en $e^{ax+b} = c$, aplica $\\ln$ en ambos lados.",
    "prompt": "Refuerzo — Despeja $x$ en la ecuación $e^{3x} = 10$:",
    "options": [
      "$x = \\dfrac{\\ln(10)}{3}$",
      "$x = \\ln\\!\\left(\\dfrac{10}{3}\\right)$",
      "$x = 3\\ln(10)$",
      "$x = \\dfrac{10}{3e}$"
    ],
    "correct": 0,
    "hint": "Aplica $\\ln$ a ambos lados para bajar el exponente $3x$.",
    "solution": "$\\ln(e^{3x}) = \\ln(10) \\Rightarrow 3x = \\ln(10) \\Rightarrow x = \\dfrac{\\ln(10)}{3}$."
  },
  {
    "id": "reinf-rad-1",
    "subtopic": "radicales",
    "formulaTip": "Convierte radicales a exponentes fraccionarios: $\\sqrt[n]{x^m} = x^{m/n}$.",
    "prompt": "Refuerzo — Expresa $x \\cdot \\sqrt{x}$ como una sola potencia de $x$ ($x > 0$):",
    "options": [
      "$x^{3/2}$",
      "$x^{1/2}$",
      "$x^{2/3}$",
      "$x^2$"
    ],
    "correct": 0,
    "hint": "Escribe $x = x^1$ y $\\sqrt{x} = x^{1/2}$, luego suma los exponentes.",
    "solution": "$x^1 \\cdot x^{1/2} = x^{1 + 1/2} = x^{3/2}$."
  },
  {
    "id": "reinf-rad-2",
    "subtopic": "radicales",
    "formulaTip": "Racionalización por conjugado: $(\\sqrt{a} - \\sqrt{b})(\\sqrt{a} + \\sqrt{b}) = a - b$.",
    "prompt": "Refuerzo — Racionaliza $\\dfrac{4}{\\sqrt{7} - \\sqrt{3}}$:",
    "options": [
      "$\\sqrt{7} + \\sqrt{3}$",
      "$\\sqrt{7} - \\sqrt{3}$",
      "$4(\\sqrt{7} + \\sqrt{3})$",
      "$\\dfrac{\\sqrt{7} + \\sqrt{3}}{4}$"
    ],
    "correct": 0,
    "hint": "Multiplica numerador y denominador por $(\\sqrt{7} + \\sqrt{3})$.",
    "solution": "$\\dfrac{4(\\sqrt{7} + \\sqrt{3})}{7 - 3} = \\dfrac{4(\\sqrt{7} + \\sqrt{3})}{4} = \\sqrt{7} + \\sqrt{3}$."
  },
  {
    "id": "reinf-fun-1",
    "subtopic": "funciones",
    "formulaTip": "Dominio: radicandos de raíz par $\\ge 0$, denominadores $\\neq 0$, argumentos de logaritmo $> 0$.",
    "prompt": "Refuerzo — ¿Cuál es el dominio de $f(x) = \\sqrt{x + 4}$?",
    "options": [
      "$[-4, \\infty)$",
      "$(-4, \\infty)$",
      "$[4, \\infty)$",
      "$(-\\infty, -4]$"
    ],
    "correct": 0,
    "hint": "Plantea la desigualdad $x + 4 \\ge 0$.",
    "solution": "Exigimos $x + 4 \\ge 0 \\Rightarrow x \\ge -4$, es decir $[-4, \\infty)$."
  },
  {
    "id": "reinf-fun-2",
    "subtopic": "funciones",
    "formulaTip": "Composición: $(f \\circ g)(x) = f(g(x))$ significa sustituir toda $x$ de $f$ por $g(x)$.",
    "prompt": "Refuerzo — Si $f(x) = 2x + 3$ y $g(x) = x^2$, halla $f(g(x))$:",
    "options": [
      "$2x^2 + 3$",
      "$(2x + 3)^2$",
      "$4x^2 + 9$",
      "$2x^3 + 3x^2$"
    ],
    "correct": 0,
    "hint": "Inserta $x^2$ en el lugar donde aparece $x$ dentro de $f(x) = 2x + 3$.",
    "solution": "$f(g(x)) = 2(x^2) + 3 = 2x^2 + 3$."
  },
  {
    "id": "reinf-fder-1",
    "subtopic": "fund-derivacion",
    "formulaTip": "Regla de la potencia: $\\dfrac{d}{dx}(cx^n) = cnx^{n-1}$. La derivada de una constante es $0$.",
    "prompt": "Refuerzo — Calcula la derivada de $f(x) = 4x^3 - 7x + 11$:",
    "options": [
      "$12x^2 - 7$",
      "$12x^2 - 7x$",
      "$4x^2 - 7$",
      "$12x^2 - 7 + 11$"
    ],
    "correct": 0,
    "hint": "Baja el exponente $3$ multiplicando al $4$ y recuerda que la derivada de $11$ es $0$.",
    "solution": "$f'(x) = 4(3x^2) - 7(1) + 0 = 12x^2 - 7$."
  },
  {
    "id": "reinf-fder-2",
    "subtopic": "fund-derivacion",
    "formulaTip": "Recta tangente en $(a, f(a))$: $y - f(a) = f'(a)(x - a)$.",
    "prompt": "Refuerzo — ¿Cuál es la pendiente de la recta tangente a $f(x) = 3x^2 - 2x$ en $x = 2$?",
    "options": [
      "$10$",
      "$8$",
      "$12$",
      "$6$"
    ],
    "correct": 0,
    "hint": "Primero calcula $f'(x)$ y luego sustituye $x = 2$.",
    "solution": "$f'(x) = 6x - 2$. Evaluando en $x = 2$: $m = f'(2) = 6(2) - 2 = 10$."
  },
  {
    "id": "reinf-fint-1",
    "subtopic": "fund-integracion",
    "formulaTip": "Potencia en integrales: $\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1} + C$ (para $n \\neq -1$).",
    "prompt": "Refuerzo — Calcula $\\displaystyle\\int (8x^3 - 2x)\\,dx$:",
    "options": [
      "$2x^4 - x^2 + C$",
      "$24x^2 - 2 + C$",
      "$8x^4 - 2x^2 + C$",
      "$2x^4 - 2x^2 + C$"
    ],
    "correct": 0,
    "hint": "Suma $1$ a cada exponente y divide entre el nuevo exponente.",
    "solution": "$\\dfrac{8x^4}{4} - \\dfrac{2x^2}{2} + C = 2x^4 - x^2 + C$."
  },
  {
    "id": "reinf-fint-2",
    "subtopic": "fund-integracion",
    "formulaTip": "Teorema Fundamental del Cálculo: $\\int_a^b f(x)\\,dx = F(b) - F(a)$.",
    "prompt": "Refuerzo — Evalúa $\\displaystyle\\int_{1}^{3} 2x\\,dx$:",
    "options": [
      "$8$",
      "$9$",
      "$6$",
      "$10$"
    ],
    "correct": 0,
    "hint": "La antiderivada de $2x$ es $x^2$. Evalúa $3^2 - 1^2$.",
    "solution": "$\\left[x^2\\right]_1^3 = 3^2 - 1^2 = 9 - 1 = 8$."
  },
  {
    "id": "reinf-dpot-1",
    "subtopic": "diff-potencia",
    "formulaTip": "Antes de derivar raíces o variables en el denominador, pásalas a exponente fraccionario/negativo.",
    "prompt": "Refuerzo — Deriva $f(x) = 6\\sqrt{x} - \\dfrac{3}{x}$:",
    "options": [
      "$\\dfrac{3}{\\sqrt{x}} + \\dfrac{3}{x^2}$",
      "$\\dfrac{3}{\\sqrt{x}} - \\dfrac{3}{x^2}$",
      "$3\\sqrt{x} + \\dfrac{3}{x^2}$",
      "$\\dfrac{6}{\\sqrt{x}} + 3x^{-2}$"
    ],
    "correct": 0,
    "hint": "Reescribe como $6x^{1/2} - 3x^{-1}$ y aplica la regla de la potencia cuidando el signo de $-(-1)$.",
    "solution": "$f'(x) = 6\\left(\\frac{1}{2}x^{-1/2}\\right) - 3(-1x^{-2}) = 3x^{-1/2} + 3x^{-2} = \\dfrac{3}{\\sqrt{x}} + \\dfrac{3}{x^2}$."
  },
  {
    "id": "reinf-dpc-1",
    "subtopic": "diff-producto-cociente",
    "formulaTip": "Cociente: $\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$. ¡El orden del numerador importa por el signo menos!",
    "prompt": "Refuerzo — Deriva $y = \\dfrac{2x + 1}{x - 3}$:",
    "options": [
      "$\\dfrac{-7}{(x - 3)^2}$",
      "$\\dfrac{7}{(x - 3)^2}$",
      "$\\dfrac{4x - 5}{(x - 3)^2}$",
      "$2$"
    ],
    "correct": 0,
    "hint": "Usa $u = 2x+1$ ($u'=2$) y $v = x-3$ ($v'=1$).",
    "solution": "$y' = \\dfrac{2(x - 3) - (2x + 1)(1)}{(x - 3)^2} = \\dfrac{2x - 6 - 2x - 1}{(x - 3)^2} = \\dfrac{-7}{(x - 3)^2}$."
  },
  {
    "id": "reinf-dtrig-1",
    "subtopic": "diff-trig",
    "formulaTip": "$(\\sin x)' = \\cos x$, $(\\cos x)' = -\\sin x$, $(\\tan x)' = \\sec^2 x$, $(\\sec x)' = \\sec x\\tan x$.",
    "prompt": "Refuerzo — Calcula la derivada de $f(x) = 5\\cos(x) + 3\\tan(x)$:",
    "options": [
      "$-5\\sin(x) + 3\\sec^2(x)$",
      "$5\\sin(x) + 3\\sec^2(x)$",
      "$-5\\sin(x) + 3\\sec(x)\\tan(x)$",
      "$-5\\cos(x) + 3\\sec^2(x)$"
    ],
    "correct": 0,
    "hint": "Todas las co-funciones (cos, cot, csc) llevan signo negativo al derivarse.",
    "solution": "$f'(x) = 5(-\\sin x) + 3\\sec^2 x = -5\\sin(x) + 3\\sec^2(x)$."
  },
  {
    "id": "reinf-dexplog-1",
    "subtopic": "diff-exp-log",
    "formulaTip": "$(e^x)' = e^x$, $(a^x)' = a^x\\ln(a)$, $(\\ln x)' = \\dfrac{1}{x}$.",
    "prompt": "Refuerzo — Deriva $f(x) = 2^x + 7\\ln(x)$:",
    "options": [
      "$2^x\\ln(2) + \\dfrac{7}{x}$",
      "$x\\cdot 2^{x-1} + \\dfrac{7}{x}$",
      "$\\dfrac{2^x}{\\ln(2)} + \\dfrac{7}{x}$",
      "$2^x\\ln(2) + 7\\ln(x)$"
    ],
    "correct": 0,
    "hint": "No confundas $2^x$ (exponencial, multiplica por $\\ln 2$) con $x^2$ (potencia).",
    "solution": "$f'(x) = 2^x\\ln(2) + \\dfrac{7}{x}$."
  },
  {
    "id": "reinf-dinv-1",
    "subtopic": "diff-inversas",
    "formulaTip": "$(\\arcsin x)' = \\dfrac{1}{\\sqrt{1-x^2}}$, $(\\arctan x)' = \\dfrac{1}{1+x^2}$.",
    "prompt": "Refuerzo — Deriva $f(x) = 4\\arctan(x) + 2\\arcsin(x)$:",
    "options": [
      "$\\dfrac{4}{1 + x^2} + \\dfrac{2}{\\sqrt{1 - x^2}}$",
      "$\\dfrac{4}{\\sqrt{1 - x^2}} + \\dfrac{2}{1 + x^2}$",
      "$\\dfrac{4}{1 - x^2} + \\dfrac{2}{\\sqrt{1 + x^2}}$",
      "$-\\dfrac{4}{1 + x^2} + \\dfrac{2}{\\sqrt{1 - x^2}}$"
    ],
    "correct": 0,
    "hint": "Recuerda que $\\arctan(x)$ NO lleva raíz cuadrada en el denominador, mientras $\\arcsin(x)$ sí.",
    "solution": "$f'(x) = \\dfrac{4}{1 + x^2} + \\dfrac{2}{\\sqrt{1 - x^2}}$."
  },
  {
    "id": "reinf-dcad-1",
    "subtopic": "diff-cadena",
    "formulaTip": "Regla de la cadena: $\\dfrac{d}{dx}[f(g(x))] = f'(g(x))\\cdot g'(x)$. ¡Nunca olvides multiplicar por la derivada interna!",
    "prompt": "Refuerzo — Deriva $y = (5x - 3)^4 + e^{3x}$:",
    "options": [
      "$20(5x - 3)^3 + 3e^{3x}$",
      "$4(5x - 3)^3 + e^{3x}$",
      "$20(5x - 3)^3 + e^{3x}$",
      "$4(5)^3 + 3e^{3x}$"
    ],
    "correct": 0,
    "hint": "Multiplica por la derivada interna de $(5x - 3)$, que es $5$, y por la de $3x$, que es $3$.",
    "solution": "$y' = 4(5x - 3)^3(5) + e^{3x}(3) = 20(5x - 3)^3 + 3e^{3x}$."
  },
  {
    "id": "reinf-dimp-1",
    "subtopic": "diff-implicita",
    "formulaTip": "En derivación implícita, cada vez que derives un término con $y$, multiplica por $\\dfrac{dy}{dx}$.",
    "prompt": "Refuerzo — Halla $\\dfrac{dy}{dx}$ si $3x^2 + y^3 = 10$:",
    "options": [
      "$-\\dfrac{2x}{y^2}$",
      "$\\dfrac{2x}{y^2}$",
      "$-\\dfrac{6x}{y^3}$",
      "$\\dfrac{10 - 6x}{3y^2}$"
    ],
    "correct": 0,
    "hint": "Deriva ambos lados respecto a $x$: $6x + 3y^2 y' = 0$ y despeja $y'$.",
    "solution": "$6x + 3y^2\\dfrac{dy}{dx} = 0 \\Rightarrow \\dfrac{dy}{dx} = -\\dfrac{6x}{3y^2} = -\\dfrac{2x}{y^2}$."
  },
  {
    "id": "reinf-dext-1",
    "subtopic": "diff-extremos",
    "formulaTip": "Los números críticos ocurren donde $f'(x) = 0$ o $f'(x)$ no existe.",
    "prompt": "Refuerzo — Encuentra el número crítico de $f(x) = x^2 - 8x + 15$:",
    "options": [
      "$x = 4$",
      "$x = -4$",
      "$x = 8$",
      "$x = 3$ y $x = 5$"
    ],
    "correct": 0,
    "hint": "Deriva $f(x)$ e iguala $f'(x) = 0$. (Cuidado: $3$ y $5$ son las raíces de $f$, no los críticos).",
    "solution": "$f'(x) = 2x - 8 = 0 \\Rightarrow x = 4$."
  },
  {
    "id": "reinf-dopt-1",
    "subtopic": "diff-optimizacion",
    "formulaTip": "Pasos de optimización: (1) Función objetivo, (2) Restricción para dejar 1 variable, (3) Derivar e igualar a $0$.",
    "prompt": "Refuerzo — Encuentra dos números positivos cuya suma sea $20$ y cuyo producto $P$ sea máximo:",
    "options": [
      "$10$ y $10$ ($P = 100$)",
      "$12$ y $8$ ($P = 96$)",
      "$15$ y $5$ ($P = 75$)",
      "$20$ y $0$ ($P = 0$)"
    ],
    "correct": 0,
    "hint": "Escribe $y = 20 - x$, entonces $P(x) = x(20 - x) = 20x - x^2$. Deriva e iguala a $0$.",
    "solution": "$P'(x) = 20 - 2x = 0 \\Rightarrow x = 10$, luego $y = 20 - 10 = 10$. El producto máximo es $100$."
  },
  {
    "id": "reinf-ipol-1",
    "subtopic": "int-polinomios",
    "formulaTip": "$\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1} + C$. Convierte $\\sqrt{x} = x^{1/2}$ y $\\dfrac{1}{x^2} = x^{-2}$.",
    "prompt": "Refuerzo — Calcula $\\displaystyle\\int \\left(5x^4 + \\dfrac{2}{x^2}\\right)dx$:",
    "options": [
      "$x^5 - \\dfrac{2}{x} + C$",
      "$x^5 + \\dfrac{2}{x} + C$",
      "$20x^3 - \\dfrac{4}{x^3} + C$",
      "$x^5 + 2\\ln|x| + C$"
    ],
    "correct": 0,
    "hint": "Reescribe $\\frac{2}{x^2} = 2x^{-2}$ y aplica $\\frac{x^{-2+1}}{-2+1} = -x^{-1}$.",
    "solution": "$\\dfrac{5x^5}{5} + 2\\cdot\\dfrac{x^{-1}}{-1} + C = x^5 - \\dfrac{2}{x} + C$."
  },
  {
    "id": "reinf-iexplog-1",
    "subtopic": "int-exp-log",
    "formulaTip": "$\\int e^x\\,dx = e^x + C$, $\\int a^x\\,dx = \\dfrac{a^x}{\\ln a} + C$, $\\int \\dfrac{1}{x}\\,dx = \\ln|x| + C$.",
    "prompt": "Refuerzo — Resuelve $\\displaystyle\\int \\left(3^x + \\dfrac{5}{x}\\right)dx$:",
    "options": [
      "$\\dfrac{3^x}{\\ln(3)} + 5\\ln|x| + C$",
      "$3^x\\ln(3) + 5\\ln|x| + C$",
      "$\\dfrac{3^{x+1}}{x+1} + 5\\ln|x| + C$",
      "$\\dfrac{3^x}{\\ln(3)} - \\dfrac{5}{x^2} + C$"
    ],
    "correct": 0,
    "hint": "Al integrar $a^x$ se DIVIDE entre $\\ln(a)$ (al derivar se multiplicaba).",
    "solution": "$\\int 3^x\\,dx + 5\\int \\frac{1}{x}\\,dx = \\dfrac{3^x}{\\ln(3)} + 5\\ln|x| + C$."
  },
  {
    "id": "reinf-itrig-1",
    "subtopic": "int-trig-basicas",
    "formulaTip": "$\\int \\sin x\\,dx = -\\cos x + C$, $\\int \\cos x\\,dx = \\sin x + C$, $\\int \\sec^2 x\\,dx = \\tan x + C$.",
    "prompt": "Refuerzo — Calcula $\\displaystyle\\int (2\\sin(x) + 6\\cos(x))\\,dx$:",
    "options": [
      "$-2\\cos(x) + 6\\sin(x) + C$",
      "$2\\cos(x) - 6\\sin(x) + C$",
      "$2\\cos(x) + 6\\sin(x) + C$",
      "$-2\\cos(x) - 6\\sin(x) + C$"
    ],
    "correct": 0,
    "hint": "Verifica derivando tu respuesta: la derivada de $-2\\cos x$ es $+2\\sin x$.",
    "solution": "$2(-\\cos x) + 6(\\sin x) + C = -2\\cos(x) + 6\\sin(x) + C$."
  },
  {
    "id": "reinf-isust-1",
    "subtopic": "int-sustitucion",
    "formulaTip": "Si $u = g(x)$, entonces $du = g'(x)\\,dx$. Ajusta la constante que falte dividiendo fuera de la integral.",
    "prompt": "Refuerzo — Resuelve $\\displaystyle\\int e^{5x}\\,dx$:",
    "options": [
      "$\\dfrac{1}{5}e^{5x} + C$",
      "$5e^{5x} + C$",
      "$e^{5x} + C$",
      "$\\dfrac{1}{5}e^{5x+1} + C$"
    ],
    "correct": 0,
    "hint": "Usa $u = 5x \\Rightarrow du = 5\\,dx \\Rightarrow dx = \\frac{du}{5}$.",
    "solution": "$\\frac{1}{5}\\int e^u\\,du = \\dfrac{1}{5}e^{5x} + C$."
  },
  {
    "id": "reinf-ipart-1",
    "subtopic": "int-partes",
    "formulaTip": "Integración por partes: $\\int u\\,dv = uv - \\int v\\,du$. Prioridad para $u$: ILATE (Inversa, Logarítmica, Algebraica, Trigonométrica, Exponencial).",
    "prompt": "Refuerzo — Calcula $\\displaystyle\\int x\\,e^{x}\\,dx$:",
    "options": [
      "$xe^x - e^x + C$",
      "$xe^x + e^x + C$",
      "$\\dfrac{x^2}{2}e^x + C$",
      "$e^x - xe^x + C$"
    ],
    "correct": 0,
    "hint": "Toma $u = x$ ($du = dx$) y $dv = e^x\\,dx$ ($v = e^x$).",
    "solution": "$uv - \\int v\\,du = xe^x - \\int e^x\\,dx = xe^x - e^x + C$."
  },
  {
    "id": "reinf-ipot-1",
    "subtopic": "int-potencias-trig",
    "formulaTip": "En $\\int \\sin^m x\\cos^n x\\,dx$, si hay una potencia junto a su diferencial inmediato, sustituye directo; si no, usa $\\sin^2 x + \\cos^2 x = 1$.",
    "prompt": "Refuerzo — Calcula $\\displaystyle\\int \\sin^4(x)\\cos(x)\\,dx$:",
    "options": [
      "$\\dfrac{1}{5}\\sin^5(x) + C$",
      "$-\\dfrac{1}{5}\\sin^5(x) + C$",
      "$\\dfrac{1}{5}\\cos^5(x) + C$",
      "$4\\sin^3(x)\\cos(x) + C$"
    ],
    "correct": 0,
    "hint": "El diferencial de $u = \\sin(x)$ es exactamente $du = \\cos(x)\\,dx$.",
    "solution": "Con $u = \\sin(x)$, $du = \\cos(x)\\,dx$: $\\int u^4\\,du = \\dfrac{u^5}{5} + C = \\dfrac{1}{5}\\sin^5(x) + C$."
  },
  {
    "id": "reinf-ist-1",
    "subtopic": "int-sust-trig",
    "formulaTip": "Tabla clave: $\\sqrt{a^2 - x^2} \\Rightarrow x = a\\sin\\theta$; $\\sqrt{x^2 + a^2} \\Rightarrow x = a\\tan\\theta$; $\\sqrt{x^2 - a^2} \\Rightarrow x = a\\sec\\theta$.",
    "prompt": "Refuerzo — ¿Qué sustitución trigonométrica corresponde al radical $\\sqrt{x^2 + 16}$?",
    "options": [
      "$x = 4\\tan(\\theta)$",
      "$x = 4\\sin(\\theta)$",
      "$x = 4\\sec(\\theta)$",
      "$x = 16\\tan(\\theta)$"
    ],
    "correct": 0,
    "hint": "Identifica $a^2 = 16 \\Rightarrow a = 4$ y la forma suma de cuadrados $\\sqrt{x^2 + a^2}$.",
    "solution": "Para $\\sqrt{x^2 + a^2}$ usamos $x = a\\tan(\\theta) = 4\\tan(\\theta)$ porque $1 + \\tan^2\\theta = \\sec^2\\theta$."
  }
];

/* ==========================================================================
   Mr. Integralis - Motor de Aplicación Educativa (Vanilla JS ES6+)
   - Examen Diagnóstico configurable (10, 15, 20, 25 o 30 preguntas)
   - Procedimiento obligatorio en cada pregunta
   - Regla estricta del 80% para desbloquear el siguiente tema
   - Detección automática de fallos y módulo interactivo de reforzamiento
   - Persistencia completa en localStorage
   ========================================================================== */

const STORAGE_KEY = 'mr_integralis_state_v1';
const PASSING_THRESHOLD = 80;
const MIN_PROCEDURE_LENGTH = 8;

const DIAGNOSTIC_META = {
  id: 'diagnostico',
  branch: 'diagnostico',
  order: 0,
  title: 'Examen Diagnóstico Inicial',
  shortTitle: 'Examen Diagnóstico',
  description: 'Evalúa las 7 áreas fundamentales de precálculo y fundamentos de Cálculo Diferencial e Integral.'
};

const ALL_MODULES = [
  DIAGNOSTIC_META,
  ...DIFFERENTIAL_TOPICS,
  ...INTEGRAL_TOPICS
];

const MATH_SYMBOLS = [
  { label: 'x²', value: '^2' },
  { label: 'x³', value: '^3' },
  { label: '√()', value: '√()' },
  { label: '∫', value: '∫ ' },
  { label: 'd/dx', value: 'd/dx ' },
  { label: 'ln()', value: 'ln()' },
  { label: 'e^x', value: 'e^' },
  { label: 'π', value: 'π' },
  { label: '·', value: ' · ' },
  { label: '±', value: ' ± ' },
  { label: '→', value: ' → ' },
  { label: '⇒', value: ' ⇒ ' }
];

// Estado global persistente y de sesión
let appState = loadState();
let selectedDiagnosticCount = 10;
let activeQuiz = null; // { moduleId, title, branchLabel, questions, currentIndex, answers, procedures, startTime, timerInterval }
let currentReviewAttempt = null;
let currentReviewFilter = 'all';

/* ==========================================================================
   1. PERSISTENCIA EN LOCALSTORAGE
   ========================================================================== */
function getDefaultState() {
  return {
    studentName: '',
    topicStatus: {}, // { [moduleId]: { bestScore, lastScore, passed, attempts, needsReinforcement, weakSubtopics, reinforcementIds, reinforcementSolved, lastAttemptId, updatedAt } }
    history: []      // [{ id, moduleId, title, branch, date, correctCount, totalCount, percentage, passed, weakSubtopics, items }]
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw);
    return {
      ...getDefaultState(),
      ...parsed,
      topicStatus: parsed.topicStatus || {},
      history: Array.isArray(parsed.history) ? parsed.history : []
    };
  } catch (e) {
    console.warn('No se pudo leer localStorage, iniciando estado limpio.', e);
    return getDefaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (e) {
    console.warn('No se pudo guardar en localStorage:', e);
  }
}

/* ==========================================================================
   2. REGLAS DE DESBLOQUEO (REGLA DEL 80%)
   ========================================================================== */
function getTopicStatus(moduleId) {
  return appState.topicStatus[moduleId] || null;
}

function isModulePassed(moduleId) {
  const st = getTopicStatus(moduleId);
  return Boolean(st && st.passed);
}

function isModuleUnlocked(moduleId) {
  if (moduleId === 'diagnostico') return true;

  // Para iniciar Cálculo Diferencial o Integral, primero debe aprobar el Diagnóstico (>= 80%)
  const diagPassed = isModulePassed('diagnostico');

  const diffIdx = DIFFERENTIAL_TOPICS.findIndex(t => t.id === moduleId);
  if (diffIdx !== -1) {
    if (diffIdx === 0) return diagPassed;
    return isModulePassed(DIFFERENTIAL_TOPICS[diffIdx - 1].id);
  }

  const intIdx = INTEGRAL_TOPICS.findIndex(t => t.id === moduleId);
  if (intIdx !== -1) {
    if (intIdx === 0) return diagPassed;
    return isModulePassed(INTEGRAL_TOPICS[intIdx - 1].id);
  }

  return false;
}

function getPrerequisiteMessage(moduleId) {
  if (moduleId === 'diagnostico') return '';
  const diffIdx = DIFFERENTIAL_TOPICS.findIndex(t => t.id === moduleId);
  if (diffIdx === 0) return 'Aprueba primero el Examen Diagnóstico con ≥ 80% para desbloquear Cálculo Diferencial.';
  if (diffIdx > 0) return `Aprueba primero "${DIFFERENTIAL_TOPICS[diffIdx - 1].title}" con ≥ 80% para desbloquear este tema.`;

  const intIdx = INTEGRAL_TOPICS.findIndex(t => t.id === moduleId);
  if (intIdx === 0) return 'Aprueba primero el Examen Diagnóstico con ≥ 80% para desbloquear Cálculo Integral.';
  if (intIdx > 0) return `Aprueba primero "${INTEGRAL_TOPICS[intIdx - 1].title}" con ≥ 80% para desbloquear este tema.`;
  return '';
}

function getNextModule(moduleId) {
  if (moduleId === 'diagnostico') {
    return {
      label: 'Comenzar Cálculo Diferencial (Reglas Básicas)',
      targetModuleId: DIFFERENTIAL_TOPICS[0].id,
      secondaryLabel: 'Ir a Cálculo Integral (Integrales Inmediatas)',
      secondaryModuleId: INTEGRAL_TOPICS[0].id
    };
  }
  const diffIdx = DIFFERENTIAL_TOPICS.findIndex(t => t.id === moduleId);
  if (diffIdx !== -1 && diffIdx < DIFFERENTIAL_TOPICS.length - 1) {
    const next = DIFFERENTIAL_TOPICS[diffIdx + 1];
    return { label: `Siguiente tema: ${next.title}`, targetModuleId: next.id };
  }
  const intIdx = INTEGRAL_TOPICS.findIndex(t => t.id === moduleId);
  if (intIdx !== -1 && intIdx < INTEGRAL_TOPICS.length - 1) {
    const next = INTEGRAL_TOPICS[intIdx + 1];
    return { label: `Siguiente tema: ${next.title}`, targetModuleId: next.id };
  }
  return null;
}

function getModuleMeta(moduleId) {
  return ALL_MODULES.find(m => m.id === moduleId) || null;
}

/* ==========================================================================
   3. RENDERIZADO MATEMÁTICO (KATEX CON RESPALDO LIMPIO)
   ========================================================================== */
function renderMath(element) {
  if (!element) return;
  if (typeof window.renderMathInElement === 'function') {
    try {
      window.renderMathInElement(element, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    } catch (e) {
      console.warn('Error al renderizar KaTeX:', e);
    }
  }
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ==========================================================================
   4. NAVEGACIÓN, MENÚS Y NOTIFICACIONES
   ========================================================================== */
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 3600);
}

function closeMobileAndDropdowns() {
  const navMenu = document.getElementById('navMenu');
  const navToggle = document.getElementById('navToggle');
  if (navMenu) navMenu.classList.remove('open');
  if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
  document.querySelectorAll('.nav-dropdown.open').forEach(dd => {
    dd.classList.remove('open');
    const btn = dd.querySelector('.dropdown-trigger');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  });
}

function navigateTo(viewName) {
  // Detener temporizador si salimos de un quiz
  if (viewName !== 'quiz' && activeQuiz && activeQuiz.timerInterval) {
    clearInterval(activeQuiz.timerInterval);
    activeQuiz.timerInterval = null;
  }

  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.add('active');

  // Actualizar enlace activo en la barra
  document.querySelectorAll('.navbar .nav-link[data-nav]').forEach(link => {
    link.classList.toggle('active', link.getAttribute('data-nav') === viewName);
  });

  closeMobileAndDropdowns();
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Refrescar contenido dinámico de la vista
  if (viewName === 'diagnostico') renderDiagnosticConfig();
  if (viewName === 'diferencial') renderBranchView('diferencial');
  if (viewName === 'integral') renderBranchView('integral');
  if (viewName === 'progreso') renderProgressDashboard();
  refreshNavMenus();
}

function refreshNavMenus() {
  // Contador total de módulos aprobados (1 diagnóstico + 4 diferencial + 5 integral = 10)
  const totalModules = ALL_MODULES.length;
  const approvedCount = ALL_MODULES.filter(m => isModulePassed(m.id)).length;
  const badge = document.getElementById('navApprovedBadge');
  if (badge) badge.textContent = `${approvedCount}/${totalModules}`;

  renderDropdownTopics('dropdownDiferencial', DIFFERENTIAL_TOPICS, 'diferencial');
  renderDropdownTopics('dropdownIntegral', INTEGRAL_TOPICS, 'integral');
}

function renderDropdownTopics(containerId, topics, branchView) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const headerText = branchView === 'diferencial'
    ? 'Ver ruta de Cálculo Diferencial →'
    : 'Ver ruta de Cálculo Integral →';

  let html = `
    <a href="#${branchView}" class="dropdown-header-link" data-nav="${branchView}">${headerText}</a>
    <div class="dropdown-divider"></div>
  `;

  topics.forEach(topic => {
    const unlocked = isModuleUnlocked(topic.id);
    const st = getTopicStatus(topic.id);
    let statusHtml = '<span class="dropdown-status" style="color:#0284c7;">Disponible</span>';
    if (!unlocked) {
      statusHtml = '<span class="dropdown-status">🔒 Bloqueado</span>';
    } else if (st && st.passed) {
      statusHtml = `<span class="dropdown-status" style="color:#059669;">✓ ${st.bestScore}%</span>`;
    } else if (st && st.needsReinforcement) {
      statusHtml = `<span class="dropdown-status" style="color:#d97706;">⚠ Refuerzo</span>`;
    }

    html += `
      <button type="button" class="dropdown-item ${unlocked ? '' : 'locked'}" data-open-topic="${topic.id}">
        <span>${escapeHtml(topic.shortTitle)}</span>
        ${statusHtml}
      </button>
    `;
  });

  container.innerHTML = html;
}

/* ==========================================================================
   5. VISTAS DE CONFIGURACIÓN DEL DIAGNÓSTICO Y RUTAS TEMÁTICAS
   ========================================================================== */
function renderDiagnosticConfig() {
  const statusBox = document.getElementById('diagnosticStatusBox');
  const actionArea = document.getElementById('diagnosticActionArea');
  const st = getTopicStatus('diagnostico');

  if (!st) {
    statusBox.innerHTML = `
      <strong>Estado actual:</strong> <span class="badge badge-primary">Pendiente</span>
      <p class="muted small" style="margin:0.45rem 0 0;">Realiza el examen diagnóstico y alcanza ≥ 80% para desbloquear las rutas de Cálculo Diferencial e Integral.</p>
    `;
    actionArea.innerHTML = `
      <button type="button" class="btn btn-primary btn-lg" id="btnStartDiagnostic">
        Comenzar Examen Diagnóstico (${selectedDiagnosticCount} preguntas)
      </button>
    `;
  } else if (st.passed) {
    statusBox.innerHTML = `
      <strong>Estado actual:</strong> <span class="badge badge-success">Aprobado (${st.bestScore}%)</span>
      <p class="muted small" style="margin:0.45rem 0 0;">Ya desbloqueaste el inicio de Cálculo Diferencial e Integral. Puedes repetir el diagnóstico cuando gustes para seguir practicando.</p>
    `;
    actionArea.innerHTML = `
      <button type="button" class="btn btn-primary btn-lg" id="btnStartDiagnostic">
        Practicar Diagnóstico Nuevamente (${selectedDiagnosticCount} preguntas)
      </button>
      <button type="button" class="btn btn-outline btn-lg" data-nav="diferencial" style="margin-left:0.5rem;">
        Ir a Cálculo Diferencial
      </button>
    `;
  } else if (st.needsReinforcement) {
    const solved = (st.reinforcementSolved || []).length;
    const total = (st.reinforcementIds || []).length;
    statusBox.innerHTML = `
      <strong>Estado actual:</strong> <span class="badge badge-warning">Requiere Reforzamiento (${st.lastScore}%)</span>
      <p class="muted small" style="margin:0.45rem 0 0;">Avance de reforzamiento: <strong>${solved} / ${total}</strong> ejercicios completados. Complétalos para habilitar un nuevo intento.</p>
    `;
    actionArea.innerHTML = `
      <button type="button" class="btn btn-warning btn-lg" data-open-reinforcement="diagnostico">
        Completar Ejercicios de Reforzamiento (${solved}/${total})
      </button>
    `;
  } else {
    statusBox.innerHTML = `
      <strong>Estado actual:</strong> <span class="badge badge-primary">Refuerzo completado · Listo para reintento</span>
      <p class="muted small" style="margin:0.45rem 0 0;">Última calificación: ${st.lastScore}%. Ya completaste tu refuerzo; vuelve a presentar el diagnóstico para alcanzar ≥ 80%.</p>
    `;
    actionArea.innerHTML = `
      <button type="button" class="btn btn-primary btn-lg" id="btnStartDiagnostic">
        Reintentar Examen Diagnóstico (${selectedDiagnosticCount} preguntas)
      </button>
    `;
  }

  const startBtn = document.getElementById('btnStartDiagnostic');
  if (startBtn) {
    startBtn.addEventListener('click', () => startDiagnosticQuiz(selectedDiagnosticCount));
  }
}

function renderBranchView(branch) {
  const topics = branch === 'diferencial' ? DIFFERENTIAL_TOPICS : INTEGRAL_TOPICS;
  const listEl = document.getElementById(branch === 'diferencial' ? 'diferencialTopicsList' : 'integralTopicsList');
  const textEl = document.getElementById(branch === 'diferencial' ? 'diffProgressText' : 'intProgressText');
  const barEl = document.getElementById(branch === 'diferencial' ? 'diffProgressBar' : 'intProgressBar');

  const approvedCount = topics.filter(t => isModulePassed(t.id)).length;
  const pct = Math.round((approvedCount / topics.length) * 100);
  if (textEl) textEl.textContent = `${approvedCount} / ${topics.length} temas aprobados`;
  if (barEl) barEl.style.width = `${pct}%`;

  if (!listEl) return;
  let html = '';

  topics.forEach(topic => {
    const unlocked = isModuleUnlocked(topic.id);
    const st = getTopicStatus(topic.id);

    let cardClass = 'is-locked';
    let badgeHtml = '<span class="badge badge-neutral">🔒 Bloqueado</span>';
    let scoreText = 'Sin intentos';
    let actionBtn = `<button type="button" class="btn btn-secondary btn-sm" disabled>Bloqueado</button>`;

    if (unlocked) {
      if (st && st.passed) {
        cardClass = 'is-approved';
        badgeHtml = `<span class="badge badge-success">✓ Aprobado (${st.bestScore}%)</span>`;
        scoreText = `Mejor calificación: ${st.bestScore}% · ${st.attempts} intento(s)`;
        actionBtn = `<button type="button" class="btn btn-outline btn-sm" data-start-topic="${topic.id}">Volver a practicar</button>`;
      } else if (st && st.needsReinforcement) {
        const solved = (st.reinforcementSolved || []).length;
        const total = (st.reinforcementIds || []).length;
        cardClass = 'is-reinforcement';
        badgeHtml = `<span class="badge badge-warning">⚠ Requiere Refuerzo (${st.lastScore}%)</span>`;
        scoreText = `Refuerzo: ${solved}/${total} ejercicios completados`;
        actionBtn = `<button type="button" class="btn btn-warning btn-sm" data-open-reinforcement="${topic.id}">Ir al Reforzamiento</button>`;
      } else if (st && !st.passed && !st.needsReinforcement) {
        cardClass = 'is-unlocked';
        badgeHtml = `<span class="badge badge-primary">Refuerzo listo · Reintentar</span>`;
        scoreText = `Última nota: ${st.lastScore}% · Listo para comprobar ≥ 80%`;
        actionBtn = `<button type="button" class="btn btn-primary btn-sm" data-start-topic="${topic.id}">Reintentar Cuestionario</button>`;
      } else {
        cardClass = 'is-unlocked';
        badgeHtml = `<span class="badge badge-primary">Disponible</span>`;
        scoreText = `${topic.questions.length} preguntas · Requiere ≥ 80%`;
        actionBtn = `<button type="button" class="btn btn-primary btn-sm" data-start-topic="${topic.id}">Iniciar Cuestionario</button>`;
      }
    } else {
      scoreText = getPrerequisiteMessage(topic.id);
    }

    const tagsHtml = topic.tags.map(tg => `<span class="subtag">${escapeHtml(tg)}</span>`).join('');

    html += `
      <article class="topic-card ${cardClass}">
        <div class="topic-card-top">
          <div>
            <span class="topic-order">Tema ${topic.order}</span>
            <h3>${escapeHtml(topic.title)}</h3>
          </div>
          ${badgeHtml}
        </div>
        <p class="muted small" style="margin:0;">${topic.description}</p>
        <div class="topic-subtags">${tagsHtml}</div>
        <div class="topic-card-footer">
          <span class="small muted">${escapeHtml(scoreText)}</span>
          ${actionBtn}
        </div>
      </article>
    `;
  });

  listEl.innerHTML = html;
  renderMath(listEl);
}

/* ==========================================================================
   6. SELECCIÓN DE PREGUNTAS Y MOTOR DEL EXAMEN / CUESTIONARIO
   ========================================================================== */
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Prepara una copia de cada pregunta con opciones mezcladas (conservando el índice correcto exacto)
function prepareQuestionInstance(q) {
  const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.correct }));
  const shuffled = shuffleArray(indexed);
  const newCorrect = shuffled.findIndex(item => item.isCorrect);
  return {
    ...q,
    options: shuffled.map(item => item.text),
    correct: newCorrect
  };
}

// Selecciona proporcionalmente preguntas de las 7 áreas del diagnóstico (10, 15, 20, 25 o 30)
function selectDiagnosticQuestions(count) {
  const groups = {};
  DIAGNOSTIC_BANK.forEach(q => {
    if (!groups[q.subtopic]) groups[q.subtopic] = [];
    groups[q.subtopic].push(q);
  });

  const subtopics = Object.keys(groups);
  const shuffledGroups = {};
  subtopics.forEach(st => {
    shuffledGroups[st] = shuffleArray(groups[st]);
  });

  const selected = [];
  let round = 0;
  while (selected.length < count) {
    let addedInRound = false;
    for (const st of subtopics) {
      if (selected.length >= count) break;
      if (shuffledGroups[st][round]) {
        selected.push(shuffledGroups[st][round]);
        addedInRound = true;
      }
    }
    if (!addedInRound) break;
    round++;
  }

  return shuffleArray(selected).map(prepareQuestionInstance);
}

function startDiagnosticQuiz(count) {
  const st = getTopicStatus('diagnostico');
  if (st && st.needsReinforcement) {
    showToast('Completa primero los ejercicios de reforzamiento asignados para volver a intentar el diagnóstico.');
    openReinforcementForModule('diagnostico');
    return;
  }

  const questions = selectDiagnosticQuestions(count);
  launchQuiz({
    moduleId: 'diagnostico',
    title: `Examen Diagnóstico (${count} preguntas)`,
    branchLabel: 'Examen Diagnóstico Inicial',
    questions
  });
}

function startTopicQuiz(topicId) {
  if (!isModuleUnlocked(topicId)) {
    showToast(getPrerequisiteMessage(topicId));
    return;
  }

  const st = getTopicStatus(topicId);
  if (st && st.needsReinforcement) {
    showToast('Primero completa los ejercicios de reforzamiento de este tema para volver a intentar el cuestionario.');
    openReinforcementForModule(topicId);
    return;
  }

  const meta = getModuleMeta(topicId);
  if (!meta || !meta.questions) return;

  const branchLabel = meta.branch === 'diferencial' ? 'Cálculo Diferencial' : 'Cálculo Integral';
  const questions = shuffleArray(meta.questions).map(prepareQuestionInstance);

  launchQuiz({
    moduleId: meta.id,
    title: meta.title,
    branchLabel,
    questions
  });
}

function launchQuiz({ moduleId, title, branchLabel, questions }) {
  if (activeQuiz && activeQuiz.timerInterval) {
    clearInterval(activeQuiz.timerInterval);
  }

  activeQuiz = {
    moduleId,
    title,
    branchLabel,
    questions,
    currentIndex: 0,
    answers: new Array(questions.length).fill(null),
    procedures: new Array(questions.length).fill(''),
    startTime: Date.now(),
    timerInterval: null
  };

  document.getElementById('quizCategoryBadge').textContent = branchLabel;
  document.getElementById('quiz-title').textContent = title;
  document.getElementById('quizValidationAlert').classList.add('hidden');
  document.getElementById('quizTimer').textContent = '00:00';

  activeQuiz.timerInterval = setInterval(() => {
    const secs = Math.floor((Date.now() - activeQuiz.startTime) / 1000);
    const mm = String(Math.floor(secs / 60)).padStart(2, '0');
    const ss = String(secs % 60).padStart(2, '0');
    const timerEl = document.getElementById('quizTimer');
    if (timerEl) timerEl.textContent = `${mm}:${ss}`;
  }, 1000);

  navigateTo('quiz');
  renderActiveQuestion();
  updateQuizProgressUI();
}

function isQuestionComplete(index) {
  if (!activeQuiz) return false;
  const hasOption = activeQuiz.answers[index] !== null;
  const procText = (activeQuiz.procedures[index] || '').trim();
  return hasOption && procText.length >= MIN_PROCEDURE_LENGTH;
}

function isQuestionPartial(index) {
  if (!activeQuiz) return false;
  const hasOption = activeQuiz.answers[index] !== null;
  const procText = (activeQuiz.procedures[index] || '').trim();
  return (hasOption || procText.length > 0) && !isQuestionComplete(index);
}

function renderActiveQuestion() {
  if (!activeQuiz) return;
  const idx = activeQuiz.currentIndex;
  const q = activeQuiz.questions[idx];
  const letters = ['A', 'B', 'C', 'D'];
  const subLabel = SUBTOPIC_LABELS[q.subtopic] || q.subtopic;
  const selectedOpt = activeQuiz.answers[idx];
  const procVal = activeQuiz.procedures[idx] || '';
  const procOk = procVal.trim().length >= MIN_PROCEDURE_LENGTH;

  const optionsHtml = q.options.map((optText, optIdx) => `
    <button type="button" class="option-btn ${selectedOpt === optIdx ? 'selected' : ''}" data-select-option="${optIdx}">
      <span class="option-letter">${letters[optIdx]}</span>
      <span class="option-content">${optText}</span>
    </button>
  `).join('');

  const symbolsHtml = MATH_SYMBOLS.map(s => `
    <button type="button" class="sym-btn" data-insert-sym="${escapeHtml(s.value)}" title="Insertar ${escapeHtml(s.label)}">${escapeHtml(s.label)}</button>
  `).join('');

  const container = document.getElementById('questionContainer');
  container.innerHTML = `
    <div class="question-meta-row">
      <span class="question-number">Pregunta ${idx + 1} de ${activeQuiz.questions.length}</span>
      <span class="badge badge-primary">${escapeHtml(subLabel)}</span>
    </div>

    <div class="question-prompt">${q.prompt}</div>

    <div class="options-list" role="radiogroup" aria-label="Opciones de respuesta">
      ${optionsHtml}
    </div>

    <div class="procedure-box">
      <div class="procedure-header">
        <label for="procedureInput">Procedimiento paso a paso (obligatorio):</label>
        <span id="procStatusPill" class="req-pill ${procOk ? 'ok' : 'missing'}">
          ${procOk ? '✓ Procedimiento registrado' : `Falta procedimiento (mín. ${MIN_PROCEDURE_LENGTH} caracteres)`}
        </span>
      </div>
      <div class="math-toolbar" aria-label="Símbolos matemáticos rápidos">
        ${symbolsHtml}
      </div>
      <textarea
        id="procedureInput"
        class="procedure-textarea"
        placeholder="Escribe aquí los pasos algebraicos, derivación o sustitución que te llevaron a tu respuesta..."
      >${escapeHtml(procVal)}</textarea>
    </div>
  `;

  // Eventos de selección de opción
  container.querySelectorAll('[data-select-option]').forEach(btn => {
    btn.addEventListener('click', () => {
      const optIndex = Number(btn.getAttribute('data-select-option'));
      activeQuiz.answers[idx] = optIndex;
      container.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      document.getElementById('quizValidationAlert').classList.add('hidden');
      updateQuizProgressUI();
    });
  });

  // Eventos de escritura de procedimiento
  const textarea = document.getElementById('procedureInput');
  const pill = document.getElementById('procStatusPill');
  textarea.addEventListener('input', () => {
    activeQuiz.procedures[idx] = textarea.value;
    const ok = textarea.value.trim().length >= MIN_PROCEDURE_LENGTH;
    pill.className = `req-pill ${ok ? 'ok' : 'missing'}`;
    pill.textContent = ok
      ? '✓ Procedimiento registrado'
      : `Falta procedimiento (mín. ${MIN_PROCEDURE_LENGTH} caracteres)`;
    document.getElementById('quizValidationAlert').classList.add('hidden');
    updateQuizProgressUI();
  });

  // Botones de símbolos matemáticos
  container.querySelectorAll('[data-insert-sym]').forEach(symBtn => {
    symBtn.addEventListener('click', () => {
      const val = symBtn.getAttribute('data-insert-sym');
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const text = textarea.value;
      textarea.value = text.slice(0, start) + val + text.slice(end);
      const cursorPos = start + val.length;
      textarea.focus();
      textarea.setSelectionRange(cursorPos, cursorPos);
      textarea.dispatchEvent(new Event('input'));
    });
  });

  // Botones Anterior / Siguiente
  document.getElementById('btnPrevQuestion').disabled = idx === 0;
  document.getElementById('btnNextQuestion').disabled = idx === activeQuiz.questions.length - 1;

  renderMath(container);
  renderQuestionNavigator();
}

function renderQuestionNavigator() {
  if (!activeQuiz) return;
  const nav = document.getElementById('questionNavigator');
  let html = '';
  activeQuiz.questions.forEach((_, i) => {
    const classes = ['q-nav-btn'];
    if (i === activeQuiz.currentIndex) classes.push('current');
    if (isQuestionComplete(i)) classes.push('complete');
    else if (isQuestionPartial(i)) classes.push('partial');

    html += `<button type="button" class="${classes.join(' ')}" data-jump-q="${i}" title="Ir a pregunta ${i + 1}">${i + 1}</button>`;
  });
  nav.innerHTML = html;

  nav.querySelectorAll('[data-jump-q]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeQuiz.currentIndex = Number(btn.getAttribute('data-jump-q'));
      renderActiveQuestion();
    });
  });
}

function updateQuizProgressUI() {
  if (!activeQuiz) return;
  const total = activeQuiz.questions.length;
  let completed = 0;
  for (let i = 0; i < total; i++) {
    if (isQuestionComplete(i)) completed++;
  }
  const pct = Math.round((completed / total) * 100);
  document.getElementById('quizProgressCounter').textContent = `${completed} / ${total}`;
  document.getElementById('quizProgressBar').style.width = `${pct}%`;
  document.getElementById('quizPercentText').textContent = `${pct}% completado`;
  document.getElementById('quizProgressHint').textContent = completed === total
    ? '¡Todas las preguntas tienen opción y procedimiento! Ya puedes entregar el examen.'
    : `Faltan ${total - completed} pregunta(s) por completar (opción + procedimiento).`;

  renderQuestionNavigator();
}

/* ==========================================================================
   7. CALIFICACIÓN AUTOMÁTICA, REGLA DEL 80% Y ASIGNACIÓN DE REFORZAMIENTO
   ========================================================================== */
function submitActiveQuiz() {
  if (!activeQuiz) return;

  // Verificar que todas las preguntas tengan opción seleccionada y procedimiento escrito
  const incompleteList = [];
  for (let i = 0; i < activeQuiz.questions.length; i++) {
    if (!isQuestionComplete(i)) {
      incompleteList.push(i + 1);
    }
  }

  const alertEl = document.getElementById('quizValidationAlert');
  if (incompleteList.length > 0) {
    const firstMissing = incompleteList[0] - 1;
    const missingOpt = activeQuiz.answers[firstMissing] === null;
    const missingProc = (activeQuiz.procedures[firstMissing] || '').trim().length < MIN_PROCEDURE_LENGTH;
    const detail = missingOpt && missingProc
      ? 'falta elegir una opción (A-D) y escribir el procedimiento'
      : missingOpt
        ? 'falta seleccionar una opción (A-D)'
        : `falta escribir el procedimiento (mínimo ${MIN_PROCEDURE_LENGTH} caracteres)`;

    alertEl.textContent = `Antes de entregar, completa todas las preguntas. Pendientes: #${incompleteList.join(', #')}. En la pregunta #${incompleteList[0]} ${detail}.`;
    alertEl.classList.remove('hidden');

    activeQuiz.currentIndex = firstMissing;
    renderActiveQuestion();
    alertEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  // Detener temporizador
  if (activeQuiz.timerInterval) {
    clearInterval(activeQuiz.timerInterval);
    activeQuiz.timerInterval = null;
  }

  // Calificar automáticamente
  let correctCount = 0;
  const weakSubtopicSet = new Set();

  const items = activeQuiz.questions.map((q, idx) => {
    const userChoice = activeQuiz.answers[idx];
    const isCorrect = userChoice === q.correct;
    if (isCorrect) {
      correctCount++;
    } else {
      weakSubtopicSet.add(q.subtopic);
    }
    return {
      questionId: q.id,
      subtopic: q.subtopic,
      prompt: q.prompt,
      options: q.options,
      correctIndex: q.correct,
      userIndex: userChoice,
      userProcedure: activeQuiz.procedures[idx].trim(),
      solution: q.solution,
      isCorrect
    };
  });

  const totalCount = items.length;
  const percentage = Math.round((correctCount / totalCount) * 100);
  const passed = percentage >= PASSING_THRESHOLD;
  const weakSubtopics = Array.from(weakSubtopicSet);

  const meta = getModuleMeta(activeQuiz.moduleId);
  const attemptId = 'att-' + Date.now();
  const attemptRecord = {
    id: attemptId,
    moduleId: activeQuiz.moduleId,
    title: activeQuiz.title,
    branch: meta ? meta.branch : 'diagnostico',
    date: new Date().toISOString(),
    correctCount,
    totalCount,
    percentage,
    passed,
    weakSubtopics,
    items
  };

  // Actualizar estado persistente del tema
  const prev = appState.topicStatus[activeQuiz.moduleId] || {
    bestScore: 0,
    lastScore: 0,
    passed: false,
    attempts: 0,
    needsReinforcement: false,
    weakSubtopics: [],
    reinforcementIds: [],
    reinforcementSolved: []
  };

  const newStatus = {
    ...prev,
    bestScore: Math.max(prev.bestScore || 0, percentage),
    lastScore: percentage,
    passed: prev.passed || passed,
    attempts: (prev.attempts || 0) + 1,
    lastAttemptId: attemptId,
    updatedAt: attemptRecord.date
  };

  if (passed) {
    newStatus.needsReinforcement = false;
    newStatus.weakSubtopics = [];
    newStatus.reinforcementIds = [];
    newStatus.reinforcementSolved = [];
  } else {
    // Si ya había aprobado antes y solo estaba practicando, no bloqueamos el tema,
    // pero si aún no lo aprueba, activamos obligatoriamente el módulo de reforzamiento
    const assignedReinf = selectReinforcementExercises(weakSubtopics);
    newStatus.needsReinforcement = !prev.passed;
    newStatus.weakSubtopics = weakSubtopics;
    newStatus.reinforcementIds = assignedReinf.map(r => r.id);
    newStatus.reinforcementSolved = [];
  }

  appState.topicStatus[activeQuiz.moduleId] = newStatus;
  appState.history.unshift(attemptRecord);
  saveState();

  activeQuiz = null;
  refreshNavMenus();
  openAttemptResults(attemptRecord);
}

// Selecciona ejercicios de reforzamiento relacionados exactamente con los subtemas fallados
function selectReinforcementExercises(weakSubtopics) {
  const selected = [];
  const usedIds = new Set();

  // Primero, 1 ejercicio por cada subtema fallado
  weakSubtopics.forEach(st => {
    const matches = REINFORCEMENT_BANK.filter(r => r.subtopic === st);
    if (matches.length > 0 && selected.length < 5) {
      selected.push(matches[0]);
      usedIds.add(matches[0].id);
    }
  });

  // Si solo falló en 1 subtema y hay un segundo ejercicio disponible para ese subtema, agregarlo para buen refuerzo
  if (selected.length === 1 && weakSubtopics.length === 1) {
    const extra = REINFORCEMENT_BANK.find(r => r.subtopic === weakSubtopics[0] && !usedIds.has(r.id));
    if (extra) {
      selected.push(extra);
      usedIds.add(extra.id);
    }
  }

  return selected;
}

/* ==========================================================================
   8. VISTA DE RESULTADOS, REVISIÓN Y MÓDULO INTERACTIVO DE REFORZAMIENTO
   ========================================================================== */
function openReinforcementForModule(moduleId) {
  const st = getTopicStatus(moduleId);
  if (!st || !st.lastAttemptId) {
    showToast('No se encontró un intento previo para este tema.');
    return;
  }
  const attempt = appState.history.find(h => h.id === st.lastAttemptId);
  if (attempt) {
    openAttemptResults(attempt, true);
  } else {
    showToast('No se encontró el detalle del último intento.');
  }
}

function openAttemptResults(attempt, scrollToReinforcement = false) {
  currentReviewAttempt = attempt;
  currentReviewFilter = 'all';

  renderResultsHero(attempt);
  renderReinforcementPanel(attempt);
  renderReviewItems(attempt, 'all');

  // Reset botones de filtro
  document.querySelectorAll('.review-filters [data-filter]').forEach(btn => {
    const isAll = btn.getAttribute('data-filter') === 'all';
    btn.classList.toggle('active', isAll);
    btn.classList.toggle('btn-secondary', isAll);
    btn.classList.toggle('btn-outline', !isAll);
  });

  navigateTo('results');

  if (scrollToReinforcement) {
    setTimeout(() => {
      const panel = document.getElementById('reinforcementSection');
      if (panel && !panel.classList.contains('hidden')) {
        panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
  }
}

function renderResultsHero(attempt) {
  const hero = document.getElementById('resultsHero');
  const nextInfo = getNextModule(attempt.moduleId);
  const st = getTopicStatus(attempt.moduleId);

  let statusTitle = '';
  let statusMessage = '';
  let buttonsHtml = '';

  if (attempt.passed) {
    statusTitle = '¡Excelente trabajo! Tema Aprobado (≥ 80%)';
    statusMessage = 'Superaste el criterio de dominio del 80% de Mr. Integralis. Has demostrado solidez en tus procedimientos y puedes avanzar al siguiente nivel.';

    if (nextInfo) {
      buttonsHtml += `<button type="button" class="btn btn-primary" data-start-topic="${nextInfo.targetModuleId}">${escapeHtml(nextInfo.label)} →</button>`;
      if (nextInfo.secondaryModuleId) {
        buttonsHtml += `<button type="button" class="btn btn-outline" data-start-topic="${nextInfo.secondaryModuleId}">${escapeHtml(nextInfo.secondaryLabel)} →</button>`;
      }
    } else {
      buttonsHtml += `<button type="button" class="btn btn-success" data-nav="progreso">¡Rama completada! Ver Mi Progreso</button>`;
    }
    buttonsHtml += `<button type="button" class="btn btn-secondary" data-nav="progreso">Ir al Panel de Progreso</button>`;
  } else {
    statusTitle = 'Calificación menor al 80% — Plan de Reforzamiento Activado';
    const weakLabels = attempt.weakSubtopics.map(s => SUBTOPIC_LABELS[s] || s).join(', ');
    statusMessage = `Obtuviste ${attempt.percentage}%. Según la regla del 80%, antes de avanzar debes reforzar las áreas donde hubo errores (${weakLabels || 'revisión general'}) y volver a presentar este cuestionario.`;

    if (st && st.needsReinforcement) {
      buttonsHtml += `<a href="#reinforcementSection" class="btn btn-warning">Ir a Ejercicios de Reforzamiento ↓</a>`;
    } else {
      const retryAttr = attempt.moduleId === 'diagnostico'
        ? `data-nav="diagnostico"`
        : `data-start-topic="${attempt.moduleId}"`;
      buttonsHtml += `<button type="button" class="btn btn-primary" ${retryAttr}>Reintentar Cuestionario del Tema</button>`;
    }
    buttonsHtml += `<button type="button" class="btn btn-secondary" data-nav="progreso">Ver Mi Progreso</button>`;
  }

  hero.innerHTML = `
    <div class="score-ring ${attempt.passed ? 'passed' : 'failed'}">
      <strong>${attempt.percentage}%</strong>
      <span>${attempt.correctCount} / ${attempt.totalCount} aciertos</span>
    </div>
    <div>
      <span class="badge ${attempt.passed ? 'badge-success' : 'badge-warning'}" style="margin-bottom:0.5rem;">
        ${escapeHtml(attempt.title)}
      </span>
      <h1 id="results-title">${statusTitle}</h1>
      <p class="muted" style="margin-bottom:0.6rem;">${escapeHtml(statusMessage)}</p>
      <div class="results-actions">${buttonsHtml}</div>
    </div>
  `;
}

function renderReinforcementPanel(attempt) {
  const panel = document.getElementById('reinforcementSection');
  const st = getTopicStatus(attempt.moduleId);

  // Mostrar reforzamiento si el intento fue < 80% y tiene ejercicios asignados para este módulo (o subtemas fallados)
  const shouldShow = !attempt.passed && attempt.weakSubtopics && attempt.weakSubtopics.length > 0;
  if (!shouldShow) {
    panel.classList.add('hidden');
    panel.innerHTML = '';
    return;
  }

  panel.classList.remove('hidden');

  // Usar los IDs guardados si corresponden al estado actual del módulo; si es un intento histórico antiguo, generarlos de sus subtemas
  const isLatestAttempt = st && st.lastAttemptId === attempt.id;
  const exercises = isLatestAttempt && st.reinforcementIds && st.reinforcementIds.length > 0
    ? st.reinforcementIds.map(id => REINFORCEMENT_BANK.find(r => r.id === id)).filter(Boolean)
    : selectReinforcementExercises(attempt.weakSubtopics);

  const solvedSet = new Set(isLatestAttempt ? (st.reinforcementSolved || []) : exercises.map(e => e.id));
  const solvedCount = exercises.filter(ex => solvedSet.has(ex.id)).length;
  const allSolved = solvedCount >= exercises.length && exercises.length > 0;

  const weakTagsHtml = attempt.weakSubtopics
    .map(s => `<span class="badge badge-danger">✕ ${escapeHtml(SUBTOPIC_LABELS[s] || s)}</span>`)
    .join('');

  const letters = ['A', 'B', 'C', 'D'];

  const cardsHtml = exercises.map((ex, idx) => {
    const isSolved = solvedSet.has(ex.id);
    const subLabel = SUBTOPIC_LABELS[ex.subtopic] || ex.subtopic;

    const optsHtml = ex.options.map((opt, oIdx) => `
      <label class="option-btn" style="padding:0.65rem 0.9rem; font-size:0.94rem;">
        <input type="radio" name="reinf-opt-${ex.id}" value="${oIdx}" ${isSolved && oIdx === ex.correct ? 'checked' : ''} ${isSolved ? 'disabled' : ''} />
        <span class="option-letter" style="width:26px;height:26px;font-size:0.82rem;">${letters[oIdx]}</span>
        <span>${opt}</span>
      </label>
    `).join('');

    return `
      <div class="reinf-card ${isSolved ? 'solved' : ''}" id="reinf-card-${ex.id}">
        <div class="question-meta-row" style="margin-bottom:0.5rem;">
          <strong>Ejercicio de Refuerzo ${idx + 1} de ${exercises.length}</strong>
          <span class="badge ${isSolved ? 'badge-success' : 'badge-warning'}">
            ${isSolved ? '✓ Completado' : escapeHtml(subLabel)}
          </span>
        </div>
        <div class="reinf-formula-tip">
          <strong>Clave de Mr. Integralis:</strong> ${ex.formulaTip}
        </div>
        <div class="question-prompt" style="font-size:1.02rem; margin-bottom:0.85rem;">${ex.prompt}</div>

        <div class="options-list" style="margin-bottom:0.9rem;">
          ${optsHtml}
        </div>

        <div class="form-group" style="margin:0.7rem 0;">
          <label class="small" style="font-weight:700; display:block; margin-bottom:0.35rem;">Tu procedimiento de refuerzo:</label>
          <textarea
            id="reinf-proc-${ex.id}"
            class="procedure-textarea"
            style="min-height:68px;"
            placeholder="Escribe brevemente los pasos que aplicaste..."
            ${isSolved ? 'disabled' : ''}
          >${isSolved ? 'Ejercicio de reforzamiento verificado correctamente.' : ''}</textarea>
        </div>

        <div style="display:flex; gap:0.6rem; flex-wrap:wrap; align-items:center;">
          ${isSolved ? '' : `<button type="button" class="btn btn-primary btn-sm" data-check-reinf="${ex.id}">Verificar Respuesta</button>`}
          <button type="button" class="btn btn-ghost btn-sm" data-toggle-hint="${ex.id}">Ver Pista</button>
        </div>

        <div id="reinf-hint-${ex.id}" class="reinf-feedback hidden" style="background:#f0f9ff; border:1px solid #bae6fd;">
          <strong>Pista:</strong> ${ex.hint}
        </div>

        <div id="reinf-fb-${ex.id}" class="reinf-feedback ${isSolved ? 'ok' : 'hidden'}">
          ${isSolved ? `<strong>¡Correcto!</strong> ${ex.solution}` : ''}
        </div>
      </div>
    `;
  }).join('');

  const retryActionHtml = attempt.moduleId === 'diagnostico'
    ? `<button type="button" class="btn btn-success" id="btnRetryAfterReinf" data-nav="diagnostico" ${allSolved ? '' : 'disabled'}>Reintentar Examen Diagnóstico →</button>`
    : `<button type="button" class="btn btn-success" id="btnRetryAfterReinf" data-start-topic="${attempt.moduleId}" ${allSolved ? '' : 'disabled'}>Reintentar Cuestionario del Tema →</button>`;

  panel.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:1rem; flex-wrap:wrap;">
      <div>
        <span class="badge badge-warning" style="margin-bottom:0.4rem;">Regla del 80% · Reforzamiento Dirigido</span>
        <h2 id="reinf-title">Plan de Reforzamiento Personalizado</h2>
        <p class="muted small" style="margin-bottom:0.4rem;">
          Mr. Integralis identificó las áreas con errores en tu examen. Resuelve correctamente estos ejercicios de refuerzo
          para desbloquear tu nuevo intento y comprobar que alcanzas ≥ 80%.
        </p>
      </div>
      <div class="badge ${allSolved ? 'badge-success' : 'badge-warning'}" id="reinfCounterBadge" style="font-size:0.88rem; padding:0.4rem 0.85rem;">
        Avance: ${solvedCount} / ${exercises.length}
      </div>
    </div>

    <div class="weak-tags-row">${weakTagsHtml}</div>

    ${cardsHtml}

    <div class="reinf-unlock-bar">
      <div>
        <strong id="reinfUnlockText">
          ${allSolved
            ? '¡Reforzamiento completado! Ya puedes reintentar el cuestionario para demostrar ≥ 80%.'
            : `Completa los ${exercises.length - solvedCount} ejercicio(s) restante(s) para habilitar el reintento del tema.`}
        </strong>
      </div>
      ${retryActionHtml}
    </div>
  `;

  // Listeners para pistas y verificación
  panel.querySelectorAll('[data-toggle-hint]').forEach(btn => {
    btn.addEventListener('click', () => {
      const exId = btn.getAttribute('data-toggle-hint');
      const hintBox = document.getElementById(`reinf-hint-${exId}`);
      if (hintBox) {
        hintBox.classList.toggle('hidden');
        renderMath(hintBox);
      }
    });
  });

  panel.querySelectorAll('[data-check-reinf]').forEach(btn => {
    btn.addEventListener('click', () => {
      const exId = btn.getAttribute('data-check-reinf');
      const ex = REINFORCEMENT_BANK.find(r => r.id === exId);
      if (!ex) return;

      const selectedRadio = panel.querySelector(`input[name="reinf-opt-${exId}"]:checked`);
      const procInput = document.getElementById(`reinf-proc-${exId}`);
      const fb = document.getElementById(`reinf-fb-${exId}`);

      if (!selectedRadio) {
        fb.className = 'reinf-feedback err';
        fb.innerHTML = 'Selecciona una opción (A, B, C o D) antes de verificar.';
        return;
      }

      if (!procInput || procInput.value.trim().length < 5) {
        fb.className = 'reinf-feedback err';
        fb.innerHTML = 'Escribe primero tu breve procedimiento en el cuadro para validar tu razonamiento.';
        return;
      }

      const chosen = Number(selectedRadio.value);
      if (chosen === ex.correct) {
        fb.className = 'reinf-feedback ok';
        fb.innerHTML = `<strong>¡Excelente! Respuesta correcta.</strong><br>${ex.solution}`;
        renderMath(fb);

        // Guardar progreso de reforzamiento en localStorage
        const modSt = appState.topicStatus[attempt.moduleId];
        if (modSt && modSt.lastAttemptId === attempt.id) {
          if (!Array.isArray(modSt.reinforcementSolved)) modSt.reinforcementSolved = [];
          if (!modSt.reinforcementSolved.includes(exId)) {
            modSt.reinforcementSolved.push(exId);
          }
          const requiredIds = modSt.reinforcementIds || exercises.map(e => e.id);
          const finishedAll = requiredIds.every(id => modSt.reinforcementSolved.includes(id));
          if (finishedAll) {
            modSt.needsReinforcement = false;
            showToast('¡Reforzamiento completado! Ya puedes reintentar el cuestionario del tema.');
          }
          saveState();
          refreshNavMenus();
        }

        // Re-renderizar el panel y cabecera de resultados para reflejar el desbloqueo inmediato
        renderResultsHero(attempt);
        renderReinforcementPanel(attempt);
      } else {
        fb.className = 'reinf-feedback err';
        fb.innerHTML = `<strong>Aún no es correcta.</strong> Revisa tu procedimiento o usa el botón <em>Ver Pista</em> e inténtalo de nuevo.`;
      }
    });
  });

  renderMath(panel);
}

function renderReviewItems(attempt, filter) {
  const listEl = document.getElementById('reviewList');
  const letters = ['A', 'B', 'C', 'D'];

  const filtered = attempt.items
    .map((item, idx) => ({ ...item, number: idx + 1 }))
    .filter(item => {
      if (filter === 'correct') return item.isCorrect;
      if (filter === 'incorrect') return !item.isCorrect;
      return true;
    });

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="card muted">No hay preguntas en esta categoría de filtro.</div>`;
    return;
  }

  let html = '';
  filtered.forEach(item => {
    const subLabel = SUBTOPIC_LABELS[item.subtopic] || item.subtopic;
    const userOptText = item.options[item.userIndex] || '—';
    const correctOptText = item.options[item.correctIndex] || '—';

    html += `
      <article class="review-item ${item.isCorrect ? 'is-correct' : 'is-wrong'}">
        <div class="question-meta-row" style="margin-bottom:0.6rem;">
          <strong>Pregunta #${item.number} · ${escapeHtml(subLabel)}</strong>
          <span class="badge ${item.isCorrect ? 'badge-success' : 'badge-danger'}">
            ${item.isCorrect ? '✓ Correcta' : '✕ Incorrecta'}
          </span>
        </div>

        <div class="question-prompt" style="font-size:1.02rem; margin-bottom:0.8rem;">${item.prompt}</div>

        <div class="review-compare-grid">
          <div class="compare-box">
            <strong>Tu respuesta:</strong> ${letters[item.userIndex]}) ${userOptText}
            <div style="margin-top:0.55rem;">
              <strong class="small">Tu procedimiento registrado:</strong>
              <div class="student-proc-pre">${escapeHtml(item.userProcedure)}</div>
            </div>
          </div>

          <div class="compare-box official">
            <strong>Respuesta correcta:</strong> ${letters[item.correctIndex]}) ${correctOptText}
            <div style="margin-top:0.55rem;">
              <strong class="small">Procedimiento oficial de Mr. Integralis:</strong>
              <div style="margin-top:0.35rem;">${item.solution}</div>
            </div>
          </div>
        </div>
      </article>
    `;
  });

  listEl.innerHTML = html;
  renderMath(listEl);
}

/* ==========================================================================
   9. PANEL DE PROGRESO Y RESULTADOS DEL ESTUDIANTE
   ========================================================================== */
function renderProgressDashboard() {
  const nameInput = document.getElementById('studentNameInput');
  if (nameInput) nameInput.value = appState.studentName || '';

  const totalModules = ALL_MODULES.length;
  const approvedModules = ALL_MODULES.filter(m => isModulePassed(m.id));
  const needsHelpModules = ALL_MODULES.filter(m => {
    const st = getTopicStatus(m.id);
    return st && !st.passed;
  });

  const avgScore = appState.history.length > 0
    ? Math.round(appState.history.reduce((acc, h) => acc + h.percentage, 0) / appState.history.length)
    : 0;

  // KPIs
  document.getElementById('progressKpis').innerHTML = `
    <div class="kpi-card">
      <span class="kpi-label">Promedio General</span>
      <div class="kpi-value">${appState.history.length ? avgScore + '%' : '—'}</div>
      <span class="small muted">Meta mínima: ≥ 80%</span>
    </div>
    <div class="kpi-card">
      <span class="kpi-label">Temas Aprobados</span>
      <div class="kpi-value" style="color:var(--success);">${approvedModules.length} / ${totalModules}</div>
      <span class="small muted">${Math.round((approvedModules.length / totalModules) * 100)}% del programa</span>
    </div>
    <div class="kpi-card">
      <span class="kpi-label">Ocupan Refuerzo</span>
      <div class="kpi-value" style="color:var(--warning);">${needsHelpModules.length}</div>
      <span class="small muted">Calificación menor al 80%</span>
    </div>
    <div class="kpi-card">
      <span class="kpi-label">Evaluaciones Realizadas</span>
      <div class="kpi-value">${appState.history.length}</div>
      <span class="small muted">Guardado local activo</span>
    </div>
  `;

  // Barras por bloque
  const diagDone = isModulePassed('diagnostico') ? 1 : 0;
  const diffDone = DIFFERENTIAL_TOPICS.filter(t => isModulePassed(t.id)).length;
  const intDone = INTEGRAL_TOPICS.filter(t => isModulePassed(t.id)).length;

  document.getElementById('branchBarsContainer').innerHTML = `
    <div class="branch-bar-row">
      <div class="branch-bar-label">
        <span>Examen Diagnóstico Inicial</span>
        <span>${diagDone} / 1 (${diagDone * 100}%)</span>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${diagDone * 100}%"></div></div>
    </div>
    <div class="branch-bar-row">
      <div class="branch-bar-label">
        <span>Cálculo Diferencial</span>
        <span>${diffDone} / ${DIFFERENTIAL_TOPICS.length} (${Math.round((diffDone / DIFFERENTIAL_TOPICS.length) * 100)}%)</span>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${Math.round((diffDone / DIFFERENTIAL_TOPICS.length) * 100)}%"></div></div>
    </div>
    <div class="branch-bar-row">
      <div class="branch-bar-label">
        <span>Cálculo Integral</span>
        <span>${intDone} / ${INTEGRAL_TOPICS.length} (${Math.round((intDone / INTEGRAL_TOPICS.length) * 100)}%)</span>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${Math.round((intDone / INTEGRAL_TOPICS.length) * 100)}%"></div></div>
    </div>
  `;

  // Lista de temas aprobados
  document.getElementById('approvedCountBadge').textContent = approvedModules.length;
  const approvedEl = document.getElementById('approvedTopicsList');
  if (approvedModules.length === 0) {
    approvedEl.innerHTML = `<p class="muted small">Aún no has aprobado ningún módulo. Inicia con el <strong>Examen Diagnóstico</strong> y alcanza ≥ 80%.</p>`;
  } else {
    approvedEl.innerHTML = approvedModules.map(m => {
      const st = getTopicStatus(m.id);
      return `
        <div class="status-row">
          <div>
            <strong>${escapeHtml(m.title)}</strong>
            <div class="small muted">Mejor nota: ${st.bestScore}% · ${st.attempts} intento(s)</div>
          </div>
          <span class="badge badge-success">✓ Aprobado</span>
        </div>
      `;
    }).join('');
  }

  // Lista de temas que ocupan refuerzo
  document.getElementById('needsHelpCountBadge').textContent = needsHelpModules.length;
  const helpEl = document.getElementById('needsHelpTopicsList');
  if (needsHelpModules.length === 0) {
    helpEl.innerHTML = `<p class="muted small">No tienes temas pendientes de reforzamiento en este momento.</p>`;
  } else {
    helpEl.innerHTML = needsHelpModules.map(m => {
      const st = getTopicStatus(m.id);
      const weakNames = (st.weakSubtopics || []).map(w => SUBTOPIC_LABELS[w] || w).join(', ');
      const btnHtml = st.needsReinforcement
        ? `<button type="button" class="btn btn-warning btn-sm" data-open-reinforcement="${m.id}">Hacer Refuerzo</button>`
        : m.id === 'diagnostico'
          ? `<button type="button" class="btn btn-primary btn-sm" data-nav="diagnostico">Reintentar</button>`
          : `<button type="button" class="btn btn-primary btn-sm" data-start-topic="${m.id}">Reintentar</button>`;
      return `
        <div class="status-row">
          <div>
            <strong>${escapeHtml(m.title)} (${st.lastScore}%)</strong>
            <div class="small muted">Reforzar: ${escapeHtml(weakNames || 'Conceptos del tema')}</div>
          </div>
          ${btnHtml}
        </div>
      `;
    }).join('');
  }

  // Tabla de historial completo
  const tbody = document.getElementById('historyTableBody');
  if (appState.history.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="muted" style="text-align:center; padding:1.5rem;">Todavía no hay exámenes registrados en este navegador.</td></tr>`;
  } else {
    tbody.innerHTML = appState.history.map(h => {
      const dateStr = new Date(h.date).toLocaleString('es-MX', {
        day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
      });
      return `
        <tr>
          <td>${escapeHtml(dateStr)}</td>
          <td><strong>${escapeHtml(h.title)}</strong></td>
          <td>${h.correctCount} / ${h.totalCount}</td>
          <td><strong>${h.percentage}%</strong></td>
          <td>
            <span class="badge ${h.passed ? 'badge-success' : 'badge-warning'}">
              ${h.passed ? '✓ Aprobado' : '⚠ Refuerzo'}
            </span>
          </td>
          <td>
            <button type="button" class="btn btn-ghost btn-sm" data-view-attempt="${h.id}">Ver detalle</button>
          </td>
        </tr>
      `;
    }).join('');
  }
}

/* ==========================================================================
   10. INICIALIZACIÓN Y DELEGACIÓN GLOBAL DE EVENTOS
   ========================================================================== */
function initApp() {
  refreshNavMenus();
  renderDiagnosticConfig();

  // Botón hamburguesa móvil
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Menús desplegables (Cálculo Diferencial / Cálculo Integral)
  document.querySelectorAll('[data-dropdown]').forEach(dd => {
    const trigger = dd.querySelector('.dropdown-trigger');
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !dd.classList.contains('open');
      document.querySelectorAll('.nav-dropdown.open').forEach(other => {
        if (other !== dd) {
          other.classList.remove('open');
          const b = other.querySelector('.dropdown-trigger');
          if (b) b.setAttribute('aria-expanded', 'false');
        }
      });
      dd.classList.toggle('open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    });
  });

  // Cerrar dropdowns al hacer clic fuera
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar')) {
      closeMobileAndDropdowns();
    }
  });

  // Selector de cantidad de preguntas del diagnóstico (10, 15, 20, 25, 30)
  document.querySelectorAll('#diagnosticCountSelector .count-option').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedDiagnosticCount = Number(btn.getAttribute('data-count'));
      document.querySelectorAll('#diagnosticCountSelector .count-option').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const startBtn = document.getElementById('btnStartDiagnostic');
      if (startBtn) {
        const st = getTopicStatus('diagnostico');
        const label = st && st.passed
          ? `Practicar Diagnóstico Nuevamente (${selectedDiagnosticCount} preguntas)`
          : st && !st.passed && !st.needsReinforcement
            ? `Reintentar Examen Diagnóstico (${selectedDiagnosticCount} preguntas)`
            : `Comenzar Examen Diagnóstico (${selectedDiagnosticCount} preguntas)`;
        startBtn.textContent = label;
      }
    });
  });

  // Botones de control del examen activo
  document.getElementById('btnPrevQuestion').addEventListener('click', () => {
    if (activeQuiz && activeQuiz.currentIndex > 0) {
      activeQuiz.currentIndex--;
      renderActiveQuestion();
    }
  });

  document.getElementById('btnNextQuestion').addEventListener('click', () => {
    if (activeQuiz && activeQuiz.currentIndex < activeQuiz.questions.length - 1) {
      activeQuiz.currentIndex++;
      renderActiveQuestion();
    }
  });

  document.getElementById('btnSubmitQuiz').addEventListener('click', submitActiveQuiz);

  document.getElementById('btnCancelQuiz').addEventListener('click', () => {
    if (confirm('¿Deseas salir de este examen? Se perderán las respuestas de este intento actual.')) {
      if (activeQuiz && activeQuiz.timerInterval) clearInterval(activeQuiz.timerInterval);
      activeQuiz = null;
      navigateTo('inicio');
    }
  });

  // Filtros en la revisión de resultados
  document.querySelectorAll('.review-filters [data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      currentReviewFilter = filter;
      document.querySelectorAll('.review-filters [data-filter]').forEach(b => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.classList.toggle('btn-secondary', active);
        b.classList.toggle('btn-outline', !active);
      });
      if (currentReviewAttempt) renderReviewItems(currentReviewAttempt, filter);
    });
  });

  // Perfil del estudiante, impresión y reinicio
  document.getElementById('btnSaveStudentName').addEventListener('click', () => {
    const val = document.getElementById('studentNameInput').value.trim();
    appState.studentName = val;
    saveState();
    showToast(val ? `Perfil guardado para ${val}.` : 'Nombre limpiado.');
  });

  document.getElementById('btnPrintReport').addEventListener('click', () => {
    window.print();
  });

  document.getElementById('btnResetProgress').addEventListener('click', () => {
    if (confirm('¿Seguro que deseas borrar todas tus calificaciones y progreso guardado en este navegador?')) {
      appState = getDefaultState();
      saveState();
      refreshNavMenus();
      renderProgressDashboard();
      showToast('Progreso reiniciado correctamente.');
    }
  });

  // Delegación global para botones dinámicos (navegación, temas, refuerzo, historial)
  document.body.addEventListener('click', (e) => {
    const navEl = e.target.closest('[data-nav]');
    if (navEl) {
      e.preventDefault();
      navigateTo(navEl.getAttribute('data-nav'));
      return;
    }

    const openTopicEl = e.target.closest('[data-open-topic]');
    if (openTopicEl) {
      const topicId = openTopicEl.getAttribute('data-open-topic');
      closeMobileAndDropdowns();
      if (!isModuleUnlocked(topicId)) {
        showToast(getPrerequisiteMessage(topicId));
        const meta = getModuleMeta(topicId);
        if (meta) navigateTo(meta.branch);
      } else {
        startTopicQuiz(topicId);
      }
      return;
    }

    const startTopicEl = e.target.closest('[data-start-topic]');
    if (startTopicEl) {
      const topicId = startTopicEl.getAttribute('data-start-topic');
      startTopicQuiz(topicId);
      return;
    }

    const reinfEl = e.target.closest('[data-open-reinforcement]');
    if (reinfEl) {
      const moduleId = reinfEl.getAttribute('data-open-reinforcement');
      openReinforcementForModule(moduleId);
      return;
    }

    const viewAttemptEl = e.target.closest('[data-view-attempt]');
    if (viewAttemptEl) {
      const attemptId = viewAttemptEl.getAttribute('data-view-attempt');
      const found = appState.history.find(h => h.id === attemptId);
      if (found) openAttemptResults(found);
      return;
    }
  });

  // Render inicial de fórmulas KaTeX si el script ya cargó
  window.addEventListener('load', () => {
    renderMath(document.body);
  });
}

document.addEventListener('DOMContentLoaded', initApp);
