let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

// ADICIONAR PRODUTOS

const botoesAdicionar = document.querySelectorAll(".adicionar");

botoesAdicionar.forEach(botao => {

    botao.addEventListener("click", () => {

        const produto = {

            nome: botao.dataset.nome,

            preco: Number(botao.dataset.preco)

        };

        carrinho.push(produto);

        localStorage.setItem("carrinho", JSON.stringify(carrinho));

        atualizarContador();

        alert(produto.nome + " foi adicionado ao carrinho!");

    });

});

// PESQUISA

const pesquisa = document.getElementById("pesquisa");

if (pesquisa) {

    pesquisa.addEventListener("keyup", function(){

        const texto = pesquisa.value.toLowerCase();

        const produtos = document.querySelectorAll(".produto");

        produtos.forEach(produto => {

            const nome = produto.querySelector("h3").innerText.toLowerCase();

            if (nome.includes(texto)) {
    produto.classList.remove("oculto");
} else {
    produto.classList.add("oculto");
}

        });

    });

}