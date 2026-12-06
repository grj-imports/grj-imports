/* ============================================================
   SACOLA — adicionar produtos, painel lateral e totais
   Os itens ficam salvos no navegador (localStorage), então a
   sacola continua igual ao trocar de página.
   Depende de: utilidades.js
   ============================================================ */
(function () {
  var CHAVE = "grj-sacola";
  var itens = carregar();

  /* ---------- armazenamento ---------- */
  function carregar() {
    try {
      var dados = JSON.parse(localStorage.getItem(CHAVE));
      return Array.isArray(dados) ? dados : [];
    } catch (erro) {
      return [];
    }
  }

  function salvar() {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(itens));
    } catch (erro) {
      /* sem armazenamento: a sacola vale só nesta página */
    }
  }

  /* ---------- painel (criado uma vez e reaproveitado) ---------- */
  var fundo = document.createElement("div");
  fundo.className = "sacola-fundo";
  fundo.hidden = true;
  fundo.innerHTML =
    '<aside class="sacola-painel" role="dialog" aria-modal="true" aria-label="Sacola de compras">' +
      '<div class="sacola-cabecalho">' +
        "<h2>Minha sacola</h2>" +
        '<button type="button" class="fechar-sacola btn-sem-estilo" aria-label="Fechar sacola">×</button>' +
      "</div>" +
      '<div class="sacola-conteudo"></div>' +
      '<div class="sacola-resumo" hidden></div>' +
    "</aside>";
  document.body.appendChild(fundo);

  var conteudo = fundo.querySelector(".sacola-conteudo");
  var resumo = fundo.querySelector(".sacola-resumo");
  var botaoFechar = fundo.querySelector(".fechar-sacola");
  var iconeSacola = document.querySelector(".icone-sacola");
  var contadores = document.querySelectorAll(".sacola-qtd");

  /* ---------- abrir / fechar ---------- */
  function abrir() {
    fundo.hidden = false;
    document.body.classList.add("sacola-aberta");
    botaoFechar.focus();
  }

  function fechar() {
    fundo.hidden = true;
    document.body.classList.remove("sacola-aberta");
    if (iconeSacola) iconeSacola.focus();
  }

  if (iconeSacola) {
    iconeSacola.addEventListener("click", function (evento) {
      evento.preventDefault();
      abrir();
    });
  }

  botaoFechar.addEventListener("click", fechar);

  fundo.addEventListener("click", function (evento) {
    if (evento.target === fundo) fechar();
  });

  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && !fundo.hidden) fechar();
  });

  /* ---------- cálculos ---------- */
  function totalItens() {
    return itens.reduce(function (soma, item) { return soma + item.qtd; }, 0);
  }

  function subtotal() {
    return itens.reduce(function (soma, item) { return soma + item.preco * item.qtd; }, 0);
  }

  /* ---------- desenho da tela ---------- */
  function atualizarContador() {
    var total = totalItens();
    contadores.forEach(function (el) {
      el.textContent = total;
      el.hidden = total === 0;
    });
  }

  function linhaItem(item, indice) {
    var imagem = item.imagem
      ? '<img src="' + GRJ.escapar(item.imagem) + '" alt="">'
      : "<div></div>";
    var tamanho = item.tamanho
      ? '<p class="sacola-item-info">Tamanho: ' + GRJ.escapar(item.tamanho) + "</p>"
      : "";

    return (
      '<div class="sacola-item">' +
        imagem +
        "<div>" +
          '<p class="sacola-item-nome">' + GRJ.escapar(item.nome) + "</p>" +
          tamanho +
          '<div class="sacola-controle">' +
            '<button type="button" class="qtd-btn btn-sem-estilo" data-acao="menos" data-indice="' + indice + '" aria-label="Diminuir quantidade">−</button>' +
            "<span>" + item.qtd + "</span>" +
            '<button type="button" class="qtd-btn btn-sem-estilo" data-acao="mais" data-indice="' + indice + '" aria-label="Aumentar quantidade">+</button>' +
            '<button type="button" class="remover-item btn-sem-estilo" data-acao="remover" data-indice="' + indice + '">Remover</button>' +
          "</div>" +
        "</div>" +
        '<p class="sacola-item-preco">' + GRJ.formatarMoeda(item.preco * item.qtd) + "</p>" +
      "</div>"
    );
  }

  function linkWhatsapp() {
    var linhas = itens.map(function (item) {
      var tam = item.tamanho ? " (tam. " + item.tamanho + ")" : "";
      return "• " + item.qtd + "x " + item.nome + tam;
    });
    var texto =
      "Olá! Quero finalizar meu pedido na GRJ Imports:\n" +
      linhas.join("\n") +
      "\nTotal: " + GRJ.formatarMoeda(subtotal());
    return "https://wa.me/" + GRJ.WHATSAPP + "?text=" + encodeURIComponent(texto);
  }

  function desenhar() {
    atualizarContador();

    if (itens.length === 0) {
      conteudo.innerHTML = '<p class="sacola-vazia">Sua sacola está vazia.</p>';
      resumo.hidden = true;
      return;
    }

    conteudo.innerHTML = itens.map(linhaItem).join("");

    var total = subtotal();
    var faltaFrete = GRJ.FRETE_GRATIS - total;
    var msgFrete = faltaFrete > 0
      ? "Faltam " + GRJ.formatarMoeda(faltaFrete) + " para frete grátis"
      : "Você ganhou frete grátis!";

    resumo.hidden = false;
    resumo.innerHTML =
      '<div class="sacola-linha sacola-total"><span>Total</span><span>' + GRJ.formatarMoeda(total) + "</span></div>" +
      '<p class="sacola-pix">' + GRJ.formatarMoeda(total * (1 - GRJ.DESCONTO_PIX)) + " no Pix (5% de desconto)</p>" +
      '<p class="sacola-frete">' + msgFrete + "</p>" +
      '<a class="btn" href="' + linkWhatsapp() + '" target="_blank" rel="noopener">Finalizar pelo WhatsApp</a>';
  }

  /* ---------- ações ---------- */
  function adicionar(nome, tamanho, preco, imagem) {
    var existente = itens.find(function (item) {
      return item.nome === nome && item.tamanho === tamanho;
    });

    if (existente) existente.qtd++;
    else itens.push({ nome: nome, tamanho: tamanho, preco: preco, qtd: 1, imagem: imagem });

    salvar();
    desenhar();
  }

  // Botão "Adicionar à sacola" dos cards
  document.addEventListener("click", function (evento) {
    var botao = evento.target.closest("[data-add]");
    if (!botao) return;

    var card = botao.closest(".produto");
    if (!card) return;

    var grupo = card.querySelector(".tamanhos");
    var tamanho = "";

    if (grupo) {
      var escolhido = grupo.querySelector('.tam[aria-pressed="true"]');
      if (!escolhido) {
        grupo.classList.add("pedir");
        GRJ.toast("Escolha um tamanho antes de adicionar.");
        return;
      }
      tamanho = escolhido.textContent.trim();
    }

    var foto = card.querySelector(".produto-foto img");
    adicionar(
      card.dataset.nome,
      tamanho,
      parseFloat(card.dataset.preco),
      foto ? foto.getAttribute("src") : ""
    );
    GRJ.toast("Adicionado à sacola: " + card.dataset.nome);
  });

  // Botões dentro do painel (+, −, remover)
  conteudo.addEventListener("click", function (evento) {
    var botao = evento.target.closest("[data-acao]");
    if (!botao) return;

    var indice = Number(botao.dataset.indice);
    var item = itens[indice];
    if (!item) return;

    if (botao.dataset.acao === "mais") item.qtd++;
    if (botao.dataset.acao === "menos") item.qtd--;
    if (botao.dataset.acao === "remover" || item.qtd <= 0) itens.splice(indice, 1);

    salvar();
    desenhar();
  });

  desenhar();
})();
