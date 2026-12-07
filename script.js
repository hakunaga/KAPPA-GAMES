function saludar() {
    alert("¡Hola! Tu JavaScript funciona");
}

function cambiarTema() {
    document.body.classList.toggle("claro");
    const claro = document.body.classList.contains("claro");
    document.getElementById("tema").textContent =
        claro ? "🌙 Modo oscuro" : "☀️ Modo claro";
    try {
        localStorage.setItem("tema", claro ? "claro" : "oscuro");
    } catch (e) {}
}

// Al abrir la página, recuerda el modo que elegiste la última vez
try {
    if (localStorage.getItem("tema") === "claro") {
        cambiarTema();
    }
} catch (e) {}