// Garment-Matched Lookbook Image Renderer
function renderModelPhoto(item) {
  return `
    <div class="real-photo-wrap" style="background:${item.bg};">
      <img
        src="${item.image}"
        alt="${item.title}"
        loading="lazy"
      />
    </div>
  `;
}

let catalog = [
  {
    sku: 'K104',
    title: 'Navy Straight-Cut Kurta',
    cut: 'Straight-cut kurta',
    color: 'Navy',
    neckline: 'Mandarin notch',
    sleeve: '3/4th sleeves',
    fabric: 'Cotton blend',
    price: 2190,
    stocks: { S: 2, M: 3, L: 1 },
    confidence: { cut: 97, neckline: 94, color: 99 },
    bg: '#efe9df',
    image: './images/01_navy_straight_cut_kurta.png'
  },
  {
    sku: 'K209',
    title: 'Emerald Straight-Cut Kurta',
    cut: 'Straight-cut kurta',
    color: 'Emerald',
    neckline: 'Keyhole V-neck',
    sleeve: '3/4th sleeves',
    fabric: 'Pure cotton',
    price: 2350,
    stocks: { S: 3, M: 4, L: 2 },
    confidence: { cut: 96, neckline: 92, color: 98 },
    bg: '#e5eae3',
    image: './images/02_emerald_straight_cut_kurta.png'
  },
  {
    sku: 'T312',
    title: 'Sand A-Line Linen Tunic',
    cut: 'A-line tunic',
    color: 'Sand',
    neckline: 'Band collar',
    sleeve: 'Roll-up sleeves',
    fabric: 'Linen blend',
    price: 1890,
    stocks: { S: 1, M: 2, L: 5 },
    confidence: { cut: 95, neckline: 91, color: 96 },
    bg: '#efe9df',
    image: './images/03_sand_a_line_linen_tunic.png'
  },
  {
    sku: 'K405',
    title: 'Maroon Anarkali Festive Kurta',
    cut: 'Anarkali kurta',
    color: 'Maroon',
    neckline: 'Sweetheart notch',
    sleeve: 'Full sleeves',
    fabric: 'Chanderi silk',
    price: 3290,
    stocks: { S: 2, M: 3, L: 2 },
    confidence: { cut: 98, neckline: 95, color: 97 },
    bg: '#efe4e2',
    image: './images/04_maroon_anarkali_festive_kurta.png'
  },
  {
    sku: 'K118',
    title: 'Indigo Straight-Cut Work Kurta',
    cut: 'Straight-cut kurta',
    color: 'Indigo',
    neckline: 'Split round neck',
    sleeve: '3/4th sleeves',
    fabric: 'Pure cotton',
    price: 2050,
    stocks: { S: 4, M: 2, L: 3 },
    confidence: { cut: 95, neckline: 93, color: 97 },
    bg: '#e5e8ef',
    image: './images/05_indigo_straight_cut_work_kurta.png'
  },
  {
    sku: 'T510',
    title: 'Terracotta A-Line Everyday Tunic',
    cut: 'A-line tunic',
    color: 'Terracotta',
    neckline: 'Notch collar',
    sleeve: '3/4th sleeves',
    fabric: 'Cotton blend',
    price: 1750,
    stocks: { S: 3, M: 4, L: 2 },
    confidence: { cut: 94, neckline: 90, color: 98 },
    bg: '#f0e5de',
    image: './images/06_terracotta_a_line_everyday_tunic.png'
  }
];

let selectedMerchantSku = 'K104';
let selectedReferenceSku = 'K104';
let currentStage = 'ingest';
let queryCounter = 0;
let bag = [];

// Navigation Tab Switcher (Separate Single Views)
document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

function switchTab(tabId) {
  document.querySelectorAll('.nav-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.tab === tabId);
  });
  document.querySelectorAll('.tab-view').forEach((view) => {
    view.classList.toggle('active', view.id === `view-${tabId}`);
  });

  const labels = {
    overview: 'Overview',
    merchant: 'Merchant Studio',
    storefront: 'Shopper Storefront',
    architecture: 'How It Works',
    telemetry: 'Impact & Telemetry'
  };
  document.getElementById('strip-view-name').textContent = labels[tabId] || 'Overview';

  if (tabId === 'storefront') runStorefrontSearch();
  if (tabId === 'architecture') renderArchitectureInspector();
  if (tabId === 'telemetry') updateTelemetry();
}

