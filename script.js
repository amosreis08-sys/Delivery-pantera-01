const ADMIN_PASS = 'pantera2024';
let adminLogged = false;
let waNumber = '5592933230072';

const CAT_LABELS = {
  destaques: '⭐ Destaques',
  refeicoes: '🍽️ Refeições',
  bebidas: '🥤 Bebidas',
  combos: '🎁 Combos',
  pizzas: '🍕 Pizzas + Refri',
  refrigerantes: '🥤 Refrigerantes',
  sanduiches: '🥪 Sanduíches'
};

/* ── STORAGE ── */
function safeGet(key) {
  try { return localStorage.getItem(key); } catch(e) { return null; }
}
function safeSet(key, val) {
  try { localStorage.setItem(key, val); } catch(e) {}
}
function loadProducts() {
  try {
    const saved = safeGet('pantera_products');
    return saved ? JSON.parse(saved) : null;
  } catch(e) { return null; }
}
function saveProducts(products) {
  try { safeSet('pantera_products', JSON.stringify(products)); } catch(e) {}
}
function loadConfig() {
  try {
    const saved = safeGet('pantera_config');
    if(saved) { const c = JSON.parse(saved); waNumber = c.wa || waNumber; }
  } catch(e) {}
}

/* ── DEFAULT PRODUCTS (built-in menu) ── */
const DEFAULT_PRODUCTS = [
  {cat:'destaques', name:'Bife acebolado', desc:'Arroz, carne, batata frita, farofa e salada', price:35, oldPrice:50, serves:'1', badge:'OFERTA', emoji:'🥩'},
  {cat:'destaques', name:'Bife a cavalo', desc:'Carne, ovos frito, arroz, farofa, batata frita, batatoneze', price:35, oldPrice:50, serves:'1', badge:'OFERTA', emoji:'🍳'},
  {cat:'refeicoes', name:'Isca de carne com fritas', desc:'Arroz, carne, batata frita, farofa e salada', price:30, oldPrice:35, serves:'1', badge:'', emoji:'🥩'},
  {cat:'refeicoes', name:'Bife a cavalo', desc:'Carne, ovos frito, arroz, farofa, batata frita, salada', price:35, oldPrice:50, serves:'1', badge:'OFERTA', emoji:'🍳'},
  {cat:'refeicoes', name:'Bife acebolado', desc:'Arroz, carne, batata frita, farofa e salada', price:35, oldPrice:50, serves:'1', badge:'OFERTA', emoji:'🥩'},
  {cat:'refeicoes', name:'Calabresa mixta com carne', desc:'Arroz, carne, calabresa, batata frita, farofa, salada', price:30, oldPrice:35, serves:'1', badge:'', emoji:'🌭'},
  {cat:'refeicoes', name:'Carne moída e macarrão alho e óleo', desc:'Carne moída e macarrão alho e óleo, sabor caseiro', price:28, oldPrice:0, serves:'', badge:'', emoji:'🍝'},
  {cat:'refeicoes', name:'Carne moída moda caseira com arroz', desc:'Carne moída com arroz, preparada com a moda caseira', price:25.99, oldPrice:0, serves:'', badge:'', emoji:'🍚'},
  {cat:'refeicoes', name:'Frango frito', desc:'Frango frito, arroz, batata frita, farofa e salada', price:32, oldPrice:0, serves:'1', badge:'', emoji:'🍗'},
  {cat:'refeicoes', name:'Isca de carne com calabresa acebolada', desc:'Arroz, carne, calabresa, batata frita, farofa e salada', price:29, oldPrice:35, serves:'1', badge:'', emoji:'🥩'},
  {cat:'refeicoes', name:'Calabresa acebolado saboroso', desc:'Deliciosa calabresa acebolada com arroz branco, 1 ovo frito e farofa crocante', price:28, oldPrice:0, serves:'', badge:'', emoji:'🌭'},
  {cat:'refeicoes', name:'Combo 1: Promoção 2 Refeições Calabresa', desc:'Calabresa Acebolada com Ovo Frito', price:45, oldPrice:0, serves:'', badge:'', emoji:'🌭'},
  {cat:'bebidas', name:'Suco de goiaba 1l', desc:'', price:22, oldPrice:0, serves:'', badge:'', emoji:'🍹'},
  {cat:'bebidas', name:'Suco de maracujá 500ml', desc:'500 ml', price:17, oldPrice:0, serves:'', badge:'', emoji:'🍹'},
  {cat:'bebidas', name:'Suco de maracujá 1l', desc:'', price:25, oldPrice:0, serves:'', badge:'', emoji:'🍹'},
  {cat:'combos', name:'Combo trio', desc:'1x salada, 1 coca lata, 1 pequena porção de frita', price:30, oldPrice:35, serves:'1', badge:'', emoji:'🍔'},
  {cat:'combos', name:'Combo sensação', desc:'4 Kikão com molho, salsicha, batata palha', price:35, oldPrice:40, serves:'4', badge:'', emoji:'🌭'},
  {cat:'combos', name:'Combo solteirão', desc:'Pão bola, carne de hambúrguer, ovo, queijo, presunto, tomate e alface', price:30, oldPrice:35, serves:'1', badge:'', emoji:'🍔'},
  {cat:'combos', name:'Combo clássico', desc:'3x salada, batata frita, 1 refri 1,5', price:50, oldPrice:0, serves:'', badge:'', emoji:'🍔'},
  {cat:'combos', name:'Combo família', desc:'2x salada, 2 kikão, 1 porção de batata frita', price:45, oldPrice:0, serves:'', badge:'', emoji:'🍔'},
  {cat:'combos', name:'Combo família com calabresa', desc:'2x salada, 2 kikão, calabresa frita, 1 porção de batata frita', price:55, oldPrice:0, serves:'', badge:'', emoji:'🍔'},
  {cat:'combos', name:'Combo casal', desc:'2 xalada, 1 coca 1 litro ou refrigerante 1,5', price:45, oldPrice:0, serves:'', badge:'', emoji:'🍔'},
  {cat:'pizzas', name:'Pizzas + Refri GRANDE (8 pedaços)', desc:'8 pedaços + refrigerante incluso', price:45, oldPrice:0, serves:'', badge:'', emoji:'🍕'},
  {cat:'refrigerantes', name:'Coca 1 litro', desc:'', price:10, oldPrice:0, serves:'', badge:'', emoji:'🥤'},
  {cat:'refrigerantes', name:'Coca lata', desc:'', price:12, oldPrice:0, serves:'', badge:'', emoji:'🥫'},
  {cat:'refrigerantes', name:'Pepsi', desc:'', price:12, oldPrice:0, serves:'', badge:'', emoji:'🥫'},
  {cat:'refrigerantes', name:'Fanta laranja lata', desc:'', price:10, oldPrice:0, serves:'', badge:'', emoji:'🥫'},
  {cat:'refrigerantes', name:'Magistral 1,5', desc:'', price:10, oldPrice:0, serves:'2', badge:'', emoji:'🥤'},
  {cat:'refrigerantes', name:'Real Goold 2 litros', desc:'', price:15, oldPrice:0, serves:'4', badge:'', emoji:'🥤'},
  {cat:'sanduiches', name:'X salada', desc:'Pão bola, ovo, presunto, queijo, verduras', price:10, oldPrice:0, serves:'', badge:'', emoji:'🍔'},
  {cat:'sanduiches', name:'X calabresa', desc:'Pão bola, calabresa, ovo, presunto, queijo, verdura', price:12, oldPrice:0, serves:'', badge:'', emoji:'🍔'},
  {cat:'sanduiches', name:'X salsicha', desc:'Pão bola, salsicha, presunto, queijo, ovo, verdura', price:11, oldPrice:0, serves:'', badge:'', emoji:'🍔'},
  {cat:'sanduiches', name:'X bacon', desc:'Pão bola, bacon, carne de hamburgue, presunto, queijo, ovo, verdura', price:14, oldPrice:0, serves:'', badge:'', emoji:'🍔'},
  {cat:'sanduiches', name:'X salada especial', desc:'Pão bola, 2 carne de hambúrguer, presunto, queijo, verdura', price:13, oldPrice:0, serves:'', badge:'', emoji:'🍔'},
  {cat:'sanduiches', name:'Kikao tradicional', desc:'Pão, molho, salsicha, ketchup, maionese, batata palha', price:8, oldPrice:0, serves:'', badge:'', emoji:'🌭'},
  {cat:'sanduiches', name:'Kikao especial', desc:'Pão, molho, salsicha, queijo mussarela, ketchup, maionese, batata palha', price:12, oldPrice:0, serves:'', badge:'', emoji:'🌭'},
];

