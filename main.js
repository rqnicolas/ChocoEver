// ======================================
// CONFIGURAÇÕES
// ======================================
const WHATSAPP_DEV = "5511989743812";   // rqnicolas
const WHATSAPP_LOJA = "5511982491857";  // loja

// Coordenadas da loja (Suzano)
const LOJA_COORDS = { lat: -23.5470978, lng: -46.2990535 };
const LOJA_NOME = "ChocoEver";

// ======================================
// PRODUTOS
// ======================================
const produtos = {
  cookies: [
    { nome: "Cookie KitKat", preco: 15.50, img: "img/cookie_kit_kat.jpeg", tag: "Artesanal" },
    { nome: "Cookie Smor's", preco: 16.50, img: "img/cookie_smors.jpeg", tag: "Mais pedido" },
    { nome: "Cookie Nutella", preco: 14.90, img: "img/cookie_nutella.jpeg", tag: "Clássico" },
    { nome: "Cookie Red Velvet", preco: 15.50, img: "img/cookie_redvelvet.jpeg", tag: "Especial" },
    { nome: "Cookie Black Galak", preco: 15.50, img: "img/cookie_black_galak.jpeg", tag: "Premium" }
  ],

  brownies: [
    { nome: "Brownie Supremo Ninho c/ Nutella", preco: 24.90, img: "img/supremo_ninho_nutella.jpeg", tag: "Destaque" },
    { nome: "Brownie Paçoca", preco: 16.50, img: "img/brownie_pacoca.jpeg", tag: "Queridinho" },
    { nome: "Brownie KitKat", preco: 17.00, img: "img/brownie_kitkat.jpeg", tag: "Top" },
    { nome: "Brownie Ninho c/ Nutella", preco: 17.00, img: "img/brownie_ninho_nutella.jpeg", tag: "Clássico" },
    { nome: "Brownie Óreo", preco: 16.50, img: "img/brownie_oreo.jpeg", tag: "Especial" }
  ],

  salgados: [
    { nome: "Super Coxinha Calabresa", preco: 16.50, img: "img/super_coxinha_calabresa.jpeg", tag: "Salgado" },
    { nome: "Super Coxinha Frango", preco: 16.50, img: "img/super_coxinha_frango.jpeg", tag: "Salgado" }
  ],

  bebidas: [
    { nome: "Coca-Cola 350ml", preco: 6.00, img: "img/coca_lata.jpg", tag: "Gelada" },
    { nome: "Água sem gás 500ml", preco: 4.00, img: "img/agua_500.jpg", tag: "Leve" },
    { nome: "Del Valle Uva 290ml", preco: 6.00, img: "img/del_valle.jpg", tag: "Suco" },
    { nome: "Del Valle Manga 290ml", preco: 6.00, img: "img/del_vale_manga.webp", tag: "Suco" }
  ]
};

// ======================================
// CARRINHO (CRUD)
// ======================================
let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