// Overview Comparison Toggle
function setCompareMode(mode) {
  document.getElementById('cmp-after-btn').classList.toggle('active', mode === 'after');
  document.getElementById('cmp-before-btn').classList.toggle('active', mode === 'before');

  const body = document.getElementById('compare-body');
  if (mode === 'after') {
    body.innerHTML = `
      <ul>
        <li>✅ <strong>9-second onboarding:</strong> AI drafts cut, neckline &amp; color from supplier image K104.</li>
        <li>✅ <strong>Stock-first SQL filtering:</strong> Blocks out-of-size clicks before visual ranking.</li>
        <li>✅ <strong>Grounded explanations:</strong> Every match cites merchant-verified fabric &amp; cut.</li>
      </ul>`;
  } else {
    body.innerHTML = `
      <ul>
        <li>❌ <strong>12+ mins per SKU:</strong> Seller manually writes titles, cuts &amp; tags for every photo.</li>
        <li>❌ <strong>Tab fatigue &amp; dead ends:</strong> Shoppers click "navy kurta" only to find Size M sold out.</li>
        <li>❌ <strong>High return rates:</strong> Unverified fabric descriptions cause fit and material surprises.</li>
      </ul>`;
  }
}

// Render Overview K104 Spotlight
function renderOverviewSpotlight() {
  const k104 = catalog.find((x) => x.sku === 'K104');
  if (!k104) return;

  document.getElementById('hero-k104-portrait').innerHTML = renderModelPhoto(k104);
  document.getElementById('hero-k104-title').textContent = k104.title;
  document.getElementById('hero-k104-sub').textContent = `${k104.fabric} • ${k104.neckline} • ${k104.sleeve}`;
  document.getElementById('hero-k104-price').textContent = `₹${k104.price.toLocaleString('en-IN')}`;

  document.getElementById('hero-k104-sizes').innerHTML = ['S', 'M', 'L']
    .map((sz) => {
      const qty = k104.stocks[sz] || 0;
      return `<div class="size-pill ${qty > 0 ? 'in' : 'out'}">Size ${sz}: ${qty > 0 ? `${qty} left` : 'Sold out'}</div>`;
    })
    .join('');
}

// Merchant Studio Logic
function renderMerchantFilmstrip() {
  const container = document.getElementById('supplier-filmstrip');
  container.innerHTML = catalog
    .map(
      (item) => `
      <button class="film-item ${item.sku === selectedMerchantSku ? 'active' : ''}" onclick="loadMerchantSku('${item.sku}')">
        <div class="film-thumb">${renderModelPhoto(item)}</div>
        <div class="film-caption">${item.sku} • ${item.color}</div>
      </button>`
    )
    .join('');
}

function loadMerchantSku(sku) {
  selectedMerchantSku = sku;
  const item = catalog.find((x) => x.sku === sku);
  if (!item) return;

  renderMerchantFilmstrip();
  document.getElementById('active-sku-badge').textContent = `SKU ${item.sku}`;
  document.getElementById('merchant-portrait').innerHTML = renderModelPhoto(item);
  document.getElementById('m-title').value = item.title;
  document.getElementById('m-cut').value = item.cut;
  document.getElementById('m-color').value = item.color;
  document.getElementById('m-fabric').value = item.fabric;
  document.getElementById('m-price').value = item.price;
  document.getElementById('m-stock-S').value = item.stocks.S;
  document.getElementById('m-stock-M').value = item.stocks.M;
  document.getElementById('m-stock-L').value = item.stocks.L;

  renderConfidenceBars(item);
}

function renderConfidenceBars(item) {
  const c = item.confidence || { cut: 96, neckline: 93, color: 98 };
  document.getElementById('confidence-bars').innerHTML = `
    <div class="conf-row">
      <div class="conf-top"><span>Silhouette Cut: ${item.cut}</span><span>${c.cut}%</span></div>
      <div class="conf-track"><div class="conf-fill" style="width:${c.cut}%"></div></div>
    </div>
    <div class="conf-row">
      <div class="conf-top"><span>Colorway: ${item.color}</span><span>${c.color}%</span></div>
      <div class="conf-track"><div class="conf-fill" style="width:${c.color}%"></div></div>
    </div>
    <div class="conf-row">
      <div class="conf-top"><span>Neckline: ${item.neckline}</span><span>${c.neckline}%</span></div>
      <div class="conf-track"><div class="conf-fill" style="width:${c.neckline}%"></div></div>
    </div>`;
}

