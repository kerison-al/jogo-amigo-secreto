// Assim que a página carregar, mostra o alerta
window.onload = function () {
  alert(
    "Bem vindo! Você tem a missão de elaborar um Amigo Secreto!\n\n" +
    "INSTRUÇÕES!\n" +
    "Digite os nomes dos seus amigos e clique em 'Adicionar'.\n" +
    "Quando todos os seus amigos estiverem adicionados na lista, basta clicar em 'Sortear amigo'.\n" +
    "Boa sorte!"
  );
};

let amigos = []; // lista onde vamos guardar os nomes

// Função chamada quando o botão "Adicionar" é clicado
function adicionarAmigo() {
  console.log("Botão adicionar foi clicado");

  // 1. pegar o valor digitado no input
  let input = document.getElementById("amigo");
  let nome = input.value.trim(); // trim remove espaços extras

  // 2. verificar se o campo não está vazio
  if (nome === "") {
    alert("Por favor, digite um nome antes de adicionar!");
    return;
  }

  // 3. adicionar o nome no array
  amigos.push(nome);

  // 4. atualizar a lista no HTML
  atualizarLista();

  // 5. limpar o campo para digitar o próximo nome
  input.value = "";
}

// Atualiza a lista visualmente no HTML
function atualizarLista() {
  let lista = document.getElementById("listaAmigos");

  // limpar lista antes de recriar
  lista.innerHTML = "";

  // criar os <li> para cada amigo
  amigos.forEach(function (amigo) {
    let item = document.createElement("li");
    item.textContent = amigo;
    lista.appendChild(item);
  });
}

// Sorteia um amigo aleatório e garante que não repita
function sortearAmigo() {
  // verificar se já temos amigos na lista
  if (amigos.length === 0) {
    alert("Todos os amigos já foram sorteados!");
    return;
  }

  let resultado = document.getElementById("resultado");

  // se já existe um nome na tela, remove antes
  if (resultado.innerHTML !== "") {
    resultado.innerHTML = ""; // limpa o nome anterior
  }

  // sortear índice aleatório
  let indice = Math.floor(Math.random() * amigos.length);
  let sorteado = amigos[indice];

  // remover o sorteado da lista para não repetir
  amigos.splice(indice, 1);

  // mostrar novo resultado
  let item = document.createElement("li");
  item.textContent = "O amigo secreto sorteado é: " + sorteado;
  resultado.appendChild(item);
}