let products = loadProducts() || JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));

/* ── RENDER MENU ── */
function renderMenu() {
  const cats = ['destaques','refeicoes','bebidas','combos','pizzas','refrigerantes','sanduiches'];
  cats.forEach(function(cat) {
    var grid = document.querySelector('#sec-' + cat + ' .cards-grid');
    if (!grid) return;
    var items = products.filter(function(p) { return p.cat === cat; });
    // count
    const countEl = document.querySelector('#sec-' + cat + ' .section-count');
    if (countEl) countEl.textContent = items.length + ' ' + (items.length === 1 ? 'item disponível' : 'itens disponíveis');
    grid.innerHTML = items.map(function(p) {
      const realIdx = products.indexOf(p);
      return `
        <div class="card">
          <div class="card-img">
            ${p.badge ? '<span class="badge-oferta">' + p.badge + '</span>' : ''}
            ${p.emoji || '🍽️'}
          </div>
          <div class="card-body">
            <div class="card-name">${p.name}</div>
            ${p.desc ? '<div class="card-desc">' + p.desc + '</div>' : ''}
            ${p.serves ? '<div class="card-serves">' + (p.serves==='1'?'👤':'👥') + ' Serve ' + p.serves + ' pessoa' + (p.serves==='1'?'':'s') + '</div>' : ''}
            <div class="card-price-row">
              <span class="price-current">R$ ${Number(p.price).toFixed(2).replace('.',',')}</span>
              ${p.oldPrice ? '<span class="price-old">R$ ' + Number(p.oldPrice).toFixed(2).replace('.',',') + '</span>' : ''}
            </div>
          </div>
        </div>`;
    }).join('');
  });
}

