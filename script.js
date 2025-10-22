// === CONFIGURAÇÃO PRINCIPAL ===
const URL = "https://raw.githubusercontent.com/miqueiassousa/irineu-store/refs/heads/main/eletronicos.json";

const botao = document.getElementById("btnBuscar");
const lista = document.getElementById("listaProdutos");
const mensagem = document.getElementById("mensagem");
const spinner = document.getElementById("spinner");

let itemAberto = null; // para controlar qual item está aberto

botao.addEventListener("click", () => {
    buscarDados();
});

// === BUSCA OS DADOS DA LOJA ===
async function buscarDados() {
    try {
        mensagem.textContent = "🔄 Buscando dados...";
        lista.innerHTML = "";
        spinner.classList.remove("hidden"); // mostra o spinner

        const resposta = await fetch(URL);
        if (!resposta.ok) throw new Error("Erro HTTP: " + resposta.status);

        const dados = await resposta.json();

        mensagem.textContent = `📦 Loja: ${dados.Loja}`;
        await exibirProdutos(dados);

    } catch (erro) {
        mensagem.textContent = "❌ Erro ao buscar dados: " + erro.message;
    } finally {
        spinner.classList.add("hidden"); // esconde o spinner
        console.log("✅ Processo finalizado.");
    }
}

// === MOSTRA TODOS OS PRODUTOS (NOTEBOOK, CELULAR, ACESSÓRIOS) ===
async function exibirProdutos(dados) {
    exibirCategoria(dados.Notebook, "Notebook");
    await new Promise(resolve => setTimeout(resolve, 400));
    exibirCategoria(dados.Celular, "Celular");
    await new Promise(resolve => setTimeout(resolve, 400));
    exibirCategoria(dados.Acessórios, "Acessórios");
}

// === CRIA OS ITENS DE CADA CATEGORIA ===
function exibirCategoria(listaProdutos, categoria) {
    const titulo = document.createElement("h3");
    titulo.textContent = `📂 ${categoria}s`;
    lista.appendChild(titulo);

    listaProdutos.forEach(produto => {
        const item = document.createElement("li");
        item.classList.add("item");
        item.style.borderLeftColor = produto.Disponível ? "#4CAF50" : "#ff4d4d";
        item.textContent = `${produto.Marca} ${produto.Modelo} — R$${produto.Preço}`;

        // Evento de clique para abrir detalhes
        item.addEventListener("click", () => {
            mostrarDetalhes(item, produto);
        });

        lista.appendChild(item);
    });
}

// === MOSTRA OS DETALHES DE UM PRODUTO ===
function mostrarDetalhes(item, produto) {
    // Fecha o detalhe anterior se houver
    if (itemAberto && itemAberto !== item) {
        const detalheAnterior = itemAberto.querySelector(".detalhes");
        if (detalheAnterior) {
            detalheAnterior.classList.remove("ativo");
            setTimeout(() => detalheAnterior.remove(), 400); // espera a animação fechar
        }
    }

    // Se clicar no mesmo item, fecha ele
    if (itemAberto === item && item.querySelector(".detalhes")) {
        const detalheAtual = item.querySelector(".detalhes");
        detalheAtual.classList.remove("ativo");
        setTimeout(() => detalheAtual.remove(), 400);
        itemAberto = null;
        return;
    }

    // Cria o container dos detalhes
    const detalhes = document.createElement("div");
    detalhes.classList.add("detalhes");

    detalhes.innerHTML = `
    <p><strong>Tipo:</strong> ${produto.Tipo}</p>
    <p><strong>Marca:</strong> ${produto.Marca}</p>
    <p><strong>Modelo:</strong> ${produto.Modelo}</p>
    <p><strong>Preço:</strong> R$ ${produto.Preço}</p>
    <p><strong>Disponível:</strong> 
      <span class="${produto.Disponível ? "disponivel" : "indisponivel"}">
        ${produto.Disponível ? "Sim" : "Não"}
      </span>
    </p>
    <p><strong>Cores:</strong> ${produto.Cores.join(", ")}</p>
  `;

    item.appendChild(detalhes);
    itemAberto = item;

    // animação suave
    setTimeout(() => detalhes.classList.add("ativo"), 20);
}
