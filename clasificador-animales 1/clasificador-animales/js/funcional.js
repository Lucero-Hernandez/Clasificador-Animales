/* ==========================================================
   funcional.js — Utilidades de PROGRAMACIÓN FUNCIONAL
   Todas son funciones puras: no modifican datos externos y
   siempre devuelven el mismo resultado para la misma entrada.
   ========================================================== */
(function (global) {
  'use strict';

  // Composición: pipe(f, g, h)(x) === h(g(f(x)))
  const pipe = (...fns) => (x) => fns.reduce((valor, fn) => fn(valor), x);

  // Inmutabilidad profunda: congela un objeto y todo lo que contiene
  const congelar = (obj) => {
    Object.values(obj).forEach((v) => v && typeof v === 'object' && congelar(v));
    return Object.freeze(obj);
  };

  // "León " -> "leon" (sin acentos, minúsculas, sin espacios extra)
  const normalizar = (texto) =>
    String(texto ?? '')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .trim()
      .replace(/\s+/g, ' ');

  // "Oso Pardo" -> "oso_pardo" (forma de átomo Prolog que usan los hechos)
  const aClave = (texto) => normalizar(texto).replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');

  const unicos = (lista) => [...new Set(lista)];

  const capitalizar = (t) => (t ? t.charAt(0).toUpperCase() + t.slice(1) : t);

  const ordenarPor = (fn) => (lista) => [...lista].sort((a, b) => fn(a) - fn(b));

  // Distancia de Levenshtein (cuántas letras cambian entre dos palabras), sin bucles ni mutación
  const levenshtein = (a, b) => {
    const filaInicial = Array.from({ length: b.length + 1 }, (_, j) => j);
    const ultimaFila = [...a].reduce(
      (filaPrevia, letraA, i) =>
        [...b].reduce(
          (fila, letraB, j) => [
            ...fila,
            Math.min(fila[j] + 1, filaPrevia[j + 1] + 1, filaPrevia[j] + (letraA === letraB ? 0 : 1)),
          ],
          [i + 1]
        ),
      filaInicial
    );
    return ultimaFila[b.length];
  };

  global.Funcional = congelar({ pipe, congelar, normalizar, aClave, unicos, capitalizar, ordenarPor, levenshtein });
})(typeof window !== 'undefined' ? window : globalThis);
