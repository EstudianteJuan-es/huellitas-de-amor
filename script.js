
function cambiarMensaje() {

    const consejos = [
        "🐾 Recuerda proporcionar siempre agua limpia y fresca a tu mascota.",

        "🐶 Los perros necesitan paseos y ejercicio diariamente.",

        "🐱 Los gatos necesitan un arenero limpio y un espacio tranquilo.",

        "❤️ Dedica tiempo a jugar y compartir momentos con tu mascota.",

        "🩺 No olvides realizar revisiones veterinarias periódicas.",

        "🥣 Cada mascota necesita una alimentación adecuada a sus necesidades."
    ];

    const numero = Math.floor(Math.random() * consejos.length);

    const mensaje = document.getElementById("mensaje-interactivo");

    mensaje.innerText = consejos[numero];

    mensaje.style.color = "#d887a5";

    mensaje.style.fontWeight = "bold";
}
