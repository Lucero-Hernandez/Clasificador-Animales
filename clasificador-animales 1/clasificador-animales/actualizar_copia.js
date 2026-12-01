// Copia prolog/animales.pl dentro de js/programa_prolog.js para que la página
// funcione abriendo index.html con doble clic. Ejecutar: node actualizar_copia.js
const fs = require('fs');
const programa = fs.readFileSync(__dirname + '/prolog/animales.pl', 'utf8');
const js = '/* Copia generada de prolog/animales.pl (no editar aquí: editar el .pl y ejecutar node actualizar_copia.js) */\n'
  + 'window.PROGRAMA_PROLOG = String.raw`' + programa.replace(/`/g, "'") + '`;\n';
fs.writeFileSync(__dirname + '/js/programa_prolog.js', js);
console.log('js/programa_prolog.js actualizado');
