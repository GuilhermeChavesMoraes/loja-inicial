let carrinho = [];
let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];
let logado = localStorage.getItem("logado") === "true";

window.onload = function () {
    document.body.innerHTML = "";

    if (!logado) {
        telaLogin();
    } else {
        telaLoja();
    }
};


function telaLogin() {
    document.body.innerHTML = `
        <h2>Login</h2>
        <input id="usuario" placeholder="Usuário">
        <input id="senha" type="password" placeholder="Senha">
        <button onclick="login()">Entrar</button>
    `;
}

function login() {
    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;

    if (usuario === "admin" && senha === "1234") {
        localStorage.setItem("logado", "true");
        location.reload();
    } else {
        alert("Login inválido");
    }
}


function telaLoja() {
    document.body.innerHTML = `
        <h1>     Minha Loja</h1>

        <div>
            <h2>Luva Maximus - R$299</h2>
            <button onclick="adicionar('Luva Maximus',299)">Comprar</button>
        </div>

        <div>
            <h2>Luva Naja - R$499</h2>
            <button onclick="adicionar('Luva Naja',499)">Comprar</button>
        </div>

        <div>
            <h2>Luva Venon - R$199</h2>
            <button onclick="adicionar('Luva Venon',199)">Comprar</button>
        </div>

        <h2>Carrinho</h2>
        <ul id="carrinho"></ul>

        <h3>Total: R$ <span id="total">0</span></h3>

        <button onclick="finalizarPedido()">Finalizar Pedido</button>
        <button onclick="gerarPix()">Gerar Pix</button>
        <button onclick="limparCarrinho()">Limpar Carrinho</button>
        <button onclick="logout()">Sair</button>
    `;

    atualizarCarrinho();
}


function adicionar(nome, preco) {
    carrinho.push({ nome, preco });
    atualizarCarrinho();
}

function atualizarCarrinho() {
    let lista = document.getElementById("carrinho");
    lista.innerHTML = "";

    let total = 0;

    carrinho.forEach((item, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            ${item.nome} - R$ ${item.preco}
            <button onclick="remover(${index})"> X </button>
        `;

        lista.appendChild(li);

        total += item.preco;
    });

    document.getElementById("total").innerText = total;
}

function remover(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

function limparCarrinho() {
    carrinho = [];
    atualizarCarrinho();
}


function finalizarPedido() {
    if (carrinho.length === 0) {
        alert("Carrinho vazio!");
        return;
    }

    let pedido = {
        produtos: carrinho,
        data: new Date()
    };

    pedidos.push(pedido);
    localStorage.setItem("pedidos", JSON.stringify(pedidos));

    alert("Pedido realizado com sucesso!");

    carrinho = [];
    atualizarCarrinho();
}


function gerarPix() {
    alert("PIX gerado (simulação)\nCopie a chave: 00020126580014BR.GOV.BCB.PIX");
}


function logout() {
    localStorage.removeItem("logado");
    location.reload();
}