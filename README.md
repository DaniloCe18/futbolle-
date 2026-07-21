# Futbolle ⚽

Proyecto Final Individual — Desarrollo y Arquitecturas Web 2026 (UAI).

Futbolle es un juego estilo *Wordle* de futbolistas: el sistema elige un jugador secreto obtenido desde la API de la cátedra, y el usuario debe adivinarlo en un máximo de **8 intentos**, recibiendo pistas visuales (colores y flechas) por cada atributo comparado.

🔗 **Jugar online:** `https://<tu-usuario>.github.io/<tu-repo>/` (actualizar este link antes de la entrega).

## Cómo se juega

1. Ingresá tu nombre (mínimo 3 letras) y elegí una dificultad.
2. Escribí el nombre de un futbolista en el buscador y seleccionalo del autocompletado.
3. Por cada intento vas a ver el feedback de: **Nacionalidad**, **Club**, **Posición**, **Edad**, **Overall** y **Altura**.
   - 🟩 Verde: el atributo coincide con el del jugador secreto.
   - 🟥 Rojo: no coincide.
   - ▲ / ▼: para Edad, Overall y Altura, indica si el valor del jugador secreto es mayor o menor.
4. Ganás si adivinás el nombre correcto dentro de los 8 intentos. Si los agotás, perdés y se revela el jugador secreto.

### Dificultades

| Dificultad | Pista extra |
|---|---|
| Fácil | Se muestra la foto del jugador secreto desenfocada, y se va aclarando con cada intento fallido. |
| Medio | Sin foto: se van revelando de a poco Altura, Edad y Overall del jugador secreto a medida que se agotan intentos. |
| Difícil | Sin pistas adicionales. Solo el feedback de colores y flechas de cada intento. |

Al ganar se calcula un puntaje: `puntos base según dificultad − (intentos usados − 1) × 10 + bono por tiempo`. El puntaje mínimo en una partida ganada es 10.

## Funcionalidades

- Juego completo con validaciones, modales (sin `alert`), tablero dinámico y autocompletado contra la API.
- Contador de intentos restantes y temporizador (arranca en el primer intento).
- Botón para reiniciar la partida sin recargar la página.
- Manejo de errores de red mediante modales.
- Modo claro / oscuro persistente en `localStorage`.
- Sonidos simples generados con la Web Audio API (acierto, victoria, derrota).
- Historial de partidas en `localStorage` (nombre, resultado, intentos, fecha/hora, duración), visible desde un modal y ordenable por fecha o cantidad de intentos.
- Marcador global de victorias y derrotas (persistente en `localStorage`), visible en la pantalla inicial y junto al botón "Nueva partida".
- Pista adicional: foto del jugador secreto desenfocada con revelado progresivo (dificultad fácil).
- Página de Contacto con validaciones en JavaScript que abre el cliente de mail predeterminado (`mailto:`).

> **Nota sobre los datos:** el dataset provisto por la cátedra tiene estilo FIFA, por lo que el club de cada jugador puede no reflejar su equipo actual en la vida real. Esto se aclara en la pantalla inicial del juego.

## Endpoints utilizados

Provistos por la cátedra, consumidos siempre con `fetch` (nunca hardcodeados):

- `GET /api/players/search?q=&limit=8` — alimenta el autocompletado.
- `GET /api/players/random` — obtiene el jugador secreto de cada partida.

Base URL: `https://futbolle-daw-uai-2026.onrender.com`

## Estructura del proyecto

```
futbolle/
├── index.html          Pantalla principal del juego
├── contacto.html        Formulario de contacto
├── css/
│   ├── reset.css         Normalización cross-browser
│   └── styles.css        Estilos del proyecto (Flexbox)
├── js/
│   ├── configuracion.js    Constantes globales
│   ├── utilidades.js       Funciones auxiliares (tiempo, validaciones, espera)
│   ├── almacenamiento.js   Acceso a localStorage (tema, historial y marcador)
│   ├── tema.js              Modo claro / oscuro
│   ├── api.js                Llamadas fetch a la API de la cátedra
│   ├── juego.js              Estado y lógica del juego (comparaciones, puntaje)
│   ├── interfaz.js           Renderizado del DOM (tablero, modales, pistas)
│   ├── eventos.js           Manejo de eventos y sonido
│   ├── inicio.js              Inicialización de index.html
│   └── contacto.js         Lógica de la página de contacto
├── img/
│   └── favicon.svg
├── .gitignore
└── README.md
```

## Tecnologías

HTML5, CSS3 (Flexbox) y JavaScript ES5 estricto (`'use strict'`), sin frameworks ni dependencias externas más que Google Fonts.

## Cómo correrlo localmente

No requiere instalación ni build. Alcanza con abrir `index.html` en el navegador, o servirlo con cualquier servidor estático (por ejemplo la extensión *Live Server* de VS Code), ya que las peticiones se hacen contra la API pública de la cátedra.

## Autor

Trabajo Final Individual — Desarrollo y Arquitecturas Web 2026, Universidad Abierta Interamericana.
