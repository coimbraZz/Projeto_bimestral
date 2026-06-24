// BOTÃO VOLTAR AO TOPO

const botaoTopo = document.createElement("div");

botaoTopo.id = "topo";

botaoTopo.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

document.body.appendChild(botaoTopo);

botaoTopo.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// MOSTRAR/ESCONDER BOTÃO

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        botaoTopo.style.display = "flex";

    } else {

        botaoTopo.style.display = "none";

    }

});

// Esconde ao carregar

botaoTopo.style.display = "none";

// CONTADOR DO CARRINHO

function atualizarContador() {

    const contador = document.getElementById("contador");

    if (!contador) return;

    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    contador.innerHTML = carrinho.length;

}

atualizarContador();

// EFEITO NOS BOTÕES

const botoes = document.querySelectorAll("button");

botoes.forEach(botao => {

    botao.addEventListener("mouseenter", () => {

        botao.style.transform = "scale(1.05)";

    });

    botao.addEventListener("mouseleave", () => {

        botao.style.transform = "scale(1)";

    });

});

// FORMULÁRIO CONTATO

const contato = document.getElementById("formContato");

if (contato) {

    contato.addEventListener("submit", function(e){

        e.preventDefault();

        alert("Mensagem enviada com sucesso!");

        contato.reset();

    });

}