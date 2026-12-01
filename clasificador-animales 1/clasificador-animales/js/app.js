/* ==========================================================
   app.js — INTERFAZ (programación funcional)
   Toda la clasificación la hace Prolog; aquí solo se consulta,
   se transforman los datos con funciones puras y se dibuja.
   ========================================================== */
(function (global) {
  'use strict';
  const { pipe, congelar, aClave, capitalizar, unicos, ordenarPor, levenshtein } = global.Funcional;
  const { crearMotor, atomo } = global.Prolog;
  const $ = (id) => document.getElementById(id);

  const escapar = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const lista = (xs) => `[${xs.join(', ')}]`;

  /* ---------- Vistas (funciones puras: datos -> HTML) ---------- */
  // Las líneas reproducen las consultas Prolog que produjeron cada dato
  const razonamiento = (a) => [
    `?- tipos_alimento(${a.id}, T).`, `   T = ${lista(a.tipos)}.`,
    `?- dieta(${a.id}, D).`, `   D = ${a.dieta}.      % ${a.motivo_dieta}`,
    `?- reproduccion(${a.id}, R).`, `   R = ${a.reproduccion}.      % ${a.motivo_reproduccion}`,
    `?- es_vertebrado(${a.id}).`, `   ${a.vertebrado === 'si' ? 'true' : 'false'}.`,
    `?- respiracion(${a.id}, R).`, `   R = '${a.respiracion}'.`,
  ].join('\n');

  const vistaFicha = (a) => `
    <article class="ficha">
      <div class="emoji">${a.emoji}</div>
      <div>
        <h3>${a.nombre}</h3>
        <div class="cientifico">${a.cientifico}</div>
        <div class="etiquetas">
          <span class="etiqueta dieta dieta-${a.dieta}">${capitalizar(a.dieta_texto)}</span>
          <span class="etiqueta">${capitalizar(a.reproduccion_texto)}</span>
          <span class="etiqueta">${a.clase_nombre}</span>
          <span class="etiqueta">${a.vertebrado === 'si' ? 'Vertebrado' : 'Invertebrado'}</span>
        </div>
        <table class="tabla">
          <tr><th>Reino</th><td>Animalia</td></tr>
          <tr><th>Clase</th><td>${a.clase_nombre}</td></tr>
          <tr><th>Orden</th><td>${a.orden}</td></tr>
          <tr><th>Familia</th><td>${a.familia}</td></tr>
          <tr><th>Especie</th><td><em>${a.cientifico}</em></td></tr>
          <tr><th>Alimentación</th><td>${capitalizar(a.dieta_texto)}${a.subtipo_de ? ` (tipo de ${a.subtipo_de})` : ''}</td></tr>
          <tr><th>¿Qué come?</th><td>${capitalizar(a.come.join(', '))}</td></tr>
          <tr><th>Reproducción</th><td>${capitalizar(a.reproduccion_texto)}</td></tr>
          <tr><th>Respiración</th><td>${a.respiracion}</td></tr>
          <tr><th>Temperatura corporal</th><td>${a.temperatura}</td></tr>
          <tr><th>Hábitat</th><td>${a.habitat}</td></tr>
        </table>
        ${a.nota ? `<div class="nota">${a.nota}</div>` : ''}
        <details class="razonamiento">
          <summary>Ver razonamiento en Prolog</summary>
          <pre>${escapar(razonamiento(a))}</pre>
        </details>
      </div>
    </article>`;

  const vistaNoEncontrado = (texto, nombres) => `
    <p class="mensaje">Prolog no encontró <strong>"${escapar(texto)}"</strong>: la meta <code>identificar(${escapar(aClave(texto) || '_')}, Id)</code> falló.
    ${nombres.length ? '¿Quisiste decir…?' : 'Prueba con otro nombre.'}</p>
    <div class="sugerencias">${nombres.map(([id, nombre]) => `<button class="chip" data-animal="${id}">${nombre}</button>`).join('')}</div>`;

  const vistaTarjeta = (a) => `
    <div class="tarjeta" data-animal="${a.id}">
      <div class="icono">${a.emoji}</div>
      <div class="nombre">${a.nombre}</div>
      <div class="sub">${capitalizar(a.dieta_texto)} · ${a.reproduccion_texto}</div>
    </div>`;

  const vistaOpciones = (titulo, pares) =>
    [`<option value="">${titulo}</option>`, ...pares.map(([valor, texto]) => `<option value="${escapar(valor)}">${capitalizar(texto)}</option>`)].join('');

  const vistaConsola = (meta, lineas, error) => `
    <div class="linea meta">?- ${escapar(meta)}</div>
    ${error ? `<div class="linea error">${escapar(error)}</div>`
      : lineas.length ? lineas.map((l, i) => `<div class="linea">${escapar(l)}${i < lineas.length - 1 ? ' ;' : '.'}</div>`).join('')
        : '<div class="linea falso">false.</div>'}`;

  /* ---------- Funciones puras sobre los datos que entrega Prolog ---------- */
  const filtrarPor = (campo, valor) => (xs) => (valor ? xs.filter((a) => a[campo] === valor) : xs);
  const ordenarAlfabetico = (xs) => [...xs].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
  const opcionesDe = (fichas, campo, texto) =>
    unicos(fichas.map((a) => `${a[campo]}|${a[texto]}`)).map((s) => s.split('|')).sort((a, b) => a[1].localeCompare(b[1], 'es'));

  // Sugerencias por parecido (distancia de Levenshtein) contra todas las claves de Prolog
  const sugerir = (claves, texto, max = 4) => {
    const t = aClave(texto);
    return t.length < 2 ? [] : pipe(
      (xs) => xs.map(([clave, id]) => ({ id, d: clave.startsWith(t) || clave.includes(`_${t}`) ? 0 : levenshtein(t, clave) })),
      (xs) => xs.filter((x) => x.d <= Math.max(2, Math.floor(t.length / 3))),
      ordenarPor((x) => x.d),
      (xs) => unicos(xs.map((x) => x.id)).slice(0, max)
    )(claves);
  };

  // Una ficha llega como lista Prolog [nombre-vaca, ...]; se convierte en objeto
  const aFicha = (pares) => congelar(Object.fromEntries(pares));

  /* ---------- Aplicación (efectos: consultas y DOM) ---------- */
  const iniciarApp = (motor, datos) => {
    const { fichas, claves, alimentos } = datos;
    const porId = new Map(fichas.map((a) => [a.id, a]));

    const mostrarAnimal = async (texto) => {
      if (!texto.trim()) return void ($('resultado').innerHTML = '');
      const clave = aClave(texto);
      const [r] = clave ? await motor.consultar(`identificar(${atomo(clave)}, Id), ficha(Id, F).`, 1) : [];
      $('resultado').innerHTML = r
        ? vistaFicha(aFicha(r.F))
        : vistaNoEncontrado(texto, sugerir(claves, texto).map((id) => [id, porId.get(id).nombre]));
    };

    const seleccionar = (id) => {
      $('entrada').value = porId.get(id).nombre;
      mostrarAnimal(id).then(() => $('resultado').scrollIntoView({ behavior: 'smooth', block: 'center' }));
    };

    const actualizarGaleria = () => {
      const resultado = pipe(
        filtrarPor('dieta', $('filtroDieta').value),
        filtrarPor('reproduccion', $('filtroReproduccion').value),
        filtrarPor('clase', $('filtroClase').value),
        ordenarAlfabetico
      )(fichas);
      $('conteo').textContent = `${resultado.length} animal(es) encontrados`;
      $('galeria').innerHTML = resultado.map(vistaTarjeta).join('');
    };

    const actualizarQuienCome = async () => {
      const alimento = $('selectAlimento').value;
      $('metaQuienCome').textContent = `?- quien_come(${alimento ? atomo(alimento) : 'Alimento'}, Animales).`;
      const [r] = alimento ? await motor.consultar(`quien_come(${atomo(alimento)}, L).`, 1) : [];
      $('resultadoConsulta').innerHTML = r
        ? r.L.map((id) => vistaTarjeta(porId.get(id))).join('')
        : `<p class="mensaje">${alimento ? 'false.' : 'Selecciona un alimento.'}</p>`;
    };

    const ejecutarConsola = async (texto) => {
      const meta = texto.trim().replace(/\.?$/, '.');
      if (meta === '.') return;
      const salida = await motor.consultarTexto(meta, 30).then((l) => ({ l }), (e) => ({ l: [], e: e.message }));
      $('salidaConsola').innerHTML = vistaConsola(meta, salida.l, salida.e) + $('salidaConsola').innerHTML;
    };

    // Delegación: un solo escuchador para tarjetas, sugerencias y ejemplos de la consola
    document.addEventListener('click', (e) => {
      const animal = e.target.closest('[data-animal]');
      const ejemplo = e.target.closest('[data-meta]');
      if (animal) seleccionar(animal.dataset.animal);
      if (ejemplo) { $('entradaConsola').value = ejemplo.dataset.meta; ejecutarConsola(ejemplo.dataset.meta); }
    });

    $('listaAnimales').innerHTML = fichas.map((a) => `<option value="${a.nombre}">`).join('');
    $('filtroDieta').innerHTML = vistaOpciones('Todas', opcionesDe(fichas, 'dieta', 'dieta_texto'));
    $('filtroReproduccion').innerHTML = vistaOpciones('Todas', opcionesDe(fichas, 'reproduccion', 'reproduccion_texto'));
    $('filtroClase').innerHTML = vistaOpciones('Todas', opcionesDe(fichas, 'clase', 'clase_nombre'));
    $('selectAlimento').innerHTML = vistaOpciones('Elige un alimento', alimentos.map((a) => [a, a]));
    $('estado').textContent = `Programa animales.pl cargado en Tau Prolog · ${fichas.length} animales`;

    $('formBusqueda').addEventListener('submit', (e) => { e.preventDefault(); mostrarAnimal($('entrada').value); });
    $('formConsola').addEventListener('submit', (e) => { e.preventDefault(); ejecutarConsola($('entradaConsola').value); });
    ['filtroDieta', 'filtroReproduccion', 'filtroClase'].forEach((id) => $(id).addEventListener('change', actualizarGaleria));
    $('selectAlimento').addEventListener('change', actualizarQuienCome);
    document.querySelectorAll('button, input, select').forEach((el) => (el.disabled = false));

    actualizarGaleria();
    actualizarQuienCome();
  };

  // Carga Prolog y pide de una vez los datos que la interfaz necesita
  const iniciar = () =>
    crearMotor()
      .then((motor) =>
        Promise.all([
          motor.consultar('todas_las_fichas(L).', 1),
          motor.consultar('claves(L).', 1),
          motor.consultar('alimentos(L).', 1),
        ]).then(([[f], [c], [a]]) => iniciarApp(motor, congelar({ fichas: f.L.map(aFicha), claves: c.L, alimentos: a.L })))
      )
      .catch((e) => { $('estado').textContent = `Error al cargar Prolog: ${e.message}`; });

  document.addEventListener('DOMContentLoaded', iniciar);
})(window);
