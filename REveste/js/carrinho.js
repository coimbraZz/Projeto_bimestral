
let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

const lista = document.getElementById("listaCarrinho");

const total = document.getElementById("total");

function mostrarCarrinho(){

    if(!lista) return;

    lista.innerHTML="";

    let soma = 0;

    carrinho.forEach((produto, indice)=>{

        soma += produto.preco;

        lista.innerHTML += `

        <tr>

            <td>${produto.nome}</td>

            <td>R$ ${produto.preco.toFixed(2)}</td>

            <td>

                <button onclick="removerProduto(${indice})">

                    Remover

                </button>

            </td>

        </tr>

        `;

    });

    total.innerHTML = soma.toFixed(2);

}

mostrarCarrinho();

// REMOVER


function removerProduto(indice){

    carrinho.splice(indice,1);

    localStorage.setItem("carrinho",JSON.stringify(carrinho));

    mostrarCarrinho();

    atualizarContador();

}

// FORMULÁRIO

const formulario = document.getElementById("formCompra");

if(formulario){

formulario.addEventListener("submit",function(e){

    e.preventDefault();

    const nome=document.getElementById("nome").value.trim();

    const email=document.getElementById("email").value.trim();

    const telefone=document.getElementById("telefone").value.trim();

    const endereco=document.getElementById("endereco").value.trim();

    const cep=document.getElementById("cep").value.trim();

    const cidade=document.getElementById("cidade").value.trim();

    const pagamento=document.getElementById("pagamento").value;

    if(

        nome==="" ||

        email==="" ||

        telefone==="" ||

        endereco==="" ||

        cep==="" ||

        cidade==="" ||

        pagamento===""

    ){

        alert("Preencha todos os campos!");

        return;

    }

    const emailValido=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailValido.test(email)){

        alert("Digite um e-mail válido!");

        return;

    }

    if(carrinho.length===0){

        alert("Seu carrinho está vazio!");

        return;

    }

    const cliente={

        nome,

        email,

        telefone,

        endereco,

        cep,

        cidade,

        pagamento,

        data:new Date().toLocaleString()

    };

    localStorage.setItem("cliente",JSON.stringify(cliente));

    alert(

`Compra realizada com sucesso!

Obrigado por comprar na REveste!

Volte sempre 😊`

);

    localStorage.removeItem("carrinho");

    carrinho=[];

    mostrarCarrinho();

    atualizarContador();

    formulario.reset();

});

}