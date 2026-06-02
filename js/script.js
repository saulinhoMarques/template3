// Navbar com efeito ao rolar
const navbar = document.querySelector(".custom-navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Fechar menu mobile ao clicar em um link
const navLinks = document.querySelectorAll(".nav-link");
const navbarCollapse = document.querySelector(".navbar-collapse");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (navbarCollapse.classList.contains("show")) {
      const bsCollapse = new bootstrap.Collapse(navbarCollapse);
      bsCollapse.hide();
    }
  });
});

// Botão voltar ao topo
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    backToTop.classList.add("active");
  } else {
    backToTop.classList.remove("active");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// Formulário de orçamento via WhatsApp
const formOrcamento = document.getElementById("formOrcamento");

formOrcamento.addEventListener("submit", function (event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const telefone = document.getElementById("telefone").value.trim();
  const servico = document.getElementById("servico").value;
  const mensagem = document.getElementById("mensagem").value.trim();

  if (nome === "" || telefone === "" || servico === "" || mensagem === "") {
    alert("Por favor, preencha todos os campos antes de enviar.");
    return;
  }

  const numeroWhatsApp = "5511999999999";

  const texto = `
Olá! Gostaria de solicitar um orçamento.

Nome: ${nome}
WhatsApp: ${telefone}
Serviço desejado: ${servico}
Descrição: ${mensagem}
  `;

  const textoFormatado = encodeURIComponent(texto);

  const linkWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${textoFormatado}`;

  window.open(linkWhatsApp, "_blank");

  formOrcamento.reset();
});