function salvarCarrinho() {
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

function fmt(valor) {
  return valor.toFixed(2).replace(".", ",");
}

function escapeAspas(texto) {
  return String(texto).replace(/'/g, "\\'");
}

function adicionarCarrinho(nome, preco) {
  const item = carrinho.find(i => i.nome === nome);

  if (item) item.qtd++;
  else carrinho.push({ nome, preco, qtd: 1 });

  salvarCarrinho();
  atualizarContador();
  abrirCarrinho();
}

function diminuirQtd(index) {
  carrinho[index].qtd--;
  if (carrinho[index].qtd <= 0) carrinho.splice(index, 1);

  salvarCarrinho();
  atualizarContador();
  atualizarCarrinhoModal();
}

function aumentarQtd(index) {
  carrinho[index].qtd++;
  salvarCarrinho();
  atualizarContador();
  atualizarCarrinhoModal();
}

function removerItem(index) {
  carrinho.splice(index, 1);
  salvarCarrinho();
  atualizarContador();
  atualizarCarrinhoModal();
}

function atualizarContador() {
  const el = document.getElementById("contador");
  if (!el) return;

  const total = carrinho.reduce((acc, item) => acc + item.qtd, 0);
  el.innerText = total;
}

// ======================================
// RENDERIZAÇÃO
// ======================================
function renderCategoria(listaId, itens) {
  const lista = document.getElementById(listaId);
  if (!lista) return;

  lista.innerHTML = "";

  itens.forEach((p) => {
    const col = document.createElement("div");
    col.className = "col-12 col-sm-6 col-lg-4 mb-4";

    col.innerHTML = `
      <div class="card h-100">
        <img src="${p.img}" class="card-img-top" alt="${p.nome}" loading="lazy">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${p.nome}</h5>

          <div class="price-row">
            <span class="price">R$ ${fmt(p.preco)}</span>
            <span class="tag">${p.tag || "ChocoEver"}</span>
          </div>

          <button class="btn btn-add mt-auto w-100"
            onclick="adicionarCarrinho('${escapeAspas(p.nome)}', ${p.preco})">
            Adicionar ao carrinho
          </button>
        </div>
      </div>
    `;

    lista.appendChild(col);
  });
}

function renderTudo() {
  renderCategoria("listaSalgados", produtos.salgados);
  renderCategoria("listaCookies", produtos.cookies);
  renderCategoria("listaBrownies", produtos.brownies);
  renderCategoria("listaBebidas", produtos.bebidas);
}

// ======================================
// MODAL
// ======================================
function abrirCarrinho() {
  atualizarCarrinhoModal();
  const modalEl = document.getElementById("modalCarrinho");
  const modal = new bootstrap.Modal(modalEl);
  modal.show();
}

function atualizarCarrinhoModal() {
  const lista = document.getElementById("listaCarrinho");
  const totalEl = document.getElementById("total");
  if (!lista || !totalEl) return;

  if (carrinho.length === 0) {
    lista.innerHTML = "<p>Carrinho vazio.</p>";
    totalEl.innerText = "Total: R$ 0,00";
    return;
  }

  let total = 0;
  let html = "";

  carrinho.forEach((item, index) => {
    total += item.preco * item.qtd;

    html += `
      <div class="carrinho-item">
        <div>
          <strong>${item.nome}</strong><br>
          <small>R$ ${fmt(item.preco)} cada</small>
        </div>

        <div class="carrinho-acoes d-flex align-items-center gap-2">
          <button class="btn btn-sm btn-outline-dark" onclick="diminuirQtd(${index})">-</button>
          <span><strong>${item.qtd}</strong></span>
          <button class="btn btn-sm btn-outline-dark" onclick="aumentarQtd(${index})">+</button>
          <button class="btn btn-sm btn-danger" onclick="removerItem(${index})">X</button>
        </div>
      </div>
    `;
  });

  lista.innerHTML = html;
  totalEl.innerText = "Total: R$ " + fmt(total);
}

// ======================================
// WHATSAPP
// ======================================
function finalizarPedido() {
  if (carrinho.length === 0) {
    alert("Carrinho vazio!");
    return;
  }

  let msg = "Olá, gostaria de encomendar:\n";
  carrinho.forEach(item => {
    msg += `- ${item.qtd}x ${item.nome}\n`;
  });

  const entrega = document.getElementById("entrega").value;
  msg += `\nForma de entrega: ${entrega}`;

  const texto = encodeURIComponent(msg);
  window.open(`https://wa.me/${WHATSAPP_LOJA}?text=${texto}`, "_blank");
}

function abrirWhatsAppDev() {
  const texto = encodeURIComponent("Olá Nicolas! Vim pelo site da ChocoEver 😊");
  window.open(`https://wa.me/${WHATSAPP_DEV}?text=${texto}`, "_blank");
}

// ======================================
// MAPA (Leaflet + OpenStreetMap)
// ======================================
let leafletMap = null;
let leafletMarker = null;

function initLeafletMap() {
  const mapEl = document.getElementById("map");
  if (!mapEl) return;

  const lat = LOJA_COORDS.lat;
  const lng = LOJA_COORDS.lng;

  if (!leafletMap) {
    leafletMap = L.map("map", {
      zoomControl: true,
      scrollWheelZoom: true
    }).setView([lat, lng], 16);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(leafletMap);

    leafletMarker = L.marker([lat, lng]).addTo(leafletMap)
      .bindPopup(`<b>${LOJA_NOME}</b><br>Estamos aqui!`)
      .openPopup();
  } else {
    leafletMap.setView([lat, lng], 16);
    if (leafletMarker) leafletMarker.setLatLng([lat, lng]);
  }

  // MUITO IMPORTANTE: como o mapa fica dentro do modal, ele precisa recalcular o tamanho depois que abrir
  setTimeout(() => {
    leafletMap.invalidateSize();
  }, 200);
}

// Quando o modal abrir (já renderizado), inicia o mapa
document.addEventListener("DOMContentLoaded", () => {
  const modalEl = document.getElementById("modalCarrinho");
  if (modalEl) {
    modalEl.addEventListener("shown.bs.modal", () => {
      initLeafletMap();
    });
  }
});

// ======================================
// INIT
// ======================================
renderTudo();
atualizarContador();