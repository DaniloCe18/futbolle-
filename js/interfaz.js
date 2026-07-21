'use strict';
var referenciasDom = {
    panelInicio: document.getElementById('panelInicio'),
    panelJuego: document.getElementById('panelJuego'),
    campoNombreJugador: document.getElementById('campoNombreJugador'),
    errorNombreJugador: document.getElementById('errorNombreJugador'),
    selectorDificultad: document.getElementById('selectorDificultad'),
    formularioInicio: document.getElementById('formularioInicio'),
    valorMarcadorInicio: document.getElementById('valorMarcadorInicio'),
    valorIntentosRestantes: document.getElementById('valorIntentosRestantes'),
    valorTiempo: document.getElementById('valorTiempo'),
    valorDificultad: document.getElementById('valorDificultad'),
    valorMarcador: document.getElementById('valorMarcador'),
    botonReiniciar: document.getElementById('botonReiniciar'),
    contenedorFotoPista: document.getElementById('contenedorFotoPista'),
    imagenFotoPista: document.getElementById('imagenFotoPista'),
    contenedorPistasReveladas: document.getElementById('contenedorPistasReveladas'),
    listaPistasReveladas: document.getElementById('listaPistasReveladas'),
    campoBusqueda: document.getElementById('campoBusqueda'),
    listaSugerencias: document.getElementById('listaSugerencias'),
    botonAdivinar: document.getElementById('botonAdivinar'),
    tableroIntentos: document.getElementById('tableroIntentos'),
    modalResultado: document.getElementById('modalResultado'),
    fotoModalResultado: document.getElementById('fotoModalResultado'),
    tituloModalResultado: document.getElementById('tituloModalResultado'),
    mensajeModalResultado: document.getElementById('mensajeModalResultado'),
    puntajeModalResultado: document.getElementById('puntajeModalResultado'),
    botonCerrarModalResultado: document.getElementById('botonCerrarModalResultado'),
    botonJugarDeNuevo: document.getElementById('botonJugarDeNuevo'),
    modalError: document.getElementById('modalError'),
    mensajeModalError: document.getElementById('mensajeModalError'),
    botonCerrarModalError: document.getElementById('botonCerrarModalError'),
    modalHistorial: document.getElementById('modalHistorial'),
    listaHistorial: document.getElementById('listaHistorial'),
    selectorOrdenHistorial: document.getElementById('selectorOrdenHistorial'),
    botonCerrarModalHistorial: document.getElementById('botonCerrarModalHistorial'),
    botonHistorial: document.getElementById('botonHistorial'),
    botonCambiarTema: document.getElementById('botonCambiarTema')
};
var sugerenciasActuales = [];
var jugadorSeleccionado = null;
function mostrarElemento(elemento) {
    elemento.classList.remove('esta-oculto');
}
function ocultarElemento(elemento) {
    elemento.classList.add('esta-oculto');
}
function abrirModal(elementoModal) {
    mostrarElemento(elementoModal);
}
function cerrarModal(elementoModal) {
    ocultarElemento(elementoModal);
}
function mostrarModalError(mensaje) {
    referenciasDom.mensajeModalError.textContent = mensaje;
    abrirModal(referenciasDom.modalError);
}
function actualizarVistaTiempo(segundosTranscurridos) {
    referenciasDom.valorTiempo.textContent = formatearTiempo(segundosTranscurridos);
}
function actualizarIntentosRestantes() {
    referenciasDom.valorIntentosRestantes.textContent = String(estadoJuego.intentosRestantes);
}
function actualizarVistaDificultad(dificultad) {
    referenciasDom.valorDificultad.textContent = ETIQUETAS_DIFICULTAD[dificultad];
}
function actualizarVistaMarcador() {
    var marcador, texto;
    marcador = obtenerMarcador();
    texto = marcador.victorias + 'V - ' + marcador.derrotas + 'D';
    referenciasDom.valorMarcador.textContent = texto;
    referenciasDom.valorMarcadorInicio.textContent = 'Marcador global: ' + marcador.victorias + ' victorias - ' + marcador.derrotas + ' derrotas';
}
function limpiarSugerencias() {
    referenciasDom.listaSugerencias.innerHTML = '';
    ocultarElemento(referenciasDom.listaSugerencias);
    sugerenciasActuales = [];
}
function manejarClicSugerencia(evento) {
    var indice, jugador;
    indice = parseInt(evento.currentTarget.getAttribute('data-index'), 10);
    jugador = sugerenciasActuales[indice];
    jugadorSeleccionado = jugador;
    referenciasDom.campoBusqueda.value = jugador.name;
    limpiarSugerencias();
}
function manejarErrorBanderaSugerencia(evento) {
    evento.target.classList.add('esta-rota');
}
function crearItemSugerencia(jugador, indice) {
    var item, imagenBandera, textoNombre;
    item = document.createElement('li');
    item.className = 'item-sugerencia';
    item.setAttribute('data-index', String(indice));
    imagenBandera = document.createElement('img');
    imagenBandera.className = 'bandera-sugerencia';
    imagenBandera.src = jugador.flag;
    imagenBandera.alt = jugador.nationality;
    imagenBandera.referrerPolicy = 'no-referrer';
    imagenBandera.addEventListener('error', manejarErrorBanderaSugerencia);
    textoNombre = document.createElement('span');
    textoNombre.textContent = jugador.name + ' - ' + jugador.club;
    item.appendChild(imagenBandera);
    item.appendChild(textoNombre);
    item.addEventListener('click', manejarClicSugerencia);
    return item;
}
function renderizarSugerencias(jugadores) {
    var i, item;
    limpiarSugerencias();
    sugerenciasActuales = jugadores;
    if (jugadores.length === 0) {
        return;
    }
    for (i = 0; i < jugadores.length; i++) {
        item = crearItemSugerencia(jugadores[i], i);
        referenciasDom.listaSugerencias.appendChild(item);
    }
    mostrarElemento(referenciasDom.listaSugerencias);
}
function crearFlecha(direccion) {
    var span;
    span = document.createElement('span');
    span.className = 'flecha-celda-intento';
    if (direccion === 'arriba') {
        span.textContent = '▲';
    } else {
        span.textContent = '▼';
    }
    return span;
}
function crearCeldaIntento(valor, resultadoComparacion, esCeldaNombre) {
    var celda, textoValor;
    celda = document.createElement('div');
    celda.className = 'celda-intento';
    if (esCeldaNombre === true) {
        celda.classList.add('celda-intento-nombre');
    } else if (resultadoComparacion.estado === 'coincide') {
        celda.classList.add('es-coincidencia');
    } else {
        celda.classList.add('no-coincide');
    }
    textoValor = document.createElement('span');
    textoValor.textContent = valor;
    celda.appendChild(textoValor);
    if (esCeldaNombre !== true && resultadoComparacion.estado === 'no-coincide' && resultadoComparacion.direccion !== null) {
        celda.appendChild(crearFlecha(resultadoComparacion.direccion));
    }
    return celda;
}
function renderizarFilaIntento(jugadorIntento, comparacion) {
    var fila;
    fila = document.createElement('div');
    fila.className = 'fila-intento';
    fila.appendChild(crearCeldaIntento(jugadorIntento.name, null, true));
    fila.appendChild(crearCeldaIntento(jugadorIntento.nationality, comparacion.nationality, false));
    fila.appendChild(crearCeldaIntento(jugadorIntento.club, comparacion.club, false));
    fila.appendChild(crearCeldaIntento(jugadorIntento.position, comparacion.position, false));
    fila.appendChild(crearCeldaIntento(String(jugadorIntento.age), comparacion.age, false));
    fila.appendChild(crearCeldaIntento(String(jugadorIntento.overall), comparacion.overall, false));
    fila.appendChild(crearCeldaIntento(jugadorIntento.heightCm + ' cm', comparacion.heightCm, false));
    referenciasDom.tableroIntentos.appendChild(fila);
}
function limpiarTablero() {
    referenciasDom.tableroIntentos.innerHTML = '';
}
function crearItemPistaVacia() {
    var item;
    item = document.createElement('li');
    item.className = 'item-pista-revelada';
    item.textContent = 'Todavía sin pistas. Seguí intentando.';
    return item;
}
function actualizarPistaRevelada(jugadorSecreto, intentosUsados) {
    var i, entrada, item, huboRevelado;
    referenciasDom.listaPistasReveladas.innerHTML = '';
    huboRevelado = false;
    for (i = 0; i < CRONOGRAMA_REVELADO_PISTAS.length; i++) {
        entrada = CRONOGRAMA_REVELADO_PISTAS[i];
        if (intentosUsados >= entrada.intentos) {
            item = document.createElement('li');
            item.className = 'item-pista-revelada';
            item.textContent = entrada.etiqueta + ': ' + jugadorSecreto[entrada.clave];
            referenciasDom.listaPistasReveladas.appendChild(item);
            huboRevelado = true;
        }
    }
    if (huboRevelado === false) {
        referenciasDom.listaPistasReveladas.appendChild(crearItemPistaVacia());
    }
    mostrarElemento(referenciasDom.contenedorPistasReveladas);
}
function manejarErrorFoto(evento) {
    evento.target.setAttribute('data-blur-level', '8');
    evento.target.src = 'img/photo-placeholder.svg';
}
function configurarPistasDificultad(dificultad, jugadorSecreto) {
    ocultarElemento(referenciasDom.contenedorFotoPista);
    ocultarElemento(referenciasDom.contenedorPistasReveladas);
    referenciasDom.listaPistasReveladas.innerHTML = '';
    if (dificultad === 'facil') {
        referenciasDom.imagenFotoPista.src = jugadorSecreto.photo;
        referenciasDom.imagenFotoPista.setAttribute('data-blur-level', '0');
        mostrarElemento(referenciasDom.contenedorFotoPista);
    } else if (dificultad === 'medio') {
        actualizarPistaRevelada(jugadorSecreto, 0);
    }
}
function actualizarPistasDificultad(intentosUsados) {
    var nivelDesenfoque;
    if (estadoJuego.dificultad === 'facil') {
        nivelDesenfoque = intentosUsados;
        if (nivelDesenfoque > 8) {
            nivelDesenfoque = 8;
        }
        referenciasDom.imagenFotoPista.setAttribute('data-blur-level', String(nivelDesenfoque));
    } else if (estadoJuego.dificultad === 'medio') {
        actualizarPistaRevelada(estadoJuego.jugadorSecreto, intentosUsados);
    }
}
function mostrarModalResultado(gano, jugadorSecreto, intentosUsados, puntaje) {
    referenciasDom.fotoModalResultado.src = jugadorSecreto.photo;
    if (gano === true) {
        referenciasDom.tituloModalResultado.textContent = '¡Ganaste!';
        referenciasDom.mensajeModalResultado.textContent = 'Adivinaste a ' + jugadorSecreto.name + ' en ' + intentosUsados + ' intento(s).';
        referenciasDom.puntajeModalResultado.textContent = 'Puntaje: ' + puntaje;
    } else {
        referenciasDom.tituloModalResultado.textContent = 'Perdiste';
        referenciasDom.mensajeModalResultado.textContent = 'El jugador secreto era ' + jugadorSecreto.name + ' (' + jugadorSecreto.club + ').';
        referenciasDom.puntajeModalResultado.textContent = 'Puntaje: 0';
    }
    abrirModal(referenciasDom.modalResultado);
}
function crearElementoHistorial(partida) {
    var contenedor, textoNombre, textoResultado, textoDetalle;
    contenedor = document.createElement('li');
    contenedor.className = 'entrada-historial';
    textoNombre = document.createElement('span');
    textoNombre.textContent = partida.nombreJugador;
    textoResultado = document.createElement('span');
    textoResultado.className = 'resultado-entrada-historial';
    if (partida.resultado === 'gano') {
        textoResultado.classList.add('es-victoria');
        textoResultado.textContent = 'Ganó';
    } else {
        textoResultado.classList.add('es-derrota');
        textoResultado.textContent = 'Perdió';
    }
    textoDetalle = document.createElement('span');
    textoDetalle.textContent = partida.intentos + ' intentos - ' + formatearTiempo(partida.duracionSegundos) + ' - ' + new Date(partida.fecha).toLocaleString();
    contenedor.appendChild(textoNombre);
    contenedor.appendChild(textoResultado);
    contenedor.appendChild(textoDetalle);
    return contenedor;
}
function renderizarHistorial(historial) {
    var i, elemento;
    referenciasDom.listaHistorial.innerHTML = '';
    if (historial.length === 0) {
        elemento = document.createElement('li');
        elemento.className = 'mensaje-historial-vacio';
        elemento.textContent = 'Todavía no jugaste ninguna partida.';
        referenciasDom.listaHistorial.appendChild(elemento);
        return;
    }
    for (i = 0; i < historial.length; i++) {
        elemento = crearElementoHistorial(historial[i]);
        referenciasDom.listaHistorial.appendChild(elemento);
    }
}
