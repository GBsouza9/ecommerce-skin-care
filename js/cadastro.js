function cadastrar() {
  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("senha").value.trim();

  if (nome && email && senha) {
    const usuarioExistente = JSON.parse(localStorage.getItem("usuario"));

    if (usuarioExistente && usuarioExistente.email === email) {
      alert("Este e-mail já está cadastrado.");
    } else {
      const usuario = {
        nome: nome,
        email: email,
        senha: senha,
      };
      const novoUsuario = {
        email: document.getElementById("email").value.trim(),
        senha: document.getElementById("senha").value.trim(),
      };

      const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
      usuarios.push(novoUsuario);
      localStorage.setItem("usuarios", JSON.stringify(usuarios));
      alert("Cadastro realizado com sucesso!");

      alert("Cadastro bem-sucedido!");
      window.location.href = "login.html";
    }
  } else {
    alert("Por favor, preencha todos os campos!");
  }
}

function mostrarRelatorio() {
  const relatorioBox = document.getElementById("relatorio");
  let texto = "=== Relatório do Sistema ===\n\n";

  // Usuários cadastrados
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
      texto += `  ${i + 1}. ${produto.nome} - Qtd: ${
        produto.quantidade
      } - Preço: R$${produto.preco.toFixed(2)} - Subtotal: R$${subtotal.toFixed(
        2
      )}\n`;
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
  relatorioBox.style.display = "block";
}
