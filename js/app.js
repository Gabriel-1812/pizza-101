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

// ===== Parte 2: carrinho =====

// Itens do carrinho, só em memória: { id, descricao, preco, quantidade }
let carrinho = [];

// Converte reais em centavos inteiros (evita erros de arredondamento na soma)
function emCentavos(valor) {
  return Math.round(valor * 100);
}

// Subtotal de um item, em centavos
function subtotalEmCentavos(item) {
  return emCentavos(item.preco) * item.quantidade;
}

// Total do carrinho, em centavos
function totalEmCentavos() {
  return carrinho.reduce((soma, i) => soma + subtotalEmCentavos(i), 0);
}

// Formata um valor em centavos como moeda (ex.: 10648 -> "R$ 106,48")
function formatarCentavos(centavos) {
  return formatarPreco(centavos / 100);
}

// Monta o item (id, descrição e preço) a partir dos data- do botão "Adicionar"
function itemDoBotao(botao) {
  const { tipo, tamanho, indice } = botao.dataset;
  if (tipo === "pizza") {
    const sabor = SABORES[indice];
    return {
      id: `${tamanho}-${indice}`,
      descricao: `${TAMANHOS[tamanho].nome} - ${sabor.nome}`,
      preco: sabor[tamanho]
    };
  }
  const bebida = BEBIDAS[indice];
  return { id: `bebida-${indice}`, descricao: bebida.nome, preco: bebida.preco };
}

// Adiciona o item ao carrinho: soma 1 se já existe, senão inclui com quantidade 1
function adicionarAoCarrinho(item) {
  const existente = carrinho.find((i) => i.id === item.id);
  if (existente) {
    existente.quantidade += 1;
  } else {
    carrinho.push({ ...item, quantidade: 1 });
  }
  atualizarCarrinho();
}

// Altera a quantidade de um item (+1 ou -1); ao chegar a 0, remove do carrinho
function alterarQuantidade(id, delta) {
  const item = carrinho.find((i) => i.id === id);
  if (!item) return;
  item.quantidade += delta;
  if (item.quantidade <= 0) {
    carrinho = carrinho.filter((i) => i.id !== id);
  }
  atualizarCarrinho();
}

// Dá um retorno rápido no botão clicado ("Adicionado ✓" por 1 segundo)
// O botão continua ativo para permitir toques seguidos (ex.: 2 pizzas iguais);
// cada toque reinicia o temporizador.
function feedbackBotao(botao) {
  botao.textContent = "Adicionado ✓";
  clearTimeout(botao.temporizador);
  botao.temporizador = setTimeout(() => {
    botao.textContent = "Adicionar";
  }, 1000);
}

// Atualiza a barra do rodapé, a lista do painel e o total
function atualizarCarrinho() {
  const totalItens = carrinho.reduce((soma, i) => soma + i.quantidade, 0);
  const total = formatarCentavos(totalEmCentavos());

  // Barra fixa: só aparece quando há itens
  const barra = document.getElementById("barra-carrinho");
  barra.hidden = totalItens === 0;
  document.getElementById("barra-qtd").textContent =
    `Ver carrinho (${totalItens} ${totalItens === 1 ? "item" : "itens"})`;
  document.getElementById("barra-total").textContent = `· ${total}`;

  // Lista do painel
  const lista = document.getElementById("lista-carrinho");
  if (carrinho.length === 0) {
    lista.innerHTML = '<p class="carrinho-vazio">Seu carrinho está vazio</p>';
  } else {
    lista.innerHTML = carrinho.map((i) => `
      <div class="item-carrinho">
        <div class="descricao">
          <strong>${i.descricao}</strong>
          <div>${formatarPreco(i.preco)}</div>
        </div>
        <div class="controles">
          <button type="button" data-id="${i.id}" data-delta="-1" aria-label="Diminuir quantidade">&minus;</button>
          <span>${i.quantidade}</span>
          <button type="button" data-id="${i.id}" data-delta="1" aria-label="Aumentar quantidade">+</button>
        </div>
        <strong>${formatarCentavos(subtotalEmCentavos(i))}</strong>
      </div>`).join("");
  }
  document.getElementById("btn-carrinho-qtd").textContent = totalItens;
  document.getElementById("total-carrinho").textContent = total;
}

