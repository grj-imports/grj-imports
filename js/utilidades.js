/* ============================================================
   UTILIDADES — funções compartilhadas pelos outros scripts
   Tudo fica dentro do objeto global GRJ.
   ============================================================ */
window.GRJ = {
  WHATSAPP: "5511999999999",
  DESCONTO_PIX: 0.05,
  FRETE_GRATIS: 299,

  formatarMoeda: function (valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  },

  // Evita que nomes de produtos quebrem o HTML ao entrar em innerHTML
  escapar: function (texto) {
    return String(texto)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  },

  // Aviso rápido na parte de baixo da tela
  toast: function (mensagem) {
    var el = document.querySelector(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = mensagem;
    el.classList.add("visivel");
    clearTimeout(GRJ._toastTimer);
    GRJ._toastTimer = setTimeout(function () {
      el.classList.remove("visivel");
    }, 2500);
  }
};
