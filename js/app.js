// Carrega o carrinho salvo no navegador (LocalStorage) ou inicia vazio
let carrinho = JSON.parse(localStorage.getItem("vertice_carrinho")) || [];
let categoriaAtual = "Todos";
let termoBusca = "";

// Elementos da Vitrine e Busca
const gridProdutos = document.getElementById("gridProdutos");
const tituloSecao = document.getElementById("tituloSecao");
const qtdProdutos = document.getElementById("qtdProdutos");
const campoBusca = document.getElementById("campoBusca");
const btnBuscar = document.getElementById("btnBuscar");
const botoesCategoria = document.querySelectorAll(".cat-btn");

// Elementos do Modal de Detalhes
const modalDetalhes = document.getElementById("modalDetalhes");
const conteudoDetalhes = document.getElementById("conteudoDetalhes");
const fecharDetalhes = document.getElementById("fecharDetalhes");

// Elementos do Carrinho
const painelCarrinho = document.getElementById("painelCarrinho");
const overlayCarrinho = document.getElementById("overlayCarrinho");
const btnAbrirCarrinho = document.getElementById("btnAbrirCarrinho");
const fecharCarrinho = document.getElementById("fecharCarrinho");
const listaCarrinho = document.getElementById("listaCarrinho");
const contadorCarrinho = document.getElementById("contadorCarrinho");
const valorTotalCarrinho = document.getElementById("valorTotalCarrinho");
const btnIrCheckout = document.getElementById("btnIrCheckout");

// Elementos do Checkout e ViaCEP
const modalCheckout = document.getElementById("modalCheckout");
const fecharCheckout = document.getElementById("fecharCheckout");
const formCheckout = document.getElementById("formCheckout");
const etapaFormulario = document.getElementById("etapaFormulario");
const etapaSucesso = document.getElementById("etapaSucesso");
const btnBuscarCep = document.getElementById("btnBuscarCep");
const clienteCep = document.getElementById("clienteCep");
const statusCep = document.getElementById("statusCep");
const detalhesPagamento = document.getElementById("detalhesPagamento");
const totalFinalCheckout = document.getElementById("totalFinalCheckout");
const radiosPagamento = document.querySelectorAll('input[name="pagamento"]');
const btnVoltarLoja = document.getElementById("btnVoltarLoja");


// Formata valores numéricos para Real Brasileiro
const formatarMoeda = (valor) => {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
};

// Salva o carrinho no LocalStorage para não perder ao atualizar a página
function salvarCarrinho() {
  localStorage.setItem("vertice_carrinho", JSON.stringify(carrinho));
}

// Calcula o valor total do carrinho usando o método reduce()
function calcularTotalCarrinho() {
  return carrinho.reduce((acumulador, item) => acumulador + item.preco * item.quantidade, 0);
}


function renderizarProdutos() {
  // Filtra os produtos por categoria e texto digitado usando filter()
  const produtosFiltrados = produtos.filter((produto) => {
    const bateCategoria = categoriaAtual === "Todos" || produto.categoria === categoriaAtual;
    const bateBusca = produto.nome.toLowerCase().includes(termoBusca.toLowerCase()) ||
                      produto.descricao.toLowerCase().includes(termoBusca.toLowerCase());
    return bateCategoria && bateBusca;
  });

  // Atualiza título e contador da seção
  tituloSecao.textContent = categoriaAtual === "Todos" ? "Todos os Produtos" : categoriaAtual;
  qtdProdutos.textContent = `${produtosFiltrados.length} produto(s) encontrado(s)`;

  // Caso nenhum produto corresponda à busca
  if (produtosFiltrados.length === 0) {
    gridProdutos.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #6b7280;">Nenhum produto encontrado para a sua busca.</p>`;
    return;
  }

  // Gera o HTML de cada card de produto usando map()
  gridProdutos.innerHTML = produtosFiltrados.map((produto) => `
    <article class="card-produto">
      <div class="card-img-wrap" onclick="abrirDetalhesProduto(${produto.id})">
        <span class="card-tag">${produto.categoria}</span>
        <img src="${produto.imagem}" alt="${produto.nome}">
      </div>
      <div class="card-body">
        <h3 class="card-title" onclick="abrirDetalhesProduto(${produto.id})">${produto.nome}</h3>
        <p class="card-desc">${produto.descricao}</p>
        <div class="card-footer">
          <span class="card-price">${formatarMoeda(produto.preco)}</span>
          <div class="card-actions">
            <button type="button" class="btn-secondary" onclick="abrirDetalhesProduto(${produto.id})">Detalhes</button>
            <button type="button" class="btn-primary" onclick="adicionarAoCarrinho(${produto.id})">+ Carrinho</button>
          </div>
        </div>
      </div>
    </article>
  `).join("");
}