function runAttributeExtractor() {
  const item = catalog.find((x) => x.sku === selectedMerchantSku);
  if (!item) return;
  item.confidence = {
    cut: Math.min(99, item.confidence.cut + 1),
    neckline: Math.min(98, item.confidence.neckline + 1),
    color: 99
  };
  renderConfidenceBars(item);
  showMerchantToast(`Vision LLM refreshed attributes for ${item.sku}`);
}

document.getElementById('custom-photo-input').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const activeItem = catalog.find((x) => x.sku === selectedMerchantSku);
    if (activeItem) {
      activeItem.image = ev.target.result;
    }
    document.getElementById('merchant-portrait').innerHTML = `<img src="${ev.target.result}" alt="Uploaded supplier garment" />`;
    showMerchantToast('Uploaded custom garment photo and linked to active SKU');
    renderAllViews();
  };
  reader.readAsDataURL(file);
});

function publishMerchantSku() {
  const item = catalog.find((x) => x.sku === selectedMerchantSku);
  if (!item) return;

  item.title = document.getElementById('m-title').value.trim() || item.title;
  item.cut = document.getElementById('m-cut').value.trim() || item.cut;
  item.color = document.getElementById('m-color').value.trim() || item.color;
  item.fabric = document.getElementById('m-fabric').value.trim() || item.fabric;
  item.price = Math.max(100, Number(document.getElementById('m-price').value) || item.price);
  item.stocks = {
    S: Math.max(0, Number(document.getElementById('m-stock-S').value) || 0),
    M: Math.max(0, Number(document.getElementById('m-stock-M').value) || 0),
    L: Math.max(0, Number(document.getElementById('m-stock-L').value) || 0)
  };

  renderAllViews();
  showMerchantToast(`Published ${item.sku} (${item.title}) to live search index`);
}

function setVariantStock(sku, size, qty) {
  const item = catalog.find((x) => x.sku === sku);
  if (!item) return;
  item.stocks[size] = qty;
  if (selectedMerchantSku === sku) {
    document.getElementById(`m-stock-${size}`).value = qty;
  }
  renderAllViews();
  showMerchantToast(`Updated ${sku} Size ${size} stock to ${qty}`);
}

function showMerchantToast(msg) {
  document.getElementById('merchant-toast').textContent = msg;
}

function renderInventoryTable() {
  const tbody = document.getElementById('inventory-tbody');
  tbody.innerHTML = catalog
    .map(
      (item) => `
      <tr>
        <td><strong>${item.sku}</strong></td>
        <td>${item.title}</td>
        <td>${item.cut} • ${item.fabric}</td>
        <td>₹${item.price.toLocaleString('en-IN')}</td>
        <td>${item.stocks.S}</td>
        <td><strong>${item.stocks.M}</strong></td>
        <td>${item.stocks.L}</td>
        <td><button class="btn-navy-sm" onclick="loadMerchantSku('${item.sku}')">Edit</button></td>
      </tr>`
    )
    .join('');
}

// Shopper Storefront Logic
function renderReferenceLooks() {
  const row = document.getElementById('reference-looks-row');
  row.innerHTML = catalog
    .map(
      (item) => `
      <button class="ref-look-btn ${item.sku === selectedReferenceSku ? 'active' : ''}" onclick="selectReferenceLook('${item.sku}')">
        <div class="ref-look-img">${renderModelPhoto(item)}</div>
        <div class="ref-look-lbl">${item.sku} • ${item.color}</div>
      </button>`
    )
    .join('');
}

function selectReferenceLook(sku) {
  selectedReferenceSku = sku;
  const ref = catalog.find((x) => x.sku === sku);
  if (ref) {
    document.getElementById('q-intent').value = `Same cut as ${ref.sku}, ${ref.color.toLowerCase()} ${ref.cut.toLowerCase()}`;
  }
  renderReferenceLooks();
  runStorefrontSearch();
}

