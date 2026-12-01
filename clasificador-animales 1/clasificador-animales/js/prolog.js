/* ==========================================================
   prolog.js — PUENTE entre JavaScript y Prolog (Tau Prolog)
   Carga animales.pl, ejecuta consultas y convierte las
   respuestas de Prolog en valores de JavaScript.
   ========================================================== */
(function (global) {
  'use strict';
  const { congelar } = global.Funcional;
  const pl = global.pl; // intérprete Tau Prolog (js/lib/tau-prolog)

  const LIMITE_PASOS = 500000; // máximo de inferencias por respuesta: evita ciclos infinitos

  // Término Prolog -> valor JS: lista -> arreglo, Clave-Valor -> [clave, valor], átomo -> texto
  const aJS = (t) => {
    if (pl.type.is_number(t)) return t.value;
    if (pl.type.is_variable(t)) return null;
    if (t.indicator === './2') return [aJS(t.args[0]), ...aJS(t.args[1])];
    if (t.indicator === '[]/0') return [];
    if (t.indicator === '-/2') return [aJS(t.args[0]), aJS(t.args[1])];
    return t.args.length === 0 ? t.id : t.toString({ quoted: true });
  };

  const ligadurasAJS = (respuesta) =>
    Object.fromEntries(Object.entries(respuesta.links).map(([variable, termino]) => [variable, aJS(termino)]));

  // Átomo seguro: 'texto' con comillas escapadas (evita inyectar código Prolog)
  const atomo = (texto) => `'${String(texto).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

  // Ejecuta una meta y reúne hasta "max" respuestas. Cada consulta usa su propio hilo,
  // así varias consultas simultáneas no se mezclan.
  const ejecutar = (sesion) => (meta, max = 1000) =>
    new Promise((resolver, rechazar) => {
      const hilo = new pl.type.Thread(sesion);
      const fin = (respuestas) => resolver({ respuestas, formatear: (r) => pl.format_answer(r, hilo, { quoted: true }) });
      const error = (e) => rechazar(new Error(pl.format_answer(e, hilo, { quoted: true })));
      const siguiente = (respuestas) =>
        hilo.answer({
          success: (r) => (respuestas.length + 1 >= max ? fin([...respuestas, r]) : siguiente([...respuestas, r])),
          fail: () => fin(respuestas),
          error,
          limit: () => rechazar(new Error('Se superó el límite de inferencias (¿ciclo infinito?)')),
        });
      hilo.query(meta, { success: () => siguiente([]), error });
    });

  // Carga el programa: crea la sesión y consulta (consult) el código fuente
  const cargar = (programa) =>
    new Promise((resolver, rechazar) => {
      const sesion = pl.create(LIMITE_PASOS);
      sesion.consult(programa, {
        success: () => resolver(sesion),
        error: (e) => rechazar(new Error(pl.format_answer(e, sesion, { quoted: true }))),
      });
    });

  // Con servidor local se lee prolog/animales.pl; con doble clic (file://) el navegador
  // lo bloquea y se usa la copia de js/programa_prolog.js
  const leerPrograma = () =>
    global.location.protocol.startsWith('http')
      ? fetch('prolog/animales.pl')
          .then((r) => (r.ok ? r.text() : Promise.reject(new Error('sin archivo'))))
          .catch(() => global.PROGRAMA_PROLOG)
      : Promise.resolve(global.PROGRAMA_PROLOG);

  const crearMotor = () =>
    leerPrograma()
      .then(cargar)
      .then((sesion) => {
        const correr = ejecutar(sesion);
        return congelar({
          // Respuestas como objetos JS: [{ X: 'vaca' }, ...]
          consultar: (meta, max) => correr(meta, max).then(({ respuestas }) => respuestas.map(ligadurasAJS)),
          // Respuestas como texto, igual que en la consola de Prolog: "X = vaca"
          consultarTexto: (meta, max) => correr(meta, max).then(({ respuestas, formatear }) => respuestas.map(formatear)),
        });
      });

  global.Prolog = congelar({ crearMotor, atomo });
})(window);
