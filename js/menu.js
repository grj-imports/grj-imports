/* ============================================================
   MENU — abre e fecha o menu no celular
   ============================================================ */
(function () {
  var botao = document.querySelector(".menu-toggle");
  var menu = document.getElementById("menu-principal");
  if (!botao || !menu) return;

  botao.addEventListener("click", function () {
    var aberto = menu.classList.toggle("aberto");
    botao.setAttribute("aria-expanded", String(aberto));
    botao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });
})();
