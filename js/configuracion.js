'use strict';
var URL_BASE_API = 'https://futbolle-daw-uai-2026.onrender.com';
var URL_BUSQUEDA_API = URL_BASE_API + '/api/players/search';
var URL_ALEATORIO_API = URL_BASE_API + '/api/players/random';
var INTENTOS_MAXIMOS = 8;
var LARGO_MINIMO_NOMBRE_JUGADOR = 3;
var LARGO_MINIMO_BUSQUEDA = 2;
var LIMITE_RESULTADOS_BUSQUEDA = 8;
var ESPERA_BUSQUEDA_MS = 300;
var CLAVE_ALMACENAMIENTO_HISTORIAL = 'futbolleHistorial';
var CLAVE_ALMACENAMIENTO_TEMA = 'futbolleTema';
var CLAVE_ALMACENAMIENTO_MARCADOR = 'futbolleMarcador';
var PUNTAJE_BASE_POR_DIFICULTAD = {
    facil: 60,
    medio: 80,
    dificil: 100
};
var SEGUNDOS_BONO_RAPIDO = 60;
var SEGUNDOS_BONO_MEDIO = 120;
var PUNTOS_BONO_RAPIDO = 20;
var PUNTOS_BONO_MEDIO = 10;
var PUNTAJE_MINIMO_VICTORIA = 10;
var ETIQUETAS_DIFICULTAD = {
    facil: 'Fácil',
    medio: 'Medio',
    dificil: 'Difícil'
};
var ETIQUETAS_ATRIBUTOS = {
    nationality: 'Nacionalidad',
    club: 'Club',
    position: 'Posición',
    age: 'Edad',
    overall: 'Overall',
    heightCm: 'Altura'
};
var CRONOGRAMA_REVELADO_PISTAS = [
    { intentos: 1, clave: 'heightCm', etiqueta: 'Altura' },
    { intentos: 3, clave: 'age', etiqueta: 'Edad' },
    { intentos: 5, clave: 'overall', etiqueta: 'Overall' }
];