// Eventos dos botões de categoria
botoesCategoria.forEach((botao) => {
  botao.addEventListener("click", () => {
    botoesCategoria.forEach((b) => b.classList.remove("active"));
    botao.classList.add("active");
    categoriaAtual = botao.dataset.categoria;
    renderizarProdutos();
  });
});

// Eventos do campo de busca
campoBusca.addEventListener("input", () => {
  termoBusca = campoBusca.value.trim();
  renderizarProdutos();
});

btnBuscar.addEventListener("click", () => {
  termoBusca = campoBusca.value.trim();
  renderizarProdutos();
});


function abrirDetalhesProduto(idProduto) {
  // Encontra o objeto do produto pelo ID usando find()
  const produto = produtos.find((p) => p.id === idProduto);
  if (!produto) return;

  conteudoDetalhes.innerHTML = `
    <img src="${produto.imagem}" alt="${produto.nome}">
    <div class="detalhes-info">
      <span class="badge-cat">${produto.categoria}</span>
      <h2>${produto.nome}</h2>
      <p class="detalhes-preco">${formatarMoeda(produto.preco)}</p>
      <p class="detalhes-desc">${produto.descricao}</p>
      <button type="button" class="btn-primary btn-full" onclick="adicionarAoCarrinho(${produto.id}); fecharModalDetalhes();">
        Adicionar ao Carrinho
      </button>
    </div>
  `;

  modalDetalhes.classList.add("open");
}

function fecharModalDetalhes() {
  modalDetalhes.classList.remove("open");
}

fecharDetalhes.addEventListener("click", fecharModalDetalhes);
modalDetalhes.addEventListener("click", (e) => {
  if (e.target === modalDetalhes) fecharModalDetalhes();
});


function abrirCarrinho() {
  painelCarrinho.classList.add("open");
  overlayCarrinho.classList.add("open");
}

function fecharPainelCarrinho() {
  painelCarrinho.classList.remove("open");
  overlayCarrinho.classList.remove("open");
}

btnAbrirCarrinho.addEventListener("click", abrirCarrinho);
fecharCarrinho.addEventListener("click", fecharPainelCarrinho);
overlayCarrinho.addEventListener("click", fecharPainelCarrinho);

function adicionarAoCarrinho(idProduto) {
  const produto = produtos.find((p) => p.id === idProduto);
  if (!produto) return;

  // Verifica se o item já existe no carrinho
  const itemExistente = carrinho.find((item) => item.id === idProduto);

  if (itemExistente) {
    itemExistente.quantidade += 1;
  } else {
    carrinho.push({
      id: produto.id,
      nome: produto.nome,
      preco: produto.preco,
      imagem: produto.imagem,
      quantidade: 1
    });
  }

  salvarCarrinho();
  atualizarInterfaceCarrinho();
  abrirCarrinho();
}

function alterarQuantidade(idProduto, delta) {
  const item = carrinho.find((i) => i.id === idProduto);
  if (!item) return;

  item.quantidade += delta;

  // Se a quantidade chegar a 0, remove o produto do carrinho
  if (item.quantidade <= 0) {
    removerDoCarrinho(idProduto);
  } else {
    salvarCarrinho();
    atualizarInterfaceCarrinho();
  }
}

function removerDoCarrinho(idProduto) {
  carrinho = carrinho.filter((item) => item.id !== idProduto);
  salvarCarrinho();
  atualizarInterfaceCarrinho();
}

