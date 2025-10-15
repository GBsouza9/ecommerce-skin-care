function mostrarUsuario() {
  const nomeUsuarioSpan = document.getElementById("nomeUsuario");
  const botaoSair = document.getElementById("botaoSair");

  if (!nomeUsuarioSpan || !botaoSair) return;

  try {
    const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));

    if (usuarioLogado) {
      const nome = usuarioLogado.nome || (usuarioLogado.email ? usuarioLogado.email.split("@")[0] : "Usuário");
      nomeUsuarioSpan.textContent = nome;
      botaoSair.style.display = "inline-block";
    } else {
      nomeUsuarioSpan.textContent = "";
      botaoSair.style.display = "none";
    }

    botaoSair.addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.removeItem("usuarioLogado");
      window.location.href = "login.html";
    });

  } catch (error) {
    console.error("Erro ao mostrar usuário:", error);
    nomeUsuarioSpan.textContent = "";
    botaoSair.style.display = "none";
  }
}


window.addEventListener("DOMContentLoaded", mostrarUsuario);