function applyPresetQuery(intent, size, maxPrice) {
  document.getElementById('q-intent').value = intent;
  document.getElementById('q-size').value = size;
  syncPriceSlider(maxPrice);
  runStorefrontSearch();
}

function syncPriceSlider(val) {
  document.getElementById('q-price-range').value = val;
  document.getElementById('price-slider-val').textContent = `₹${Number(val).toLocaleString('en-IN')}`;
  runStorefrontSearch();
}

function resetStorefrontFilters() {
  document.getElementById('q-intent').value = '';
  document.getElementById('q-size').value = 'ANY';
  document.getElementById('q-cut').value = 'ALL';
  document.getElementById('q-fabric').value = 'ALL';
  document.getElementById('q-instock-only').checked = true;
  syncPriceSlider(4500);
}

function runStorefrontSearch() {
  queryCounter += 1;
  const intent = document.getElementById('q-intent').value.toLowerCase();
  const reqSize = document.getElementById('q-size').value;
  const maxPrice = Number(document.getElementById('q-price-range').value) || 4500;
  const reqCut = document.getElementById('q-cut').value;
  const reqFabric = document.getElementById('q-fabric').value;
  const inStockOnly = document.getElementById('q-instock-only').checked;

  const refItem = catalog.find((x) => x.sku === selectedReferenceSku);

  const eligible = catalog.filter((item) => {
    const totalStock = item.stocks.S + item.stocks.M + item.stocks.L;
    const sizeStock = reqSize === 'ANY' ? totalStock : item.stocks[reqSize] || 0;
    if (inStockOnly && sizeStock <= 0) return false;
    if (item.price > maxPrice) return false;
    if (reqCut !== 'ALL' && item.cut !== reqCut) return false;
    if (reqFabric !== 'ALL' && item.fabric !== reqFabric) return false;
    return true;
  });

  const ranked = eligible
    .map((item) => {
      let score = 60;
      const reasons = [];

      if (refItem && item.cut === refItem.cut) {
        score += 22;
        reasons.push(`Matches ${refItem.cut} silhouette`);
      }
      if (intent.includes(item.color.toLowerCase())) {
        score += 14;
        reasons.push(`Exact ${item.color} colorway`);
      }
      if (intent.includes('kurta') && item.cut.toLowerCase().includes('kurta')) {
        score += 8;
      }
      if (intent.includes('tunic') && item.cut.toLowerCase().includes('tunic')) {
        score += 8;
      }
      if (intent.includes('linen') && item.fabric.toLowerCase().includes('linen')) {
        score += 10;
      }

      const activeSize = reqSize === 'ANY' ? 'M' : reqSize;
      const avail = item.stocks[activeSize] || 0;
      reasons.push(`Verified ${item.fabric}`);
      reasons.push(`Size ${activeSize}: ${avail} in stock`);

      return { ...item, score: Math.min(99, score), reasons, activeSize };
    })
    .sort((a, b) => b.score - a.score);

  document.getElementById('storefront-counter').textContent = `Showing ${ranked.length} in-stock match(es)`;
  const grid = document.getElementById('storefront-results');

  if (!ranked.length) {
    grid.innerHTML = `
      <div class="card" style="grid-column: 1 / -1;">
        <h3>No in-stock garments match those exact filters</h3>
        <p class="muted-sm mt-1">Stock-first filtering hid sold-out variants (including K104 if Size M stock is 0). Try relaxing size, raising max price, or restoring stock in Merchant Studio.</p>
        <div class="hero-cta-row">
          <button class="btn-terracotta-sm" onclick="resetStorefrontFilters()">Show All In-Stock Catalog</button>
          <button class="btn-navy-sm" onclick="setVariantStock('K104', 'M', 3)">Restore K104 Size M Stock</button>
        </div>
      </div>`;
    return;
  }

  grid.innerHTML = ranked
    .map(
      (item) => `
      <article class="product-card">
        <div class="portrait-frame portrait-card">${renderModelPhoto(item)}</div>
        <div class="product-body">
          <div>
            <div class="product-top">
              <div>
                <div class="product-title">${item.title}</div>
                <div class="muted-sm">${item.sku} • ${item.cut} • ${item.fabric}</div>
              </div>
              <div class="price-display">₹${item.price.toLocaleString('en-IN')}</div>
            </div>
            <div class="match-evidence mt-1">
              <strong>${item.score}% Match:</strong> ${item.reasons.join(' • ')}
            </div>
          </div>
          <div class="product-foot">
            <button class="btn-navy-sm" onclick="openQuickView('${item.sku}')">Details</button>
            <button class="btn-terracotta-sm" onclick="addToBag('${item.sku}', '${item.activeSize}')">Add Size ${item.activeSize}</button>
          </div>
        </div>
      </article>`
    )
    .join('');
}

