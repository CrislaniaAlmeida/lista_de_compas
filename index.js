// Elementos principais da página
const formulario = document.getElementById("formulario-item");
const campoItem = document.getElementById("campo-item");
const listaItens = document.getElementById("lista-itens");
const mensagem = document.getElementById("mensagem");
const contador = document.getElementById("contador");

// Guarda os produtos adicionados durante o uso da página
let itens = [];

// Mostra a data e a hora em que o produto foi incluído
function formatarData(data) {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short"
  }).format(data);
}

// Atualiza a lista na tela sempre que algum item muda
function renderizarLista() {
  listaItens.innerHTML = "";

  if (itens.length === 0) {
    const aviso = document.createElement("li");
    aviso.className = "lista-vazia";
    aviso.textContent = "Sua lista está vazia. Adicione o primeiro produto!";
    listaItens.appendChild(aviso);
  }

  itens.forEach((item) => {
    const linha = document.createElement("li");
    linha.className = "item";

    if (item.comprado) {
      linha.classList.add("item-comprado");
    }

    // Checkbox para marcar o produto como comprado
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "item-checkbox";
    checkbox.checked = item.comprado;
    checkbox.setAttribute("aria-label", `Marcar ${item.nome} como comprado`);

    checkbox.addEventListener("change", () => {
      item.comprado = checkbox.checked;
      renderizarLista();
    });

    const conteudo = document.createElement("div");
    conteudo.className = "item-conteudo";

    const nome = document.createElement("span");
    nome.className = "item-nome";
    nome.textContent = item.nome;

    const data = document.createElement("span");
    data.className = "item-data";
    data.textContent = `Adicionado em: ${formatarData(item.data)}`;

    conteudo.append(nome, data);

    // Botão para remover somente este produto
    const botaoRemover = document.createElement("button");
    botaoRemover.type = "button";
    botaoRemover.className = "botao-remover";
    botaoRemover.textContent = "×";
    botaoRemover.title = `Remover ${item.nome}`;
    botaoRemover.setAttribute("aria-label", `Remover ${item.nome}`);

    botaoRemover.addEventListener("click", () => {
      itens = itens.filter((produto) => produto.id !== item.id);
      renderizarLista();
    });

    linha.append(checkbox, conteudo, botaoRemover);
    listaItens.appendChild(linha);
  });

  // Atualiza a quantidade de produtos exibida no topo
  contador.textContent = itens.length === 1
    ? "1 item"
    : `${itens.length} itens`;
}

// Recebe o formulário e adiciona um novo produto
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nomeProduto = campoItem.value.trim();

  if (nomeProduto === "") {
    mensagem.textContent = "Digite o nome de um produto antes de adicionar.";
    campoItem.focus();
    return;
  }

  mensagem.textContent = "";

  itens.push({
    id: Date.now() + Math.random(),
    nome: nomeProduto,
    comprado: false,
    data: new Date()
  });

  campoItem.value = "";
  campoItem.focus();

  renderizarLista();
});

// Limpa a mensagem de validação assim que a pessoa começa a digitar
campoItem.addEventListener("input", () => {
  mensagem.textContent = "";
});

// Deixa a lista no estado inicial ao abrir a página
renderizarLista();
