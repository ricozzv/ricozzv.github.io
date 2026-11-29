const secaoCalculadoras = document.getElementById("calculadoras");

if (secaoCalculadoras) {
  const linkInicio = document.querySelector('.nav a[href="index.html"]');
  const linkCalculadoras = document.querySelector('.nav a[href="#calculadoras"]');
  const alturaHeader = 120;

  function marcar(link, ativo) {
    if (ativo) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  }

  function atualizarMenu() {
    const naSecao = window.scrollY + alturaHeader >= secaoCalculadoras.offsetTop;
    marcar(linkCalculadoras, naSecao);
    marcar(linkInicio, !naSecao);
  }

  window.addEventListener("scroll", atualizarMenu, { passive: true });
  atualizarMenu();
}