/* ── RENDER ADMIN LIST ── */
function renderAdminList() {
  const filter = document.getElementById('filterCat').value;
  const list = document.getElementById('adminProductList');
  var items = filter === 'all' ? products : products.filter(function(p) { return p.cat === filter; });
  if (items.length === 0) {
    list.innerHTML = '<div class="adm-empty">Nenhum produto nesta categoria.</div>';
    return;
  }
  list.innerHTML = items.map(function(p) {
    const idx = products.indexOf(p);
    return `
      <div class="adm-product-item">
        <div class="adm-product-info">
          <div class="adm-product-name">${p.emoji || ''} ${p.name}</div>
          <div class="adm-product-meta">${CAT_LABELS[p.cat]} • R$ ${Number(p.price).toFixed(2).replace('.',',')}</div>
        </div>
        <div class="adm-product-btns">
          <button class="adm-edit-btn" onclick="editProduct(${idx})">✏️ Editar</button>
          <button class="adm-del-btn" onclick="deleteProduct(${idx})">🗑️</button>
        </div>
      </div>`;
  }).join('');
}

/* ── SAVE PRODUCT ── */
function saveProduct() {
  const name = document.getElementById('pName').value.trim();
  const price = parseFloat(document.getElementById('pPrice').value);
  if (!name) { alert('⚠️ Digite o nome do produto.'); return; }
  if (isNaN(price) || price <= 0) { alert('⚠️ Digite um preço válido.'); return; }

  const product = {
    cat: document.getElementById('pCat').value,
    name,
    desc: document.getElementById('pDesc').value.trim(),
    price,
    oldPrice: parseFloat(document.getElementById('pOldPrice').value) || 0,
    serves: document.getElementById('pServes').value,
    badge: document.getElementById('pBadge').value,
    emoji: document.getElementById('pEmoji').value.trim() || '🍽️'
  };

  const editIdx = document.getElementById('editIndex').value;
  if (editIdx !== '') {
    products[parseInt(editIdx)] = product;
  } else {
    products.push(product);
  }

  saveProducts(products);
  renderMenu();
  renderAdminList();
  clearForm();
  alert('✅ Produto salvo!');
}

