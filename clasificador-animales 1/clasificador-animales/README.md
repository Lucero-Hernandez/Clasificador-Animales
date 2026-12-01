# Clasificador de Animales (Prolog + JavaScript funcional)

Página web que clasifica animales. Toda la lógica (hechos y reglas) está escrita en **Prolog** (`prolog/animales.pl`) y se ejecuta en el navegador con el intérprete **Tau Prolog**. JavaScript, escrito con estilo **funcional**, solo hace consultas y dibuja la página.

## Cómo ejecutar

**Página web:** abre `index.html` con doble clic (Chrome, Edge o Firefox). No requiere instalar nada ni internet.

**Con servidor local (opcional):** `python -m http.server 8000` dentro de la carpeta y entra a http://localhost:8000. Así la página lee directamente `prolog/animales.pl`.

**En SWI-Prolog:**

```
swipl prolog/animales.pl
?- ficha(vaca, F).
?- dieta(X, piscivoro).
?- come(Quien, insectos).
?- reproduccion(X, ovoviviparo).
```

## Estructura

```
clasificador-animales/
├── index.html              Página principal
├── README.md
├── actualizar_copia.js     Copia animales.pl dentro de js/programa_prolog.js
├── prolog/
│   └── animales.pl         PROGRAMA PROLOG: hechos y reglas
├── css/
│   └── estilos.css
└── js/
    ├── lib/tau-prolog/     Intérprete de Prolog para el navegador (licencia BSD-3)
    ├── programa_prolog.js  Copia de animales.pl (para abrir con doble clic)
    ├── funcional.js        Utilidades funcionales puras
    ├── prolog.js           Puente JavaScript ↔ Prolog
    └── app.js              Interfaz
```

## Si modificas animales.pl

Al abrir con doble clic, el navegador no permite leer archivos `.pl`, por eso la página usa la copia `js/programa_prolog.js`. Después de editar `animales.pl`, actualiza la copia con:

```
node actualizar_copia.js
```

(Con servidor local no hace falta: la página lee el `.pl` directamente.)
