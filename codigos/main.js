// =================================
// MODO NOTURNO
// =================================

const botaoTema = document.getElementById("alternar-tema");
const iconeTema = document.getElementById("icone-tema");
const pagina = document.documentElement;

const temaSalvo = localStorage.getItem("tema") || "claro";

pagina.setAttribute("data-tema", temaSalvo);

function atualizarBotao() {
    if (!botaoTema || !iconeTema) return;

    const temaAtual = pagina.getAttribute("data-tema");

    if (temaAtual === "claro") {
        iconeTema.textContent = "☾";
        botaoTema.setAttribute("aria-label", "Ativar modo escuro");
    } else {
        iconeTema.textContent = "☀";
        botaoTema.setAttribute("aria-label", "Ativar modo claro");
    }
}

atualizarBotao();

if (botaoTema && iconeTema) {
    botaoTema.addEventListener("click", () => {
        const temaAtual = pagina.getAttribute("data-tema");

        const novoTema = temaAtual === "claro" ? "escuro" : "claro";

        pagina.setAttribute("data-tema", novoTema);
        localStorage.setItem("tema", novoTema);

        atualizarBotao();
    });
}


// =================================
// PROJETOS
// =================================

// Adicione seus projetos dentro desta lista.
// Por enquanto, ela está vazia.

const projetos = [
    {
        titulo: "Nome do projeto",
        descricao: "Descrição breve do projeto.",
        objetivo: "Qual era o objetivo do projeto.",
        imagem: "../imagens/nome-da-imagem.png",

        categoria: "html",
        nomeCategoria: "Projetos HTML",

        tecnologias: ["HTML", "CSS", "JavaScript"],

        funcionalidades: [
            "Primeira funcionalidade",
            "Segunda funcionalidade"
        ],

        github: "LINK_DO_GITHUB",
        aplicacao: "LINK_DA_APLICACAO"
    }
];

// =================================
// ELEMENTOS DA PÁGINA
// =================================

const grade = document.getElementById("grade-projetos");
const mensagemVazia = document.getElementById("mensagem-vazia");
const filtros = document.querySelectorAll(".filtro");

const areaDetalhes = document.getElementById("detalhes-projeto");
const botaoVoltar = document.getElementById("fechar-detalhes");


// =================================
// CRIAR CARTÕES
// =================================

function mostrarProjetos(categoria = "todos") {

    if (!grade) return;

    grade.innerHTML = "";

    const projetosFiltrados = categoria === "todos"
        ? projetos
        : projetos.filter(projeto => projeto.categoria === categoria);

    if (projetosFiltrados.length === 0) {
        mensagemVazia.hidden = false;

        mensagemVazia.textContent = projetos.length === 0
            ? "Seus projetos aparecerão aqui quando forem adicionados."
            : "Nenhum projeto encontrado nesta categoria.";

        return;
    }

    mensagemVazia.hidden = true;

    projetosFiltrados.forEach(projeto => {

        const cartao = document.createElement("article");

        cartao.classList.add("cartao-projeto");

        cartao.innerHTML = `
            <img src="${projeto.imagem}" alt="${projeto.titulo}">

            <div class="cartao-informacoes">
                <h2>${projeto.titulo}</h2>

                <p>${projeto.descricao}</p>

                <span class="categoria-cartao">
                    ${projeto.nomeCategoria}
                </span>
            </div>
        `;

        cartao.addEventListener("click", () => {
            abrirDetalhes(projeto);
        });

        grade.appendChild(cartao);
    });
}


// =================================
// FILTRAR PROJETOS
// =================================

filtros.forEach(filtro => {

    filtro.addEventListener("click", () => {

        filtros.forEach(botao => {
            botao.classList.remove("ativo");
        });

        filtro.classList.add("ativo");

        const categoria = filtro.dataset.categoria;

        mostrarProjetos(categoria);

    });

});


// =================================
// ABRIR DETALHES
// =================================

function abrirDetalhes(projeto) {

    document.getElementById("detalhe-imagem").src = projeto.imagem;
    document.getElementById("detalhe-imagem").alt = projeto.titulo;

    document.getElementById("detalhe-titulo").textContent = projeto.titulo;
    document.getElementById("detalhe-descricao").textContent = projeto.descricao;
    document.getElementById("detalhe-objetivo").textContent = projeto.objetivo;

    // Tecnologias

    const tecnologias = document.getElementById("detalhe-tecnologias");

    tecnologias.innerHTML = "";

    projeto.tecnologias.forEach(tecnologia => {

        const etiqueta = document.createElement("span");

        etiqueta.classList.add("tecnologia");
        etiqueta.textContent = tecnologia;

        tecnologias.appendChild(etiqueta);

    });

    // Funcionalidades

    const funcionalidades = document.getElementById("detalhe-funcionalidades");

    funcionalidades.innerHTML = "";

    projeto.funcionalidades.forEach(funcionalidade => {

        const item = document.createElement("li");

        item.textContent = funcionalidade;

        funcionalidades.appendChild(item);

    });

    // Links

    const linkGithub = document.getElementById("link-github");
    const linkAplicacao = document.getElementById("link-aplicacao");

    linkGithub.href = projeto.github;
    linkAplicacao.href = projeto.aplicacao || "#";

    linkGithub.hidden = !projeto.github;
    linkAplicacao.hidden = !projeto.aplicacao;

    // Trocar a grade pelos detalhes

    grade.hidden = true;
    mensagemVazia.hidden = true;

    document.querySelector(".filtros-projetos").hidden = true;

    areaDetalhes.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// =================================
// VOLTAR PARA A GRADE
// =================================

if (botaoVoltar) {

    botaoVoltar.addEventListener("click", () => {

        areaDetalhes.hidden = true;

        grade.hidden = false;

        document.querySelector(".filtros-projetos").hidden = false;

        const filtroAtivo = document.querySelector(".filtro.ativo");

        mostrarProjetos(filtroAtivo.dataset.categoria);

    });

}


// =================================
// INICIAR PÁGINA
// =================================

mostrarProjetos();