function atualizarInterfaceCarrinho() {
  // Atualiza o badge numérico com a soma total de unidades
  const totalUnidades = carrinho.reduce((acc, item) => acc + item.quantidade, 0);
  contadorCarrinho.textContent = totalUnidades;

  // Atualiza o valor total em reais
  const totalValor = calcularTotalCarrinho();
  valorTotalCarrinho.textContent = formatarMoeda(totalValor);

  // Renderiza a lista de itens dentro da gaveta
  if (carrinho.length === 0) {
    listaCarrinho.innerHTML = `<p class="cart-empty">Seu carrinho está vazio.<br>Explore nossa coleção e adicione peças!</p>`;
    return;
  }

  listaCarrinho.innerHTML = carrinho.map((item) => `
    <div class="cart-item">
      <img src="${item.imagem}" alt="${item.nome}">
      <div class="cart-item-info">
        <h4>${item.nome}</h4>
        <span class="cart-item-price">${formatarMoeda(item.preco * item.quantidade)}</span>
        <div class="cart-qty-controls">
          <button type="button" class="qty-btn" onclick="alterarQuantidade(${item.id}, -1)">-</button>
          <span>${item.quantidade}</span>
          <button type="button" class="qty-btn" onclick="alterarQuantidade(${item.id}, 1)">+</button>
          <button type="button" class="btn-remove" onclick="removerDoCarrinho(${item.id})">Remover</button>
        </div>
      </div>
    </div>
  `).join("");
}


async function buscarEnderecoPorCep() {
  // remove tudo que não for número
  const cepLimpo = clienteCep.value.replace(/\D/g, "");

  if (cepLimpo.length !== 8) {
    statusCep.textContent = "Digite um CEP válido com 8 números.";
    statusCep.className = "status-cep erro";
    return;
  }

  statusCep.textContent = "Buscando endereço...";
  statusCep.className = "status-cep";

  try {
    const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
    if (!response.ok) {
      throw new Error("Erro na consulta do CEP.");
    }

    const dados = await response.json();

    if (dados.erro) {
      statusCep.textContent = "CEP não encontrado na base de dados.";
      statusCep.className = "status-cep erro";
      limparCamposEndereco();
      return;
    }

    // Preenche os campos readonly no formulário
    document.getElementById("clienteRua").value = dados.logradouro || "";
    document.getElementById("clienteBairro").value = dados.bairro || "";
    document.getElementById("clienteCidade").value = dados.localidade || "";
    document.getElementById("clienteUf").value = dados.uf || "";

    statusCep.textContent = "Endereço encontrado!";
    statusCep.className = "status-cep";
  } catch (error) {
    console.error(error);
    statusCep.textContent = "Falha de conexão ao buscar o CEP.";
    statusCep.className = "status-cep erro";
  }
}

function limparCamposEndereco() {
  document.getElementById("clienteRua").value = "";
  document.getElementById("clienteBairro").value = "";
  document.getElementById("clienteCidade").value = "";
  document.getElementById("clienteUf").value = "";
}

btnBuscarCep.addEventListener("click", buscarEnderecoPorCep);
clienteCep.addEventListener("blur", () => {
  if (clienteCep.value.replace(/\D/g, "").length === 8) {
    buscarEnderecoPorCep();
  }
});


// checkout com switch case
btnIrCheckout.addEventListener("click", () => {
  if (carrinho.length === 0) {
    alert("Seu carrinho está vazio! Adicione pelo menos um produto antes de finalizar.");
    return;
  }

  fecharPainelCarrinho();
  etapaFormulario.classList.remove("hidden");
  etapaSucesso.classList.add("hidden");
  atualizarOpcoesPagamento();
  modalCheckout.classList.add("open");
});

fecharCheckout.addEventListener("click", () => {
  modalCheckout.classList.remove("open");
});

