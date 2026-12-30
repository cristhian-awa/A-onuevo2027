
/* ==========================================
   UN AÑO NUEVO, UNA FAMILIA
   JAVASCRIPT DE LA PAGINA FAMILIAR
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

    const cantidadParticulas = 35;

    for (let i = 0; i < cantidadParticulas; i++) {

        const particula = document.createElement("span");

        particula.classList.add("particula");

        // Posicion horizontal aleatoria
        particula.style.left = Math.random() * 100 + "%";

        // Duracion de la animacion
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
   3. INICIAR LA PAGINA
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    crearParticulas();

});


/* ==========================================
   4. EFECTO DE ENTRADA
========================================== */

window.addEventListener("pageshow", function () {

    document.body.classList.add("pagina-lista");

});