// Quick-View Spec Modal
function openQuickView(sku) {
  const item = catalog.find((x) => x.sku === sku);
  if (!item) return;

  document.getElementById('quickview-content').innerHTML = `
    <div class="grid-2" style="align-items:center;">
      <div class="portrait-frame portrait-md">${renderModelPhoto(item)}</div>
      <div>
        <span class="pill-tag">${item.sku} • MERCHANT VERIFIED</span>
        <h3 style="margin-top:0.4rem;color:var(--navy);">${item.title}</h3>
        <div class="price-display" style="margin:0.35rem 0;">₹${item.price.toLocaleString('en-IN')}</div>
        <p class="muted-sm"><strong>Cut:</strong> ${item.cut}</p>
        <p class="muted-sm"><strong>Neckline:</strong> ${item.neckline}</p>
        <p class="muted-sm"><strong>Sleeve:</strong> ${item.sleeve}</p>
        <p class="muted-sm"><strong>Fabric:</strong> ${item.fabric}</p>
        <div class="size-matrix-display">
          ${['S', 'M', 'L']
            .map((sz) => {
              const q = item.stocks[sz] || 0;
              return `<div class="size-pill ${q > 0 ? 'in' : 'out'}">${sz}: ${q}</div>`;
            })
            .join('')}
        </div>
        <button class="btn-terracotta full-w" onclick="addToBag('${item.sku}', 'M'); closeQuickView();">Add Size M to Bag</button>
      </div>
    </div>`;
  document.getElementById('quickview-modal').classList.remove('hidden');
}

function closeQuickView() {
  document.getElementById('quickview-modal').classList.add('hidden');
}

// Shopping Bag Drawer & Live Stock Decrement
function addToBag(sku, size) {
  const item = catalog.find((x) => x.sku === sku);
  if (!item) return;
  const targetSize = (item.stocks[size] || 0) > 0 ? size : ['S', 'M', 'L'].find((s) => (item.stocks[s] || 0) > 0);
  if (!targetSize) return;

  item.stocks[targetSize] -= 1;
  bag.push({ sku: item.sku, title: item.title, size: targetSize, price: item.price });
  renderAllViews();
  toggleCart(true);
}

function toggleCart(open) {
  document.getElementById('cart-drawer').classList.toggle('hidden', !open);
  renderBag();
}

function renderBag() {
  document.getElementById('bag-count').textContent = bag.length;
  const list = document.getElementById('cart-items-list');
  if (!bag.length) {
    list.innerHTML = `<p class="muted-sm">Your shopping bag is empty. Add any in-stock kurta or tunic from the Storefront.</p>`;
    document.getElementById('cart-total-amt').textContent = '₹0';
    return;
  }

  list.innerHTML = bag
    .map(
      (b, idx) => `
      <div class="cart-item">
        <div>
          <strong>${b.title}</strong>
          <div class="muted-sm">${b.sku} • Size ${b.size} • ₹${b.price.toLocaleString('en-IN')}</div>
        </div>
        <button class="btn-danger-outline" onclick="removeFromBag(${idx})">Remove</button>
      </div>`
    )
    .join('');

  const total = bag.reduce((s, b) => s + b.price, 0);
  document.getElementById('cart-total-amt').textContent = `₹${total.toLocaleString('en-IN')}`;
}

function removeFromBag(idx) {
  const removed = bag.splice(idx, 1)[0];
  if (removed) {
    const item = catalog.find((x) => x.sku === removed.sku);
    if (item) item.stocks[removed.size] += 1;
  }
  renderAllViews();
  renderBag();
}

