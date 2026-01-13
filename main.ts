document.addEventListener("DOMContentLoaded", () => {
    const botones = document.querySelectorAll<HTMLButtonElement>(".btn-primary");

    botones.forEach(boton => {
        boton.addEventListener("click", () => {
            window.location.href = "mailto:climattino@climattino.cl?subject=Cotización CLIMATTINO";
        });
    });
});
