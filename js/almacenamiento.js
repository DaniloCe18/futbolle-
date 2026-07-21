'use strict';
function obtenerTemaGuardado() {
    var valorGuardado;
    valorGuardado = localStorage.getItem(CLAVE_ALMACENAMIENTO_TEMA);
    if (valorGuardado === 'light' || valorGuardado === 'dark') {
        return valorGuardado;
    }
    return 'dark';
}
function guardarTema(tema) {
    localStorage.setItem(CLAVE_ALMACENAMIENTO_TEMA, tema);
}
function obtenerHistorial() {
    var valorGuardado, valorConvertido;
    valorGuardado = localStorage.getItem(CLAVE_ALMACENAMIENTO_HISTORIAL);
    if (valorGuardado === null) {
        return [];
    }
    valorConvertido = JSON.parse(valorGuardado);
    if (Array.isArray(valorConvertido) === true) {
        return valorConvertido;
    }
    return [];
}
function guardarPartidaEnHistorial(partida) {
    var historial;
    historial = obtenerHistorial();
    historial.push(partida);
    localStorage.setItem(CLAVE_ALMACENAMIENTO_HISTORIAL, JSON.stringify(historial));
}
function compararPorFechaDescendente(partidaA, partidaB) {
    return new Date(partidaB.fecha).getTime() - new Date(partidaA.fecha).getTime();
}
function compararPorIntentosAscendente(partidaA, partidaB) {
    return partidaA.intentos - partidaB.intentos;
}
function ordenarHistorial(historial, ordenarPor) {
    var historialOrdenado;
    historialOrdenado = historial.slice();
    if (ordenarPor === 'intentos') {
        historialOrdenado.sort(compararPorIntentosAscendente);
    } else {
        historialOrdenado.sort(compararPorFechaDescendente);
    }
    return historialOrdenado;
}
function obtenerMarcador() {
    var valorGuardado, valorConvertido;
    valorGuardado = localStorage.getItem(CLAVE_ALMACENAMIENTO_MARCADOR);
    if (valorGuardado === null) {
        return { victorias: 0, derrotas: 0 };
    }
    valorConvertido = JSON.parse(valorGuardado);
    if (valorConvertido !== null && typeof valorConvertido === 'object') {
        return valorConvertido;
    }
    return { victorias: 0, derrotas: 0 };
}
function incrementarMarcador(gano) {
    var marcador;
    marcador = obtenerMarcador();
    if (gano === true) {
        marcador.victorias = marcador.victorias + 1;
    } else {
        marcador.derrotas = marcador.derrotas + 1;
    }
    localStorage.setItem(CLAVE_ALMACENAMIENTO_MARCADOR, JSON.stringify(marcador));
    return marcador;
}
