document.addEventListener("DOMContentLoaded", function () {
    const botones = document.querySelectorAll(".btn-primary");

    botones.forEach(function (boton) {
        boton.addEventListener("click", function () {
            window.location.href = "mailto:climattino@climattino.cl?subject=Cotización CLIMATTINO";
        });
    });
});
