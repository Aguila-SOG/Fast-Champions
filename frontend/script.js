console.log("All Poket iniciado correctamente");

const botones = document.querySelectorAll(".feature-card button");

botones.forEach(boton => {

    boton.addEventListener("click", () => {
        alert("Esta sección estará disponible próximamente.");
    });

});
