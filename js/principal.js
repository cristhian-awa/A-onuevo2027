
/* ==========================================
   UN AÑO NUEVO, UNA FAMILIA
   JAVASCRIPT PRINCIPAL
========================================== */


/* ==========================================
   1. PARTICULAS DORADAS
========================================== */

const contenedorParticulas = document.getElementById("particulas");

function crearParticulas() {

    if (!contenedorParticulas) return;

    const cantidadParticulas = 35;

    for (let i = 0; i < cantidadParticulas; i++) {

        const particula = document.createElement("span");

        particula.classList.add("particula");

        // Posicion horizontal aleatoria
        particula.style.left = Math.random() * 100 + "%";

        // Duracion diferente para cada particula
        particula.style.animationDuration =
            (Math.random() * 8 + 6) + "s";

        // Retraso aleatorio
        particula.style.animationDelay =
            (Math.random() * 8) + "s";

        // Tamaño variable
        const tamanio = Math.random() * 3 + 2;

        particula.style.width = tamanio + "px";
        particula.style.height = tamanio + "px";

        contenedorParticulas.appendChild(particula);
    }
}


/* ==========================================
   2. BOTON PARA DESCUBRIR LA SORPRESA
========================================== */

const botonComenzar = document.getElementById("btnComenzar");

if (botonComenzar) {

    botonComenzar.addEventListener("click", function () {

        // Efecto visual al presionar
        botonComenzar.classList.add("presionado");

        // Ir a la sección familiar
        window.location.href = "familia.html";

    });

}


/* ==========================================
   3. INICIAR EFECTOS
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    crearParticulas();

});
