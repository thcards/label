/* ============================================================
   nvx — data.js
   Coleções (drops) + catálogo da loja + renderer.
   ============================================================ */

const COLECOES = [
  { src: 'assets/imgs/WhatsApp%20Image%202026-12-02%20at%2012.33.53.jpeg', tk: 'c01', ck: 'drop', year: '26', span: 'big' },
  { src: 'assets/imgs/WhatsApp%20Image%202026-12-02%20at%2012.33.54%20(1).jpeg', tk: 'c02', ck: 'drop', year: '26', span: 's3' },
  { src: 'assets/imgs/WhatsApp%20Image%202026-12-02%20at%2012.33.54.jpeg', tk: 'c03', ck: 'drop', year: '26', span: 's3' },
  { src: 'assets/imgs/WhatsApp%20Image%202026-12-02%20at%2012.33.55%20(1).jpeg', tk: 'c04', ck: 'drop', year: '26', span: 's4' },
  { src: 'assets/imgs/WhatsApp%20Image%202026-12-02%20at%2012.33.55%20(2).jpeg', tk: 'c05', ck: 'drop', year: '26', span: 's3' },
  { src: 'assets/imgs/WhatsApp%20Image%202026-12-02%20at%2012.33.55%20(3).jpeg', tk: 'c06', ck: 'drop', year: '26', span: 's4' },
  { src: 'assets/imgs/WhatsApp%20Image%202026-12-02%20at%2012.33.55.jpeg', tk: 'c07', ck: 'drop', year: '26', span: 's4' },
  { src: 'assets/imgs/WhatsApp%20Image%202026-12-02%20at%2012.33.56%20(1).jpeg', tk: 'c08', ck: 'drop', year: '26', span: 's6' },
];

/* ---------- LOJA ---------- */
const SIZE = 'Única — edição limitada';
const WHATS = '5548999174197';
const STORE = [
  { src: 'assets/imgs/WhatsApp%20Image%202026-12-02%20at%2012.33.56%20(2).jpeg', tk: 'loja1', size: 'P / M / G' },
  { src: 'assets/imgs/WhatsApp%20Image%202026-12-02%20at%2012.33.56.jpeg', tk: 'loja2', size: 'Única' },
];

function waMessage(title, sizeLabel) {
  const verb = tr(LOCAL.wa_msg);
  const msg = verb + ' "' + title + '" — ' + sizeLabel + '.';
  return 'https://wa.me/' + WHATS + '?text=' + encodeURIComponent(msg);
}

function renderStore() {
  const grid = document.getElementById('storeGrid');
  if (!grid) return;
  const buyLabel = tr(LOCAL.buy_btn) + ' — ' + tr(LOCAL.wa_short);
  const fragment = document.createDocumentFragment();
  STORE.forEach((p) => {
    const title = tr(WOR_TITLE[p.tk]);
    const sizeLabel = p.size || SIZE;
    const card = document.createElement('div');
    card.className = 'store-card reveal';

    const fig = document.createElement('div');
    fig.className = 'store-fig';
    const img = document.createElement('img');
    img.src = p.src; img.alt = title; img.loading = 'lazy';
    fig.appendChild(img);

    const info = document.createElement('div');
    info.className = 'store-info';
    const t = document.createElement('h4'); t.textContent = title;
    const sz = document.createElement('span'); sz.className = 'store-size'; sz.textContent = sizeLabel;
    info.appendChild(t); info.appendChild(sz);

    const buy = document.createElement('a');
    buy.className = 'buy-btn';
    buy.href = waMessage(title, sizeLabel);
    buy.target = '_blank'; buy.rel = 'noopener';
    buy.textContent = buyLabel;

    card.appendChild(fig);
    card.appendChild(info);
    card.appendChild(buy);
    fragment.appendChild(card);
  });
  grid.appendChild(fragment);
}

function pad(n) { return String(n).padStart(2, '0'); }

function renderGrid() {
  const grid = document.getElementById('colecaoGrid');
  const countEl = document.getElementById('colecaoCount');
  const fragment = document.createDocumentFragment();
  COLECOES.forEach((w, i) => {
    const title = tr(WOR_TITLE[w.tk]);
    const cat = tr(WOR_CAT[w.ck]);
    const a = document.createElement('a');
    a.className = 'work-item ' + (w.span || 's3');
    a.href = w.src;
    a.dataset.title = title;
    a.dataset.cat = cat;
    a.dataset.year = w.year;
    a.classList.add('reveal');

    const frame = document.createElement('div');
    frame.className = 'frame';
    const img = document.createElement('img');
    img.src = w.src;
    img.alt = pad(i + 1) + ' — ' + title;
    img.loading = 'lazy';
    frame.appendChild(img);

    const idx = document.createElement('span');
    idx.className = 'work-index';
    idx.textContent = pad(i + 1);

    const num = document.createElement('span');
    num.className = 'work-num';
    num.textContent = (w.year || '26').slice(2);

    const meta = document.createElement('div');
    meta.className = 'work-meta';
    const b = document.createElement('b');
    b.textContent = title;
    const s = document.createElement('span');
    s.textContent = cat + ' / 20' + w.year;
    meta.appendChild(b); meta.appendChild(s);

    a.appendChild(frame);
    a.appendChild(idx);
    a.appendChild(num);
    a.appendChild(meta);
    fragment.appendChild(a);
  });
  grid.appendChild(fragment);
  countEl.textContent = pad(COLECOES.length) + tr(LOCAL.count_suffix);
}