/* ── EDIT PRODUCT ── */
function editProduct(idx) {
  const p = products[idx];
  document.getElementById('editIndex').value = idx;
  document.getElementById('pCat').value = p.cat;
  document.getElementById('pName').value = p.name;
  document.getElementById('pDesc').value = p.desc || '';
  document.getElementById('pPrice').value = p.price;
  document.getElementById('pOldPrice').value = p.oldPrice || '';
  document.getElementById('pServes').value = p.serves || '';
  document.getElementById('pBadge').value = p.badge || '';
  document.getElementById('pEmoji').value = p.emoji || '';
  document.getElementById('formTitle').textContent = '✏️ Editando: ' + p.name;
  document.getElementById('cancelEditBtn').style.display = 'block';
  document.getElementById('sec-admin-panel').scrollIntoView({behavior:'smooth'});
}

/* ── DELETE PRODUCT ── */
function deleteProduct(idx) {
  if (!confirm('Tem certeza que deseja excluir "' + products[idx].name + '"?')) return;
  products.splice(idx, 1);
  saveProducts(products);
  renderMenu();
  renderAdminList();
}

/* ── CANCEL EDIT ── */
function cancelEdit() {
  clearForm();
}
function clearForm() {
  document.getElementById('editIndex').value = '';
  document.getElementById('pCat').value = 'destaques';
  document.getElementById('pName').value = '';
  document.getElementById('pDesc').value = '';
  document.getElementById('pPrice').value = '';
  document.getElementById('pOldPrice').value = '';
  document.getElementById('pServes').value = '';
  document.getElementById('pBadge').value = '';
  document.getElementById('pEmoji').value = '';
  document.getElementById('formTitle').textContent = '➕ Adicionar produto';
  document.getElementById('cancelEditBtn').style.display = 'none';
}

/* ── WA FAB ── */
function updateWaFab() {
  const fab = document.getElementById('waFab');
  if (fab) fab.href = 'https://wa.me/' + waNumber;
}

/* ── TABS ── */
function showTab(id, btn) {
  try {
    if (id === 'admin-panel') {
      if (!adminLogged) { openAdmin(); return; }
      renderAdminList();
    }
    document.querySelectorAll('.section').forEach(function(s) { s.classList.remove('active'); });
    document.querySelectorAll('.tab-btn').forEach(function(b) { b.classList.remove('active'); });
    var sec = document.getElementById('sec-' + id);
    if (sec) sec.classList.add('active');
    if (btn) btn.classList.add('active');
    window.scrollTo(0, 0);
  } catch(e) { console.log('showTab error:', e); }
}

/* ── CONFIG ── */
function saveConfig() {
  const wa = document.getElementById('waNumber').value.trim();
  const min = document.getElementById('minOrder').value.trim();
  if (wa) { waNumber = wa; updateWaFab(); }
  try { safeSet('pantera_config', JSON.stringify({wa, min})); } catch(e) {}
  alert('✅ Configurações salvas!');
}

/* ── ADMIN AUTH ── */
function openAdmin() { document.getElementById('adminModal').classList.add('open'); setTimeout(()=>document.getElementById('adminPass').focus(),100); }
function closeAdmin() { document.getElementById('adminModal').classList.remove('open'); document.getElementById('adminPass').value=''; document.getElementById('adminError').style.display='none'; }
function checkAdmin() {
  if (document.getElementById('adminPass').value === ADMIN_PASS) {
    adminLogged = true;
    closeAdmin();
    document.querySelector('.admin-section').style.display = 'flex';
    document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
    document.getElementById('sec-admin-panel').classList.add('active');
    renderAdminList();
    try {
      const saved = safeGet('pantera_config');
      if(saved){ const c = JSON.parse(saved); document.getElementById('waNumber').value = c.wa||''; document.getElementById('minOrder').value = c.min||''; }
    } catch(e){}
  } else {
    document.getElementById('adminError').style.display = 'block';
  }
}
function logout() {
  adminLogged = false;
  document.querySelector('.admin-section').style.display = 'none';
  showTab('sanduiches', document.querySelector('.tab-btn'));
}

/* ── INIT ── */
loadConfig();
updateWaFab();
renderMenu();