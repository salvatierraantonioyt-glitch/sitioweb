// Data - lista de productos
const PRODUCTS = [
  // Frutas
  { id: "f1", name: "Manzana Roja", category: "frutas", price: 2.5, unit: "unidad", img: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=800&auto=format&fit=crop&q=60", desc: "Manzana fresca, crujiente y jugosa. Ideal para snack o ensaladas." },
  { id: "f2", name: "fresa", category: "frutas", price: 1.2, unit: "unidad", img: "https://tse4.mm.bing.net/th/id/OIP.JSC-abLl-eP6ibfuwmncAQHaF7?pid=Api&P=0&h=180", desc: "fresa madura, dulce y nutritivo." },
  { id: "f3", name: "platano", category: "frutas", price: 1.2, unit: "unidad", img: "https://tse1.mm.bing.net/th/id/OIP.pExgECwk6P32WStWhGHbLQHaE6?pid=Api&P=0&h=180", desc: "platano maduro, dulce y natural."},
  { id: "f4", name: "Mango", category: "frutas", price: 1.5, unit: "unidad", img: "https://tse2.mm.bing.net/th/id/OIP.KRQPq7n-GErvIhtoSjojYQAAAA?pid=Api&P=0&h=180", desc: "Mango maduro, es rico en vitaminas A y C." },
  

  // Verduras
  { id: "v1", name: "Lechuga", category: "verduras", price: 3.0, unit: "kg", img: "https://tse4.mm.bing.net/th/id/OIP.6DTKrHegMjF07Lwpy3hgAAHaE8?pid=Api&P=0&h=180", desc: "Lechuga verde, crocante, perfecta para ensaladas." },
  { id: "v2", name: "Zanahoria", category: "verduras", price: 4.2, unit: "kg", img: "https://tse1.mm.bing.net/th/id/OIP.xuovc7LzphOuaHfr8qNIJAHaEj?pid=Api&P=0&h=180", desc: "Zanahoria dulce y saludable." },
  { id: "v3", name: "Tomate", category: "verduras", price: 3.8, unit: "kg", img: "https://tse2.mm.bing.net/th/id/OIP.dwrqyxgrV3p49hvo_dZwpQHaEK?pid=Api&P=0&h=180", desc: "Tomate jugoso, ideal para salsas y ensaladas." },

  // Granos
  { id: "g1", name: "Arroz", category: "granos", price: 5.5, unit: "kg", img: "https://cdn2.telediario.mx/uploads/media/2021/03/29/trucos_con_arroz.jpg", desc: "Arroz blanco de buena calidad." },
  { id: "g2", name: "Lentejas", category: "granos", price: 6.0, unit: "kg", img: "https://thumbs.dreamstime.com/b/lentejas-en-la-bolsa-22316278.jpg", desc: "Lentejas nutritivas y ricas en proteínas." },
  { id: "g3", name: "Quinua", category: "granos", price: 10.0, unit: "kg", img: "https://thumbs.dreamstime.com/z/semilla-de-quinua-cruda-entera-sin-transformar-en-dis-madera-sobre-fondo-del-saco-237814688.jpg", desc: "Quinua orgánica, superalimento andino." }
];

// Elementos DOM
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const filterBtns = document.querySelectorAll(".filter-btn");
const yearSpan = document.getElementById("year");
const contactForm = document.getElementById("contactForm");
const contactFeedback = document.getElementById("contactFeedback");
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

// Modal
const modal = document.getElementById("productModal");
const modalClose = document.getElementById("modalClose");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalPrice = document.getElementById("modalPrice");
const modalDesc = document.getElementById("modalDesc");
const buyBtn = document.getElementById("buyBtn");

// Estado
let state = {
  q: "",
  category: "all",
};

// Renderiza los productos según estado
function renderProducts() {
  const q = state.q.trim().toLowerCase();
  let items = PRODUCTS.filter(p => (state.category === "all" || p.category === state.category));
  if (q) {
    items = items.filter(p => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
  }

  if (items.length === 0) {
    productGrid.innerHTML = `<div class="card"><p>No se encontraron productos.</p></div>`;
    return;
  }

  productGrid.innerHTML = items.map(p => `
    <article class="card" aria-labelledby="title-${p.id}">
      <img loading="lazy" src="${p.img}" alt="${p.name}">
      <div>
        <h4 id="title-${p.id}">${p.name}</h4>
        <p class="muted">${capitalize(p.category)} • ${p.unit}</p>
        <p class="price">S/ ${p.price.toFixed(2)}</p>
      </div>
      <div class="actions">
        <button class="btn" data-id="${p.id}" aria-label="Ver ${p.name}">Ver</button>
        <button class="btn" onclick="alert('Contacto simulado: por favor use el formulario de contacto')">Contactar</button>
      </div>
    </article>
  `).join("");
  // attach listeners to "Ver" buttons
  document.querySelectorAll('.card button[data-id]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = btn.getAttribute('data-id');
      openModal(id);
    });
  });
}

// Utils
function capitalize(s){ return s[0].toUpperCase() + s.slice(1); }

// Search handler
searchInput.addEventListener('input', e => {
  state.q = e.target.value;
  renderProducts();
});

// Filters
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed','false'); });
    btn.classList.add('active'); btn.setAttribute('aria-pressed','true');
    state.category = btn.dataset.cat;
    renderProducts();
  });
});

// Modal functions
function openModal(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  modalImage.src = product.img;
  modalImage.alt = product.name;
  modalTitle.textContent = product.name;
  modalCategory.textContent = capitalize(product.category);
  modalPrice.textContent = `S/ ${product.price.toFixed(2)} por ${product.unit}`;
  modalDesc.textContent = product.desc;
  buyBtn.onclick = () => {
    alert(`Contacto con vendedor (simulado) para: ${product.name}`);
  };
  modal.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
  modal.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
}
modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') closeModal();
});

// Contact form
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const form = new FormData(contactForm);
  const name = form.get('name').trim();
  const email = form.get('email').trim();
  const message = form.get('message').trim();
  if (!name || !email || !message) {
    contactFeedback.textContent = "Por favor completa todos los campos.";
    return;
  }
  // Simulamos envío
  contactFeedback.textContent = "Mensaje enviado. Nos comunicaremos pronto. (Simulado)";
  contactForm.reset();
  setTimeout(()=> contactFeedback.textContent = "", 6000);
});

// Nav toggle for mobile
navToggle.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  navMenu.style.display = expanded ? 'none' : 'flex';
});

// Init
(function init(){
  yearSpan.textContent = new Date().getFullYear();
  renderProducts();
})();