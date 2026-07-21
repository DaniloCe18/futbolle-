'use strict';
function agregarCeroAlPrincipio(valor) {
    if (valor < 10) {
        return '0' + valor;
    }
    return String(valor);
}
function formatearTiempo(segundosTotales) {
    var minutos, segundos;
    minutos = Math.floor(segundosTotales / 60);
    segundos = segundosTotales % 60;
    return agregarCeroAlPrincipio(minutos) + ':' + agregarCeroAlPrincipio(segundos);
}
function normalizarTexto(valor) {
    return valor.trim().toLowerCase();
}
function esNombreAlfanumerico(valor) {
    var patron;
    patron = /^[a-zA-ZÀ-ÿ0-9\s]+$/;
    return patron.test(valor.trim()) === true && valor.trim().length > 0;
}
function esMailValido(valor) {
    var patron;
    patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return patron.test(valor.trim()) === true;
}
function esperarInactividad(funcionCallback, esperaMs) {
    var idEspera;
    idEspera = null;
    function funcionConEspera() {
        var argumentos;
        argumentos = arguments;
        if (idEspera !== null) {
            clearTimeout(idEspera);
        }
        idEspera = setTimeout(function ejecutarConEspera() {
            funcionCallback.apply(null, argumentos);
        }, esperaMs);
    }
    return funcionConEspera;
}
