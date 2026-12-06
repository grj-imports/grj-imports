/* ============================================================
   BUSCA — barra de busca do topo
   - Nas páginas de produtos: filtra os cards da própria página.
   - Na página inicial: leva para novidades.html?busca=termo.
   ============================================================ */
(function () {
  var botao = document.querySelector(".btn-busca");
  var painel = document.getElementById("busca");
  if (!botao || !painel) return;

  var form = painel.querySelector("form");
  var campo = document.getElementById("campo-busca");
  var ehHome = document.body.dataset.pagina === "home";
  var produtos = Array.prototype.slice.call(document.querySelectorAll(".produto"));
  var aviso = null;

  function normalizar(texto) {
    return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function mostrarAviso(texto) {
    if (!aviso) {
      aviso = document.createElement("p");
      aviso.className = "vazio";
      var grade = document.querySelector(".grade-produtos");
      if (grade) grade.insertAdjacentElement("afterend", aviso);
    }
    if (aviso) {
      aviso.textContent = texto;
      aviso.hidden = !texto;
    }
  }

  function filtrar(termo) {
    var busca = normalizar(termo.trim());
    var encontrados = 0;

    produtos.forEach(function (produto) {
      var nome = normalizar(produto.dataset.nome || "");
      var visivel = busca === "" || nome.indexOf(busca) !== -1;
      produto.hidden = !visivel;
      if (visivel) encontrados++;
    });

    if (busca !== "" && encontrados === 0) {
      mostrarAviso("Nenhum produto encontrado para “" + termo.trim() + "”.");
    } else {
      mostrarAviso("");
    }
  }

  function abrir() {
    painel.hidden = false;
    campo.focus();
  }

  function fechar() {
    painel.hidden = true;
  }

  botao.addEventListener("click", function (evento) {
    evento.preventDefault();
    if (painel.hidden) abrir();
    else fechar();
  });

  form.addEventListener("submit", function (evento) {
    evento.preventDefault();
    var termo = campo.value;

    if (ehHome || produtos.length === 0) {
      if (termo.trim() !== "") {
        window.location.href = "novidades.html?busca=" + encodeURIComponent(termo.trim());
      }
      return;
    }
    filtrar(termo);
  });

  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && !painel.hidden) fechar();
  });

  // Chegou de outra página com ?busca=termo
  var termoUrl = new URLSearchParams(window.location.search).get("busca");
  if (termoUrl) {
    campo.value = termoUrl;
    painel.hidden = false;
    filtrar(termoUrl);
  }
})();
