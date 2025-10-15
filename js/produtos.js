document.addEventListener("DOMContentLoaded", () => {
  const botoesComprar = document.querySelectorAll(".btn-comprar");
  const botoesAdicionar = document.querySelectorAll(".btn-adicionarCarrinho");

  function adicionarProduto(nome, preco, quantidade = 1) {
    const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
    const index = carrinho.findIndex(p => p.nome === nome);

    if (index > -1) {
      carrinho[index].quantidade += quantidade;
    } else {
      carrinho.push({ nome, preco, quantidade });
    }

    localStorage.setItem("carrinho", JSON.stringify(carrinho));
  }

  botoesComprar.forEach(botao => {
    botao.addEventListener("click", () => {
      const produtoEl = botao.closest(".produto");
      const nome = produtoEl.querySelector("h3").innerText;
      const precoTexto = produtoEl.querySelector("strong").innerText;
      const preco = parseFloat(precoTexto.replace("R$", "").replace(",", "."));
      adicionarProduto(nome, preco, 1);

      // Redireciona para o carrinho
      window.location.href = "carrinho.html";
    });
  });

  botoesAdicionar.forEach(botao => {
    botao.addEventListener("click", () => {
      const produtoEl = botao.closest(".produto");
      const nome = produtoEl.querySelector("h3").innerText;
      const precoTexto = produtoEl.querySelector("strong").innerText;
      const preco = parseFloat(precoTexto.replace("R$", "").replace(",", "."));
      adicionarProduto(nome, preco, 1);

      alert("Produto adicionado ao carrinho!");
    });
  });
});


// filtro de produtos por categoria
const botoesFiltro = document.querySelectorAll(".filtro-btn");
const produtos = document.querySelectorAll(".produto");

// array categorias ativas no filtro
let categoriasSelecionadas = [];

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    const categoria = botao.getAttribute("data-categoria");

    // se clicar no botão 'tudo', limpa os filtros
    if (categoria === "tudo") {
      categoriasSelecionadas = [];
      botoesFiltro.forEach((btn) => btn.classList.remove("ativo"));
      botao.classList.add("ativo");
    } else {
      // ao selecionar alguma categoria, desmarca o "tudo"
      const botaoTudo = document.querySelector(
        '.filtro-btn[data-categoria="tudo"]'
      );
      if (botaoTudo) botaoTudo.classList.remove("ativo");

      // categoria já selecionada, remove
      if (categoriasSelecionadas.includes(categoria)) {
        categoriasSelecionadas = categoriasSelecionadas.filter(
          (cat) => cat !== categoria
        );
        botao.classList.remove("ativo");
      } else {
        categoriasSelecionadas.push(categoria);
        botao.classList.add("ativo");
      }
    }

    // mostra ou esconde produtos
    produtos.forEach((produto) => {
      const categoriaProduto = produto.getAttribute("data-categoria");

      // mostra todos se nenhuma categoria selecionada
      if (categoriasSelecionadas.length === 0) {
        produto.style.display = "flex";
      } else {
        // mostra categoria já selecionada
        if (categoriasSelecionadas.includes(categoriaProduto)) {
          produto.style.display = "flex";
        } else {
          produto.style.display = "none";
        }
      }
    });
  });
});
