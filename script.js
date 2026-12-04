
function mostrarCuriosidad() {

    const curiosidades = [

        "🐶 Los perros tienen un sentido del olfato muy desarrollado.",

        "🐱 Los gatos utilizan sus bigotes para percibir su entorno.",

        "🐶 Los perros pueden aprender diferentes órdenes mediante el entrenamiento positivo.",

        "🐱 Los gatos pasan muchas horas descansando durante el día.",

        "❤️ Tanto los perros como los gatos necesitan atención, cariño y cuidados.",

        "🐾 Cada mascota tiene su propia personalidad y forma de comunicarse."

    ];

    // Elegimos una curiosidad al azar

    const numero = Math.floor(Math.random() * curiosidades.length);

    // Buscamos el apartado donde aparecerá

    const mensaje = document.getElementById("curiosidad");

    // Mostramos la curiosidad

    mensaje.innerText = curiosidades[numero];

}

