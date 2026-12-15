// ===== Cardápio Pizza 101 - parte 1: cabeçalho, avisos e abas =====
// Usa as variáveis globais de dados.js: PIZZARIA, TAMANHOS, SABORES e BEBIDAS.

// Converte um número em texto de moeda brasileira (ex.: 45.99 -> "R$ 45,99")
function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Preenche o cabeçalho (endereço, horário e tempos) e a lista de avisos
function preencherCabecalho() {
  document.getElementById("endereco").textContent = PIZZARIA.endereco;
  document.getElementById("horario").textContent = `Horário: ${PIZZARIA.horario}`;
  document.getElementById("tempo-entrega").textContent = `Entrega: ${PIZZARIA.tempoEntrega}`;
  document.getElementById("tempo-retirada").textContent = `Retirada: ${PIZZARIA.tempoRetirada}`;

  const listaAvisos = document.querySelector("#avisos ul");
  listaAvisos.innerHTML = PIZZARIA.avisos.map((aviso) => `<li>${aviso}</li>`).join("");
}

// Monta o banner do topo da aba (imagem, nome e, se houver, detalhe)
function gerarBanner(imagem, nome, detalhe) {
  return `
    <div class="banner">
      <img src="${imagem}" alt="${nome}">
      <div>
        <h2>${nome}</h2>
        ${detalhe ? `<p>${detalhe}</p>` : ""}
      </div>
    </div>`;
}

// Desenha o conteúdo da aba escolhida: "grande", "pequena" ou "bebidas"
function renderizarAba(aba) {
  const conteudo = document.getElementById("conteudo");
  let html = "";

  if (aba === "grande" || aba === "pequena") {
    const tamanho = TAMANHOS[aba];
    html += gerarBanner(tamanho.imagem, tamanho.nome, tamanho.detalhe);

    // Um card por sabor, com o preço do tamanho correspondente
    html += SABORES.map((sabor, indice) => `
      <article class="card">
        <div class="card-info">
          <h3>${sabor.nome}</h3>
          <p class="ingredientes">${sabor.ingredientes}</p>
          <p class="preco">${formatarPreco(sabor[aba])}</p>
        </div>
        <button type="button" class="btn-adicionar"
                data-tipo="pizza" data-tamanho="${aba}" data-indice="${indice}">Adicionar</button>
      </article>`).join("");
  } else {
    html += gerarBanner("img/bebidas.webp", "Bebidas", "");

    // Um card por bebida, com a imagem à esquerda
    html += BEBIDAS.map((bebida, indice) => `
      <article class="card">
        <img src="${bebida.imagem}" alt="${bebida.nome}">
        <div class="card-info">
          <h3>${bebida.nome}</h3>
          <p class="preco">${formatarPreco(bebida.preco)}</p>
        </div>
        <button type="button" class="btn-adicionar"
                data-tipo="bebida" data-indice="${indice}">Adicionar</button>
      </article>`).join("");
  }

  conteudo.innerHTML = html;
}

// Marca a aba clicada como ativa e mostra o seu conteúdo
function selecionarAba(aba) {
  document.querySelectorAll("#abas button").forEach((botao) => {
    botao.classList.toggle("ativa", botao.dataset.aba === aba);
  });
  renderizarAba(aba);
}

// Inicialização: cabeçalho, cliques nas abas e aba "grande" aberta
preencherCabecalho();
document.querySelectorAll("#abas button").forEach((botao) => {
  botao.addEventListener("click", () => selecionarAba(botao.dataset.aba));
});
selecionarAba("grande");
