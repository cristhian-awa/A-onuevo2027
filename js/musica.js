
/* ==========================================
   UN AÑO NUEVO, UNA FAMILIA
   REPRODUCTOR DE MUSICA
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // Crear el reproductor de audio
    const musica = new Audio("assets/audio/musica-anio-nuevo.mp3");

    musica.loop = true;
    musica.volume = 0.35;

    // Crear el boton
    const botonMusica = document.createElement("button");

    botonMusica.id = "boton-musica";
    botonMusica.textContent = "▶ Reproducir música";
    botonMusica.setAttribute("aria-label", "Reproducir música");

    document.body.appendChild(botonMusica);

    // Estilos del reproductor
    const estilos = document.createElement("style");

    estilos.textContent = `
        #boton-musica {
            position: fixed;
            right: 22px;
            bottom: 22px;
            z-index: 1000;
            padding: 13px 21px;
            border: 1px solid rgba(245, 213, 141, 0.7);
            border-radius: 30px;
            background: linear-gradient(135deg, #f5d58d, #d8a84e);
            color: #07182b;
            font-family: Georgia, serif;
            font-size: 14px;
            font-weight: bold;
            cursor: pointer;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        #boton-musica:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 25px rgba(233, 189, 101, 0.35);
        }

        #boton-musica:focus-visible {
            outline: 3px solid #ffffff;
            outline-offset: 4px;
        }

        @media (max-width: 600px) {
            #boton-musica {
                right: 12px;
                bottom: 12px;
                padding: 12px 16px;
                font-size: 12px;
            }
        }
    `;

    document.head.appendChild(estilos);

    // Reproducir y pausar
    botonMusica.addEventListener("click", async function () {

        if (musica.paused) {

            try {
                await musica.play();

                botonMusica.textContent = "⏸ Pausar música";
                botonMusica.setAttribute("aria-label", "Pausar música");

            } catch (error) {

                botonMusica.textContent = "▶ Intentar reproducir";
                console.error("No se pudo reproducir la música:", error);

            }

        } else {

            musica.pause();

            botonMusica.textContent = "▶ Reproducir música";
            botonMusica.setAttribute("aria-label", "Reproducir música");

        }

    });

});
