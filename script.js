function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  return e;
}

function renderAttractionCard(a) {
  const card = el('div', 'card');
  card.innerHTML = `
    <div class="card-img" style="background-image:url('${a.img}')">
      ${a.hot ? '<span class="badge">热门</span>' : ''}
    </div>
    <div class="card-body">
      <h3>${a.name}</h3>
      <div class="city">${a.city} · ${REGIONS[a.region]}</div>
      <div class="desc">${a.desc}</div>
      <div class="tags">${a.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
    </div>
  `;
  card.addEventListener('click', () => openModal(a));
  return card;
}

function openModal(a) {
  const modal = document.getElementById('modal');
  modal.querySelector('.modal-content').innerHTML = `
    <span class="modal-close">×</span>
    <div class="modal-img" style="background-image:url('${a.img}')"></div>
    <div class="modal-body">
      <h2>${a.name}</h2>
      <div class="city">📍 ${a.city} · ${REGIONS[a.region]}</div>
      <p>${a.desc}</p>
      <p><strong>特色标签：</strong></p>
      <div class="tags">${a.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      <p style="margin-top:20px;color:#6a7280;font-size:13px;">
        建议游玩时间：半天至一天 · 最佳季节：春秋两季 · 门票信息请以景区官网为准。
      </p>
    </div>
  `;
  modal.classList.add('open');
  modal.querySelector('.modal-close').onclick = () => modal.classList.remove('open');
  modal.onclick = (e) => { if (e.target === modal) modal.classList.remove('open'); };
}

function renderGrid(containerId, items) {
  const c = document.getElementById(containerId);
  c.innerHTML = '';
  if (!items.length) {
    c.innerHTML = '<div class="empty">没有找到相关景点，换个关键词试试 ✨</div>';
    return;
  }
  items.forEach(a => c.appendChild(renderAttractionCard(a)));
}

function setupRegionTabs(tabsId, gridId, allItems) {
  const tabs = document.getElementById(tabsId);
  if (!tabs) return;
  const regionList = [['all', '全部'], ...Object.entries(REGIONS)];
  tabs.innerHTML = regionList.map(([k, v], i) =>
    `<button data-region="${k}" class="${i === 0 ? 'active' : ''}">${v}</button>`
  ).join('');
  tabs.addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON') return;
    tabs.querySelectorAll('button').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    const r = e.target.dataset.region;
    renderGrid(gridId, r === 'all' ? allItems : allItems.filter(a => a.region === r));
  });
}

function setupSearch(inputId, btnId, gridId) {
  const input = document.getElementById(inputId);
  const btn = document.getElementById(btnId);
  if (!input) return;
  const run = () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { renderGrid(gridId, ATTRACTIONS); return; }
    const matched = ATTRACTIONS.filter(a =>
      a.name.toLowerCase().includes(q) ||
      a.city.toLowerCase().includes(q) ||
      a.tags.some(t => t.toLowerCase().includes(q)) ||
      REGIONS[a.region].includes(q)
    );
    renderGrid(gridId, matched);
    document.getElementById(gridId).scrollIntoView({ behavior: 'smooth' });
  };
  btn && (btn.onclick = run);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') run(); });
}

function renderGuides(containerId, items) {
  const c = document.getElementById(containerId);
  if (!c) return;
  c.innerHTML = '';
  items.forEach(g => {
    const card = el('div', 'guide');
    card.innerHTML = `
      <div class="guide-cover" style="background-image:url('${g.cover}')"></div>
      <div class="guide-info">
        <h3>${g.title}</h3>
        <div class="guide-meta">
          <span>✍️ ${g.author}</span>
          <span>📅 ${g.days} 天</span>
          <span>🗺️ ${REGIONS[g.region]}</span>
        </div>
        <div class="guide-summary">${g.summary}</div>
      </div>
    `;
    c.appendChild(card);
  });
}
