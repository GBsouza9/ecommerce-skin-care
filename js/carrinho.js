document.addEventListener("DOMContentLoaded", () => {
  const corpoCarrinho = document.getElementById("carrinho-body");
  const botaoFinalizar = document.querySelector(".botao-finalizar");
  const mensagemFinal = document.getElementById("mensagem-final");

  // Carregar o carrinho na tabela
  function carregarCarrinho() {
    const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
    corpoCarrinho.innerHTML = "";

    if (carrinho.length === 0) {
      corpoCarrinho.innerHTML = `
        <tr>
          <td colspan="5" style="text-align: center; padding: 20px; font-size: 1.1em; color: #999; font-style: italic;">
            Seu carrinho está vazio
          </td>
        </tr>`;
      return;
    }

    carrinho.forEach((item, index) => {
      const linha = document.createElement("tr");
      linha.innerHTML = `
        <td>${item.nome}</td>
        <td style="text-align: center;">
          <button class="btn-remover-unidade" data-index="${index}" title="Diminuir">
            <span class="material-icons-outlined">remove</span>
          </button>
          ${item.quantidade}
          <button class="btn-adicionar-unidade" data-index="${index}" title="Aumentar">
            <span class="material-icons-outlined">add</span>
          </button>
        </td>
        <td style="text-align: center;">R$ ${item.preco.toFixed(2)}</td>
        <td style="text-align: center;">R$ ${(item.preco * item.quantidade).toFixed(2)}</td>
        <td style="text-align: center;">
          <button class="btn-excluir" data-index="${index}" title="Remover produto">
            <span class="material-icons-outlined">delete_forever</span>
          </button>
        </td>
      `;
      corpoCarrinho.appendChild(linha);
    });

    // Eventos dos botões
    document.querySelectorAll(".btn-adicionar-unidade").forEach((btn) => {
      btn.addEventListener("click", () => {
        alterarQuantidade(parseInt(btn.dataset.index), 1);
      });
    });

    document.querySelectorAll(".btn-remover-unidade").forEach((btn) => {
      btn.addEventListener("click", () => {
        alterarQuantidade(parseInt(btn.dataset.index), -1);
      });
    });

    document.querySelectorAll(".btn-excluir").forEach((btn) => {
      btn.addEventListener("click", () => {
        excluirProduto(parseInt(btn.dataset.index));
      });
    });
  }

  function alterarQuantidade(index, delta) {
    const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
    if (!carrinho[index]) return;

    carrinho[index].quantidade += delta;
    if (carrinho[index].quantidade < 1) {
      carrinho.splice(index, 1);
    }

    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    carregarCarrinho();
    atualizarResumo();
  }

  function excluirProduto(index) {
    const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
    if (!carrinho[index]) return;

    carrinho.splice(index, 1);
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    carregarCarrinho();
    atualizarResumo();
  }

  function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  function atualizarResumo() {
    const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    let subtotal = 0;
    let desconto = 0;

    carrinho.forEach((produto) => {
      subtotal += produto.preco * produto.quantidade;
      if (produto.quantidade > 2) {
        desconto += produto.preco * produto.quantidade * 0.1;
      }
    });

    const total = subtotal - desconto;

    document.getElementById("subtotal").innerText = formatarPreco(subtotal);
    document.getElementById("desconto").innerText = formatarPreco(desconto);
    document.getElementById("total").innerText = formatarPreco(total);

    botaoFinalizar.disabled = carrinho.length === 0;
  }

  // Evento de finalizar compra
  botaoFinalizar.addEventListener("click", () => {
    const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
    if (carrinho.length === 0) {
      alert("Seu carrinho está vazio!");
      return;
    }

    mensagemFinal.style.display = "block";
    localStorage.removeItem("carrinho");
    carregarCarrinho();
    atualizarResumo();
  });

  // Inicializar ao carregar
  carregarCarrinho();
  atualizarResumo();

  // Tornar funções disponíveis fora
  window.carregarCarrinho = carregarCarrinho;
  window.atualizarResumo = atualizarResumo;
});

window.toggleRelatorio = function () {
  const relatorio = document.getElementById("relatorio");
  if (relatorio.style.display === "none" || relatorio.style.display === "") {
    mostrarRelatorio();
    relatorio.style.display = "block";
  } else {
    relatorio.style.display = "none";
  }
};

window.mostrarRelatorio = function () {
  const relatorioBox = document.getElementById("relatorio");
  let texto = "=== Relatório do Sistema ===\n\n";

  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  texto += "👥 Usuários Cadastrados:\n";
  if (usuarios.length > 0) {
    usuarios.forEach((u, i) => {
      texto += `  ${i + 1}. Email: ${u.email}, Senha: ${u.senha}\n`;
    });
  } else {
    texto += "  Nenhum usuário cadastrado.\n";
  }

  texto += "\n🛒 Produtos no Carrinho:\n";
  const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  if (carrinho.length > 0) {
    let total = 0;
    carrinho.forEach((produto, i) => {
      const subtotal = produto.preco * produto.quantidade;
      total += subtotal;
      texto += `  ${i + 1}. ${produto.nome} - Qtd: ${produto.quantidade} - Preço: R$${produto.preco.toFixed(2)} - Subtotal: R$${subtotal.toFixed(2)}\n`;
    });
    texto += `\n  💰 Total do Carrinho: R$${total.toFixed(2)}\n`;
  } else {
    texto += "  O carrinho está vazio.\n";
  }

  texto += "\n📦 Outros dados no localStorage:\n";
  for (let i = 0; i < localStorage.length; i++) {
    const chave = localStorage.key(i);
    if (chave !== "usuarios" && chave !== "carrinho") {
      const valor = localStorage.getItem(chave);
      try {
        const obj = JSON.parse(valor);
        texto += `  ${chave}:\n${JSON.stringify(obj, null, 2)}\n\n`;
      } catch {
        texto += `  ${chave}: ${valor}\n`;
      }
    }
  }

  
  relatorioBox.textContent = texto;
};


