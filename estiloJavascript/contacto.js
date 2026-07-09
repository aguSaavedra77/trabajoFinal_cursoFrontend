
const formulario = document.getElementById("contactForm");
const mensaje = document.getElementById("confirmacion");

formulario.addEventListener("submit", function (e) {

    e.preventDefault();

    mensaje.innerHTML = "✔ Mensaje enviado correctamente.";

    mensaje.style.color = "#7CFC98";

    formulario.reset();

});

