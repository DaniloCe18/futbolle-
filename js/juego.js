'use strict';
var estadoJuego = {
    jugadorSecreto: null,
    intentos: [],
    nombresIntentados: [],
    intentosRestantes: INTENTOS_MAXIMOS,
    terminado: false,
    gano: false,
    nombreJugador: '',
    dificultad: 'medio',
    segundosTranscurridos: 0,
    idIntervaloTemporizador: null
};
function reiniciarEstadoJuego(nombreJugador, dificultad) {
    estadoJuego.jugadorSecreto = null;
    estadoJuego.intentos = [];
    estadoJuego.nombresIntentados = [];
    estadoJuego.intentosRestantes = INTENTOS_MAXIMOS;
    estadoJuego.terminado = false;
    estadoJuego.gano = false;
    estadoJuego.nombreJugador = nombreJugador;
    estadoJuego.dificultad = dificultad;
    estadoJuego.segundosTranscurridos = 0;
    estadoJuego.idIntervaloTemporizador = null;
}
function limitarPuntajeAlMinimo(puntaje) {
    if (puntaje < PUNTAJE_MINIMO_VICTORIA) {
        return PUNTAJE_MINIMO_VICTORIA;
    }
    return puntaje;
}
function calcularBonoPorTiempo(segundosTranscurridos) {
    if (segundosTranscurridos < SEGUNDOS_BONO_RAPIDO) {
        return PUNTOS_BONO_RAPIDO;
    }
    if (segundosTranscurridos < SEGUNDOS_BONO_MEDIO) {
        return PUNTOS_BONO_MEDIO;
    }
    return 0;
}
function calcularPuntaje(dificultad, intentosUsados, segundosTranscurridos) {
    var puntajeBase, penalizacion, bonoPorTiempo, puntajeCrudo;
    puntajeBase = PUNTAJE_BASE_POR_DIFICULTAD[dificultad];
    penalizacion = (intentosUsados - 1) * 10;
    bonoPorTiempo = calcularBonoPorTiempo(segundosTranscurridos);
    puntajeCrudo = puntajeBase - penalizacion + bonoPorTiempo;
    return limitarPuntajeAlMinimo(puntajeCrudo);
}
function compararAtributoExacto(valorSecreto, valorIntento) {
    if (valorSecreto === valorIntento) {
        return { estado: 'coincide', direccion: null };
    }
    return { estado: 'no-coincide', direccion: null };
}
function compararAtributoNumerico(valorSecreto, valorIntento) {
    if (valorSecreto === valorIntento) {
        return { estado: 'coincide', direccion: null };
    }
    if (valorSecreto > valorIntento) {
        return { estado: 'no-coincide', direccion: 'arriba' };
    }
    return { estado: 'no-coincide', direccion: 'abajo' };
}
function construirComparacionAtributos(jugadorSecreto, jugadorIntento) {
    return {
        nationality: compararAtributoExacto(jugadorSecreto.nationality, jugadorIntento.nationality),
        club: compararAtributoExacto(jugadorSecreto.club, jugadorIntento.club),
        position: compararAtributoExacto(jugadorSecreto.position, jugadorIntento.position),
        age: compararAtributoNumerico(jugadorSecreto.age, jugadorIntento.age),
        overall: compararAtributoNumerico(jugadorSecreto.overall, jugadorIntento.overall),
        heightCm: compararAtributoNumerico(jugadorSecreto.heightCm, jugadorIntento.heightCm)
    };
}
function yaSeIntentoEsteNombre(nombre) {
    var nombreNormalizado, i;
    nombreNormalizado = normalizarTexto(nombre);
    for (i = 0; i < estadoJuego.nombresIntentados.length; i++) {
        if (estadoJuego.nombresIntentados[i] === nombreNormalizado) {
            return true;
        }
    }
    return false;
}
function registrarIntento(jugadorIntento) {
    var comparacion, esIntentoGanador;
    comparacion = construirComparacionAtributos(estadoJuego.jugadorSecreto, jugadorIntento);
    esIntentoGanador = jugadorIntento.id === estadoJuego.jugadorSecreto.id;
    estadoJuego.nombresIntentados.push(normalizarTexto(jugadorIntento.name));
    estadoJuego.intentos.push({ jugador: jugadorIntento, comparacion: comparacion });
    estadoJuego.intentosRestantes = estadoJuego.intentosRestantes - 1;
    if (esIntentoGanador === true) {
        estadoJuego.terminado = true;
        estadoJuego.gano = true;
    } else if (estadoJuego.intentosRestantes <= 0) {
        estadoJuego.terminado = true;
        estadoJuego.gano = false;
    }
    return comparacion;
}
function detenerCronometro() {
    if (estadoJuego.idIntervaloTemporizador !== null) {
        clearInterval(estadoJuego.idIntervaloTemporizador);
        estadoJuego.idIntervaloTemporizador = null;
    }
}
function avanzarCronometro() {
    estadoJuego.segundosTranscurridos = estadoJuego.segundosTranscurridos + 1;
    actualizarVistaTiempo(estadoJuego.segundosTranscurridos);
}
function iniciarCronometro() {
    if (estadoJuego.idIntervaloTemporizador === null) {
        estadoJuego.idIntervaloTemporizador = setInterval(avanzarCronometro, 1000);
    }
}
