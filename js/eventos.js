'use strict';
var manejadorBusquedaConEspera = null;
var contextoAudioCompartido = null;
function obtenerContextoAudio() {
    if (contextoAudioCompartido === null) {
        contextoAudioCompartido = new (window.AudioContext || window.webkitAudioContext)();
    }
    return contextoAudioCompartido;
}
function reproducirTono(frecuencia, duracionMs) {
    var contexto, oscilador, nodoVolumen;
    contexto = obtenerContextoAudio();
    oscilador = contexto.createOscillator();
    nodoVolumen = contexto.createGain();
    oscilador.type = 'sine';
    oscilador.frequency.value = frecuencia;
    nodoVolumen.gain.value = 0.08;
    oscilador.connect(nodoVolumen);
    nodoVolumen.connect(contexto.destination);
    oscilador.start();
    oscilador.stop(contexto.currentTime + (duracionMs / 1000));
}
function reproducirSonidoAcierto() {
    reproducirTono(523, 120);
}
function reproducirSonidoVictoriaPasoDos() {
    reproducirTono(880, 150);
}
function reproducirSonidoVictoriaPasoTres() {
    reproducirTono(1046, 220);
}
function reproducirSonidoVictoria() {
    reproducirTono(659, 150);
    setTimeout(reproducirSonidoVictoriaPasoDos, 150);
    setTimeout(reproducirSonidoVictoriaPasoTres, 300);
}
function reproducirSonidoDerrota() {
    reproducirTono(196, 400);
}
function validarNombreJugador() {
    var valor;
    valor = referenciasDom.campoNombreJugador.value;
    if (valor.trim().length < LARGO_MINIMO_NOMBRE_JUGADOR || esNombreAlfanumerico(valor) === false) {
        referenciasDom.errorNombreJugador.textContent = 'Ingresá un nombre de al menos ' + LARGO_MINIMO_NOMBRE_JUGADOR + ' letras.';
        return false;
    }
    referenciasDom.errorNombreJugador.textContent = '';
    return true;
}
function manejarExitoJugadorAleatorio(jugador) {
    estadoJuego.jugadorSecreto = jugador;
    configurarPistasDificultad(estadoJuego.dificultad, jugador);
}
function manejarErrorJugadorAleatorio(error) {
    mostrarModalError('No pudimos obtener el jugador secreto. Probá de nuevo. (' + error.message + ')');
    ocultarElemento(referenciasDom.panelJuego);
    mostrarElemento(referenciasDom.panelInicio);
}
function iniciarNuevaPartida(nombreJugador, dificultad) {
    detenerCronometro();
    reiniciarEstadoJuego(nombreJugador, dificultad);
    limpiarTablero();
    limpiarSugerencias();
    referenciasDom.campoBusqueda.value = '';
    jugadorSeleccionado = null;
    actualizarIntentosRestantes();
    actualizarVistaDificultad(dificultad);
    actualizarVistaTiempo(0);
    ocultarElemento(referenciasDom.panelInicio);
    mostrarElemento(referenciasDom.panelJuego);
    pedirJugadorAleatorio(manejarExitoJugadorAleatorio, manejarErrorJugadorAleatorio);
}
function manejarEnvioFormularioInicio(evento) {
    var dificultad;
    evento.preventDefault();
    if (validarNombreJugador() === false) {
        return;
    }
    dificultad = referenciasDom.selectorDificultad.value;
    iniciarNuevaPartida(referenciasDom.campoNombreJugador.value.trim(), dificultad);
}
function manejarExitoSugerencias(jugadores) {
    renderizarSugerencias(jugadores);
}
function manejarErrorSugerencias(error) {
    limpiarSugerencias();
    mostrarModalError('No pudimos buscar jugadores. Probá de nuevo. (' + error.message + ')');
}
function manejarCambioBusqueda() {
    var consulta;
    jugadorSeleccionado = null;
    consulta = referenciasDom.campoBusqueda.value.trim();
    if (consulta.length < LARGO_MINIMO_BUSQUEDA) {
        limpiarSugerencias();
        return;
    }
    pedirSugerenciasJugadores(consulta, manejarExitoSugerencias, manejarErrorSugerencias);
}
function finalizarPartida() {
    var intentosUsados, puntaje;
    detenerCronometro();
    intentosUsados = estadoJuego.intentos.length;
    if (estadoJuego.gano === true) {
        puntaje = calcularPuntaje(estadoJuego.dificultad, intentosUsados, estadoJuego.segundosTranscurridos);
        reproducirSonidoVictoria();
    } else {
        puntaje = 0;
        reproducirSonidoDerrota();
    }
    guardarPartidaEnHistorial({
        nombreJugador: estadoJuego.nombreJugador,
        resultado: estadoJuego.gano === true ? 'gano' : 'perdio',
        intentos: intentosUsados,
        fecha: new Date().toISOString(),
        duracionSegundos: estadoJuego.segundosTranscurridos
    });
    incrementarMarcador(estadoJuego.gano);
    actualizarVistaMarcador();
    mostrarModalResultado(estadoJuego.gano, estadoJuego.jugadorSecreto, intentosUsados, puntaje);
}
function manejarClicAdivinar() {
    var valorIngresado, comparacion, cantidadCoincidencias, clave;
    valorIngresado = referenciasDom.campoBusqueda.value.trim();
    if (valorIngresado.length === 0) {
        mostrarModalError('Ingresá un nombre de jugador.');
        return;
    }
    if (jugadorSeleccionado === null || normalizarTexto(jugadorSeleccionado.name) !== normalizarTexto(valorIngresado)) {
        mostrarModalError('Seleccioná un jugador válido de la lista de sugerencias.');
        return;
    }
    if (yaSeIntentoEsteNombre(jugadorSeleccionado.name) === true) {
        mostrarModalError('Ya intentaste con ese jugador.');
        return;
    }
    if (estadoJuego.intentos.length === 0) {
        iniciarCronometro();
    }
    comparacion = registrarIntento(jugadorSeleccionado);
    renderizarFilaIntento(jugadorSeleccionado, comparacion);
    actualizarIntentosRestantes();
    actualizarPistasDificultad(estadoJuego.intentos.length);
    cantidadCoincidencias = 0;
    for (clave in comparacion) {
        if (comparacion.hasOwnProperty(clave) === true && comparacion[clave].estado === 'coincide') {
            cantidadCoincidencias = cantidadCoincidencias + 1;
        }
    }
    if (cantidadCoincidencias > 0 && estadoJuego.terminado === false) {
        reproducirSonidoAcierto();
    }
    referenciasDom.campoBusqueda.value = '';
    jugadorSeleccionado = null;
    limpiarSugerencias();
    if (estadoJuego.terminado === true) {
        finalizarPartida();
    }
}
function manejarTeclaBusqueda(evento) {
    if (evento.key === 'Enter') {
        evento.preventDefault();
        manejarClicAdivinar();
    }
}
function manejarClicNuevaPartida() {
    iniciarNuevaPartida(estadoJuego.nombreJugador, estadoJuego.dificultad);
}
function manejarClicJugarDeNuevo() {
    cerrarModal(referenciasDom.modalResultado);
    iniciarNuevaPartida(estadoJuego.nombreJugador, estadoJuego.dificultad);
}
function manejarClicCerrarModalResultado() {
    cerrarModal(referenciasDom.modalResultado);
}
function manejarClicCerrarModalError() {
    cerrarModal(referenciasDom.modalError);
}
function manejarClicHistorial() {
    var historial, historialOrdenado;
    historial = obtenerHistorial();
    historialOrdenado = ordenarHistorial(historial, referenciasDom.selectorOrdenHistorial.value);
    renderizarHistorial(historialOrdenado);
    abrirModal(referenciasDom.modalHistorial);
}
function manejarCambioOrdenHistorial() {
    manejarClicHistorial();
}
function manejarClicCerrarModalHistorial() {
    cerrarModal(referenciasDom.modalHistorial);
}
function manejarClicCambiarTema() {
    var temaActual, temaSiguiente;
    temaActual = document.documentElement.getAttribute('data-theme');
    if (temaActual === 'light') {
        temaSiguiente = 'dark';
    } else {
        temaSiguiente = 'light';
    }
    aplicarTema(temaSiguiente);
    guardarTema(temaSiguiente);
}
manejadorBusquedaConEspera = esperarInactividad(manejarCambioBusqueda, ESPERA_BUSQUEDA_MS);
referenciasDom.formularioInicio.addEventListener('submit', manejarEnvioFormularioInicio);
referenciasDom.campoBusqueda.addEventListener('input', manejadorBusquedaConEspera);
referenciasDom.campoBusqueda.addEventListener('keydown', manejarTeclaBusqueda);
referenciasDom.botonAdivinar.addEventListener('click', manejarClicAdivinar);
referenciasDom.botonReiniciar.addEventListener('click', manejarClicNuevaPartida);
referenciasDom.botonJugarDeNuevo.addEventListener('click', manejarClicJugarDeNuevo);
referenciasDom.botonCerrarModalResultado.addEventListener('click', manejarClicCerrarModalResultado);
referenciasDom.botonCerrarModalError.addEventListener('click', manejarClicCerrarModalError);
referenciasDom.botonHistorial.addEventListener('click', manejarClicHistorial);
referenciasDom.selectorOrdenHistorial.addEventListener('change', manejarCambioOrdenHistorial);
referenciasDom.botonCerrarModalHistorial.addEventListener('click', manejarClicCerrarModalHistorial);
referenciasDom.botonCambiarTema.addEventListener('click', manejarClicCambiarTema);
referenciasDom.imagenFotoPista.addEventListener('error', manejarErrorFoto);
referenciasDom.fotoModalResultado.addEventListener('error', manejarErrorFoto);