// Abre ou fecha o painel do carrinho
function abrirPainel(abrir) {
  document.getElementById("painel-carrinho").classList.toggle("aberto", abrir);
}

// Inicialização: cabeçalho, cliques nas abas e aba "grande" aberta
preencherCabecalho();

// Clique em "Adicionar" (delegação: os cards são recriados a cada troca de aba)
document.getElementById("conteudo").addEventListener("click", (e) => {
  const botao = e.target.closest(".btn-adicionar");
  if (!botao) return;
  adicionarAoCarrinho(itemDoBotao(botao));
  feedbackBotao(botao);
});

// Botões − e + da lista do carrinho
document.getElementById("lista-carrinho").addEventListener("click", (e) => {
  const botao = e.target.closest("button[data-id]");
  if (botao) alterarQuantidade(botao.dataset.id, Number(botao.dataset.delta));
});

document.getElementById("barra-carrinho").addEventListener("click", () => abrirPainel(true));
document.getElementById("btn-carrinho").addEventListener("click", () => abrirPainel(true));
document.getElementById("fechar-carrinho").addEventListener("click", () => abrirPainel(false));
atualizarCarrinho();

document.querySelectorAll("#abas button").forEach((botao) => {
  botao.addEventListener("click", () => selecionarAba(botao.dataset.aba));
});
selecionarAba("grande");


// ===== Parte 3: formulário e envio para o WhatsApp =====

const formPedido = document.getElementById("form-pedido");

// Mostra o Endereço só na Entrega (e só aí ele é obrigatório)
// e o "Troco para" só quando o pagamento é Dinheiro
function atualizarCamposDoFormulario() {
  const entrega = formPedido.elements.tipo.value === "Entrega";
  document.getElementById("campo-endereco").hidden = !entrega;
  document.getElementById("endereco-cliente").required = entrega;

  document.getElementById("campo-troco").hidden = formPedido.elements.pagamento.value !== "Dinheiro";
}

// Formata o troco: se for número (ex.: "150" ou "150,50") vira moeda; senão mantém o texto
function formatarTroco(texto) {
  const numero = Number(texto.replace(/[^\d,.]/g, "").replace(",", "."));
  return numero > 0 ? formatarPreco(numero) : texto;
}

// Monta o texto do pedido no formato combinado (negrito do WhatsApp com *asteriscos*)
function montarMensagem() {
  const dados = formPedido.elements;
  const itens = carrinho.map((i) =>
    `${i.quantidade}x ${i.descricao} - ${formatarCentavos(subtotalEmCentavos(i))}`);

  let pagamento = dados.pagamento.value;
  const troco = dados.troco.value.trim();
  if (pagamento === "Dinheiro" && troco) pagamento += ` (troco para ${formatarTroco(troco)})`;

  const linhas = [
    `*Novo pedido - ${PIZZARIA.nome}*`,
    "",
    "*Itens:*",
    ...itens,
    "",
    `*Total: ${formatarCentavos(totalEmCentavos())}*`,
    "",
    `*Cliente:* ${dados.nome.value.trim()}`,
    `*Tipo:* ${dados.tipo.value}`
  ];
  if (dados.tipo.value === "Entrega") linhas.push(`*Endereço:* ${dados.endereco.value.trim()}`);
  linhas.push(`*Pagamento:* ${pagamento}`);
  const observacao = dados.observacao.value.trim();
  if (observacao) linhas.push(`*Observação:* ${observacao}`);

  return linhas.join("\n");
}

formPedido.addEventListener("change", atualizarCamposDoFormulario);

formPedido.addEventListener("submit", (e) => {
  e.preventDefault();

  if (carrinho.length === 0) {
    alert("Seu carrinho está vazio. Adicione itens antes de enviar o pedido.");
    return;
  }
  // Mensagens nativas do navegador para os campos obrigatórios
  if (!formPedido.reportValidity()) return;

  // encodeURIComponent é necessário porque a mensagem vai dentro de uma URL:
  // espaços, quebras de linha, acentos e símbolos (&, #, *) quebrariam ou
  // seriam interpretados errado se não fossem convertidos para %XX.
  const url = `https://wa.me/${PIZZARIA.whatsapp}?text=${encodeURIComponent(montarMensagem())}`;
  window.open(url, "_blank");
});

atualizarCamposDoFormulario();
