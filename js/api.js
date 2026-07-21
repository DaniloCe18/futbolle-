'use strict';
var callbackExitoPendiente = null;
var callbackErrorPendiente = null;
function manejarJsonApi(datos) {
    var callbackExito;
    callbackExito = callbackExitoPendiente;
    callbackExitoPendiente = null;
    callbackErrorPendiente = null;
    if (callbackExito !== null) {
        callbackExito(datos);
    }
}
function manejarErrorApi(error) {
    var callbackError;
    callbackError = callbackErrorPendiente;
    callbackExitoPendiente = null;
    callbackErrorPendiente = null;
    if (callbackError !== null) {
        callbackError(error);
    }
}
function manejarRespuestaApi(respuesta) {
    if (respuesta.ok === true) {
        respuesta.json().then(manejarJsonApi).catch(manejarErrorApi);
    } else {
        manejarErrorApi(new Error('El servidor respondió con un error (' + respuesta.status + ')'));
    }
}
function pedirJugadorAleatorio(alExito, alError) {
    callbackExitoPendiente = alExito;
    callbackErrorPendiente = alError;
    fetch(URL_ALEATORIO_API).then(manejarRespuestaApi).catch(manejarErrorApi);
}
function pedirSugerenciasJugadores(consulta, alExito, alError) {
    var url;
    callbackExitoPendiente = alExito;
    callbackErrorPendiente = alError;
    url = URL_BUSQUEDA_API + '?q=' + encodeURIComponent(consulta) + '&limit=' + LIMITE_RESULTADOS_BUSQUEDA;
    fetch(url).then(manejarRespuestaApi).catch(manejarErrorApi);
}
