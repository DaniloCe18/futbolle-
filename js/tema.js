'use strict';
function aplicarTema(tema) {
    var botonCambio;
    document.documentElement.setAttribute('data-theme', tema);
    botonCambio = document.getElementById('botonCambiarTema');
    if (botonCambio !== null) {
        if (tema === 'light') {
            botonCambio.textContent = '◑';
        } else {
            botonCambio.textContent = '◐';
        }
    }
}
