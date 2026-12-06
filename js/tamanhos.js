/* ============================================================
   TAMANHOS — seleção de tamanho nos cards de produto
   ============================================================ */
(function () {
  document.addEventListener("click", function (evento) {
    var botao = evento.target.closest(".tam");
    if (!botao) return;

    var grupo = botao.closest(".tamanhos");
    if (!grupo) return;

    grupo.querySelectorAll(".tam").forEach(function (outro) {
      outro.setAttribute("aria-pressed", "false");
    });
    botao.setAttribute("aria-pressed", "true");
    grupo.classList.remove("pedir");
  });
})();
