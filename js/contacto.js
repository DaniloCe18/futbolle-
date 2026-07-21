'use strict';
var MAIL_DESTINO_CONTACTO = 'Tomas.ariaskarle@uai.edu.ar';
var LARGO_MINIMO_MENSAJE_CONTACTO = 5;
var referenciasDomContacto = {
    formularioContacto: document.getElementById('formularioContacto'),
    campoNombreContacto: document.getElementById('campoNombreContacto'),
    errorNombreContacto: document.getElementById('errorNombreContacto'),
    campoMailContacto: document.getElementById('campoMailContacto'),
    errorMailContacto: document.getElementById('errorMailContacto'),
    campoMensajeContacto: document.getElementById('campoMensajeContacto'),
    errorMensajeContacto: document.getElementById('errorMensajeContacto'),
    modalError: document.getElementById('modalError'),
    mensajeModalError: document.getElementById('mensajeModalError'),
    botonCerrarModalError: document.getElementById('botonCerrarModalError'),
    botonCambiarTema: document.getElementById('botonCambiarTema')
};
function mostrarModalErrorContacto(mensaje) {
    referenciasDomContacto.mensajeModalError.textContent = mensaje;
    referenciasDomContacto.modalError.classList.remove('esta-oculto');
}
function validarNombreContacto() {
    var valor;
    valor = referenciasDomContacto.campoNombreContacto.value;
    if (esNombreAlfanumerico(valor) === false) {
        referenciasDomContacto.errorNombreContacto.textContent = 'Ingresá un nombre alfanumérico válido.';
        return false;
    }
    referenciasDomContacto.errorNombreContacto.textContent = '';
    return true;
}
function validarMailContacto() {
    var valor;
    valor = referenciasDomContacto.campoMailContacto.value;
    if (esMailValido(valor) === false) {
        referenciasDomContacto.errorMailContacto.textContent = 'Ingresá un mail válido.';
        return false;
    }
    referenciasDomContacto.errorMailContacto.textContent = '';
    return true;
}
function validarMensajeContacto() {
    var valor;
    valor = referenciasDomContacto.campoMensajeContacto.value;
    if (valor.trim().length <= LARGO_MINIMO_MENSAJE_CONTACTO) {
        referenciasDomContacto.errorMensajeContacto.textContent = 'El mensaje debe tener más de ' + LARGO_MINIMO_MENSAJE_CONTACTO + ' caracteres.';
        return false;
    }
    referenciasDomContacto.errorMensajeContacto.textContent = '';
    return true;
}
function manejarEnvioFormularioContacto(evento) {
    var nombreValido, mailValido, mensajeValido, nombre, mail, mensaje, asunto, cuerpo, urlMailto;
    evento.preventDefault();
    nombreValido = validarNombreContacto();
    mailValido = validarMailContacto();
    mensajeValido = validarMensajeContacto();
    if (nombreValido === false || mailValido === false || mensajeValido === false) {
        mostrarModalErrorContacto('Revisá los campos marcados en rojo antes de enviar.');
        return;
    }
    nombre = referenciasDomContacto.campoNombreContacto.value.trim();
    mail = referenciasDomContacto.campoMailContacto.value.trim();
    mensaje = referenciasDomContacto.campoMensajeContacto.value.trim();
    asunto = 'Contacto Futbolle - ' + nombre;
    cuerpo = mensaje + '\n\nMail de contacto: ' + mail;
    urlMailto = 'mailto:' + MAIL_DESTINO_CONTACTO + '?subject=' + encodeURIComponent(asunto) + '&body=' + encodeURIComponent(cuerpo);
    window.location.href = urlMailto;
}
function manejarClicCerrarModalErrorContacto() {
    referenciasDomContacto.modalError.classList.add('esta-oculto');
}
function manejarClicCambiarTemaContacto() {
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
aplicarTema(obtenerTemaGuardado());
referenciasDomContacto.formularioContacto.addEventListener('submit', manejarEnvioFormularioContacto);
referenciasDomContacto.botonCerrarModalError.addEventListener('click', manejarClicCerrarModalErrorContacto);
referenciasDomContacto.botonCambiarTema.addEventListener('click', manejarClicCambiarTemaContacto);