function checkoutBag() {
  if (!bag.length) return;
  bag = [];
  renderAllViews();
  renderBag();
  toggleCart(false);
}

// How It Works Inspector
function selectArchStage(stage, el) {
  currentStage = stage;
  document.querySelectorAll('.stage-card').forEach((c) => c.classList.remove('active'));
  if (el) el.classList.add('active');
  renderArchitectureInspector();
}

function renderArchitectureInspector() {
  const k104 = catalog.find((x) => x.sku === 'K104');
  const reqSize = document.getElementById('q-size').value;
  const maxPrice = document.getElementById('q-price-range').value;

  const sqlMap = {
    ingest: `-- STAGE 01: MERCHANT APPROVAL UPSERT
INSERT INTO products (sku, title, cut, color, fabric, approved_by_seller)
VALUES ('K104', '${k104.title}', '${k104.cut}', '${k104.color}', '${k104.fabric}', TRUE);

UPDATE variants SET stock = ${k104.stocks.M}, price_inr = ${k104.price}
WHERE sku = 'K104' AND size = 'M';`,
    retrieve: `-- STAGE 02: STOCK-FIRST SQL FILTER + PGVECTOR RANKING
SELECT p.sku, p.title, p.fabric, v.size, v.price_inr, v.stock,
       1 - (p.siglip_embedding <=> :query_vec) AS visual_score
FROM products p
JOIN variants v ON p.sku = v.sku
WHERE v.stock > 0
  AND (${reqSize === 'ANY' ? 'TRUE' : `v.size = '${reqSize}'`})
  AND v.price_inr <= ${maxPrice}
ORDER BY visual_score DESC;`,
    respond: `-- STAGE 03: GROUNDED EVIDENCE PAYLOAD
SELECT sku, title, cut, color, fabric, price_inr, stock
FROM active_storefront_view
WHERE sku = 'K104' AND stock > 0;
-- Guarantees zero hallucinated fabric claims`
  };

  document.getElementById('live-sql-pre').textContent = sqlMap[currentStage];
  document.getElementById('live-json-pre').textContent = JSON.stringify(
    {
      product_table: {
        sku: k104.sku,
        title: k104.title,
        cut: k104.cut,
        color: k104.color,
        fabric_verified: k104.fabric
      },
      variant_table: [
        { size: 'S', price_inr: k104.price, stock: k104.stocks.S },
        { size: 'M', price_inr: k104.price, stock: k104.stocks.M },
        { size: 'L', price_inr: k104.price, stock: k104.stocks.L }
      ]
    },
    null,
    2
  );
}

// Telemetry & ROI Calculator
function updateTelemetry() {
  const totalUnits = catalog.reduce((sum, item) => sum + item.stocks.S + item.stocks.M + item.stocks.L, 0);
  document.getElementById('tel-skus').textContent = catalog.length;
  document.getElementById('tel-units').textContent = totalUnits;
  document.getElementById('tel-queries').textContent = queryCounter;
  updateRoiCalc();
}

function updateRoiCalc() {
  const styles = Number(document.getElementById('roi-styles').value);
  const mins = Number(document.getElementById('roi-mins').value);
  document.getElementById('roi-styles-val').textContent = `${styles} styles`;
  document.getElementById('roi-mins-val').textContent = `${mins} mins`;

  const savedHours = ((styles * (mins - 1.5)) / 60).toFixed(1);
  document.getElementById('roi-hours-saved').textContent = `${savedHours} hrs`;
  document.getElementById('roi-speedup').textContent = `${Math.max(4, Math.round(mins / 0.85))}x Faster`;
}

function renderAllViews() {
  const totalUnits = catalog.reduce((sum, item) => sum + item.stocks.S + item.stocks.M + item.stocks.L, 0);
  document.getElementById('strip-sku-count').textContent = `${catalog.length} Active SKUs (${totalUnits} units)`;
  document.getElementById('bag-count').textContent = bag.length;

  renderOverviewSpotlight();
  renderMerchantFilmstrip();
  renderInventoryTable();
  renderReferenceLooks();
  runStorefrontSearch();
  renderArchitectureInspector();
  updateTelemetry();
}

// Initial Boot
setCompareMode('after');
loadMerchantSku('K104');
renderAllViews();
