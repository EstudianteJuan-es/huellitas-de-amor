
function mostrarCuriosidad() {

    const curiosidades = [

        "🐶 Los perros tienen un sentido del olfato muy desarrollado.",

        "🐱 Los gatos utilizan sus bigotes para percibir su entorno.",

        "🐶 Los perros pueden aprender diferentes órdenes mediante el entrenamiento positivo.",

        "🐱 Los gatos pasan muchas horas descansando durante el día.",

        "❤️ Tanto los perros como los gatos necesitan atención, cariño y cuidados.",

        "🐾 Cada mascota tiene su propia personalidad y forma de comunicarse."

    ];

    const numero = Math.floor(Math.random() * curiosidades.length);

    const mensaje = document.getElementById("curiosidad");

    mensaje.innerText = curiosidades[numero];

}
