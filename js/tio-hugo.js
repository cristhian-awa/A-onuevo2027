
/* ==========================================
   UN AÑO NUEVO, UNA FAMILIA
   JAVASCRIPT DE LA CARTA PARA MI TIO HUGO
========================================== */


/* ==========================================
   1. CONTENEDOR DE PARTICULAS
========================================== */

const contenedorParticulas = document.getElementById("particulas");


/* ==========================================
   2. CREAR PARTICULAS DORADAS
========================================== */

function crearParticulas() {

    if (!contenedorParticulas) return;

    const cantidadParticulas = 45;

    for (let i = 0; i < cantidadParticulas; i++) {

        const particula = document.createElement("span");

        particula.classList.add("particula");

        // Posicion horizontal aleatoria
        particula.style.left = Math.random() * 100 + "%";

        // Duracion del movimiento
        particula.style.animationDuration =
            (Math.random() * 9 + 7) + "s";

        // Retraso aleatorio
        particula.style.animationDelay =
            (Math.random() * 10) + "s";

        // Tamaño de cada particula
        const tamanio = Math.random() * 3 + 2;

        particula.style.width = tamanio + "px";
        particula.style.height = tamanio + "px";

        contenedorParticulas.appendChild(particula);

    }

}


/* ==========================================
   3. INICIAR EFECTOS
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    crearParticulas();

});