// Atualiza a tela conforme a forma de pagamento escolhida usando switch()
function atualizarOpcoesPagamento() {
  const metodoSelecionado = document.querySelector('input[name="pagamento"]:checked').value;
  const subtotal = calcularTotalCarrinho();

  switch (metodoSelecionado) {
    case "pix":
      const totalComDesconto = subtotal * 0.95; // 5% de desconto no PIX
      totalFinalCheckout.textContent = formatarMoeda(totalComDesconto);
      detalhesPagamento.innerHTML = `
        <p><strong>Pagamento Instantâneo via PIX (5% OFF aplicado!)</strong></p>
        <p>Copie o código fictício abaixo para simular o pagamento:</p>
        <div class="pix-code-box">00020126580014BR.GOV.BCB.PIX0136vertice-store-pagamento-simulado5204000053039865802BR5913VERTICE STORE6009SAO PAULO62070503***6304E2B1</div>
      `;
      break;

    case "credito":
      totalFinalCheckout.textContent = formatarMoeda(subtotal);
      // Gera opções de parcelamento de 1x até 6x sem juros
      let opcoesParcelas = "";
      for (let i = 1; i <= 6; i++) {
        const valorParcela = subtotal / i;
        opcoesParcelas += `<option value="${i}x de ${formatarMoeda(valorParcela)} sem juros">${i}x de ${formatarMoeda(valorParcela)} sem juros</option>`;
      }

      detalhesPagamento.innerHTML = `
        <div class="form-row">
          <div class="input-group">
            <label for="numCartao">Número do Cartão (Fictício)</label>
            <input type="text" id="numCartao" required placeholder="0000 0000 0000 0000" maxlength="19">
          </div>
          <div class="input-group">
            <label for="parcelasCredito">Parcelamento</label>
            <select id="parcelasCredito">${opcoesParcelas}</select>
          </div>
        </div>
        <div class="form-row">
          <div class="input-group">
            <label for="nomeCartao">Nome Impresso no Cartão</label>
            <input type="text" id="nomeCartao" required placeholder="COMO NO CARTÃO">
          </div>
          <div class="input-group">
            <label for="cvvCartao">CVV</label>
            <input type="text" id="cvvCartao" required placeholder="123" maxlength="3">
          </div>
        </div>
      `;
      break;

    case "debito":
      totalFinalCheckout.textContent = formatarMoeda(subtotal);
      detalhesPagamento.innerHTML = `
        <p style="margin-bottom: 10px;"><strong>Pagamento à vista no Cartão de Débito</strong></p>
        <div class="form-row">
          <div class="input-group">
            <label for="numDebito">Número do Cartão (Fictício)</label>
            <input type="text" id="numDebito" required placeholder="0000 0000 0000 0000" maxlength="19">
          </div>
          <div class="input-group">
            <label for="nomeDebito">Titular do Cartão</label>
            <input type="text" id="nomeDebito" required placeholder="Nome do titular">
          </div>
        </div>
      `;
      break;
  }
}

radiosPagamento.forEach((radio) => {
  radio.addEventListener("change", atualizarOpcoesPagamento);
});

// Envio do formulário e confirmação final do pedido
formCheckout.addEventListener("submit", (event) => {
  event.preventDefault();

  const nomeCliente = document.getElementById("clienteNome").value;
  const emailCliente = document.getElementById("clienteEmail").value;
  const rua = document.getElementById("clienteRua").value || "Endereço informado";
  const numero = document.getElementById("clienteNumero").value;
  const cidade = document.getElementById("clienteCidade").value;
  const uf = document.getElementById("clienteUf").value;
  const metodo = document.querySelector('input[name="pagamento"]:checked').value;

  let descricaoPagamento = "";
  if (metodo === "pix") {
    descricaoPagamento = `PIX (${totalFinalCheckout.textContent})`;
  } else if (metodo === "credito") {
    const parcela = document.getElementById("parcelasCredito").value;
    descricaoPagamento = `Cartão de Crédito (${parcela})`;
  } else {
    descricaoPagamento = `Cartão de Débito (${totalFinalCheckout.textContent})`;
  }

  // Gera número aleatório para o pedido
  const numeroPedido = Math.floor(100000 + Math.random() * 900000);

  document.getElementById("mensagemConfirmacao").textContent =
    `Obrigado pela compra, ${nomeCliente}! Enviamos os detalhes para ${emailCliente}.`;

  document.getElementById("resumoPedidoFinal").innerHTML = `
    <strong>Número do Pedido:</strong> #${numeroPedido}<br>
    <strong>Entrega em:</strong> ${rua}, nº ${numero} ${cidade ? `- ${cidade}/${uf}` : ""}<br>
    <strong>Pagamento:</strong> ${descricaoPagamento}<br>
    <strong>Status:</strong> Pagamento Aprovado (Simulação)
  `;

  // Limpa o carrinho após finalizar a compra
  carrinho = [];
  salvarCarrinho();
  atualizarInterfaceCarrinho();

  // Alterna da tela de formulário para a tela de confirmação
  etapaFormulario.classList.add("hidden");
  etapaSucesso.classList.remove("hidden");
});

btnVoltarLoja.addEventListener("click", () => {
  modalCheckout.classList.remove("open");
  formCheckout.reset();
});


// renderização da loja
renderizarProdutos();
atualizarInterfaceCarrinho();