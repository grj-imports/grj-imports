/* ============================================================
   NEWSLETTER — formulário de e-mail da página inicial
   ============================================================ */
(function () {
  var form = document.querySelector(".newsletter-form");
  if (!form) return;

  form.addEventListener("submit", function (evento) {
    evento.preventDefault();
    GRJ.toast("Obrigado! Você vai receber nossas novidades.");
    form.reset();
  });
})();
