
const botaoTema = document.getElementById("alternar-tema");
const iconeTema = document.getElementById("icone-tema");
const pagina = document.documentElement;

// Recupera o tema salvo ou inicia no modo claro
const temaSalvo = localStorage.getItem("tema") || "claro";

pagina.setAttribute("data-tema", temaSalvo);

atualizarBotao();

botaoTema.addEventListener("click", () => {

    const temaAtual = pagina.getAttribute("data-tema");

    const novoTema = temaAtual === "claro" ? "escuro" : "claro";

    pagina.setAttribute("data-tema", novoTema);

    localStorage.setItem("tema", novoTema);

    atualizarBotao();
});

function atualizarBotao() {

    const temaAtual = pagina.getAttribute("data-tema");

    if (temaAtual === "claro") {
        iconeTema.textContent = "☾";
        botaoTema.setAttribute("aria-label", "Ativar modo escuro");
    } else {
        iconeTema.textContent = "☀";
        botaoTema.setAttribute("aria-label", "Ativar modo claro");
    }
}
