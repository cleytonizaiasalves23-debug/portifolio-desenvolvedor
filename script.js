// Pegando elementos do HTML usando DOM
const botao = document.getElementById("btnInterativo");
const tituloBanner = document.getElementById("tituloBanner");
const textoBanner = document.getElementById("textoBanner");
const cards = document.querySelectorAll(".card");
const botoesCards = document.querySelectorAll(".btn-card");

// Variável para controlar o visual do site
let modoEscuroAtivo = false;

// Evento de clique no botão principal
botao.addEventListener("click", function () {

    if (modoEscuroAtivo === false) {
        // Adiciona uma classe no body para mudar o visual
        document.body.classList.add("modo-escuro");

        // Altera textos usando JavaScript
        tituloBanner.innerText = "Meu portfólio ficou mais moderno!";
        textoBanner.innerText = "Este efeito foi feito com JavaScript, alterando texto, cor e aparência usando DOM.";

        // Altera o botão
        botao.innerText = "Voltar ao visual original";
        botao.style.backgroundColor = "#38bdf8";
        botao.style.color = "#111827";

        // Altera os cards com repetição
        cards.forEach(function (card) {
            card.style.transform = "scale(1.03)";
        });

        modoEscuroAtivo = true;

    } else {
        // Remove a classe do modo escuro
        document.body.classList.remove("modo-escuro");

        // Volta os textos originais
        tituloBanner.innerText = "Olá, eu sou Cleyton Alves";
        textoBanner.innerText = "Desenvolvedor Júnior em evolução, estudando HTML, CSS, JavaScript e lógica de programação.";

        // Volta o botão original
        botao.innerText = "Mudar visual do site";
        botao.style.backgroundColor = "#ffffff";
        botao.style.color = "#2563eb";

        // Volta os cards ao tamanho normal
        cards.forEach(function (card) {
            card.style.transform = "scale(1)";
        });

        modoEscuroAtivo = false;
    }
});

// Interação nos botões de cada projeto
botoesCards.forEach(function (botaoCard) {
    botaoCard.addEventListener("click", function () {
        botaoCard.innerText = "Projeto selecionado!";
        botaoCard.style.backgroundColor = "#16a34a";

        alert("Você clicou em um projeto do portfólio!");
    });
});

// Mensagem simples no console para mostrar que o JavaScript carregou
console.log("JavaScript carregado com sucesso!");
