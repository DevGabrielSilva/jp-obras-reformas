/* JP Obras e Reformas — main.js
   Interações de front-end (sem backend). Os dados são estáticos
   e serão ligados ao banco de dados pelo responsável do backend. */

// ---------- Menu mobile ----------
document.addEventListener('click', (e) => {
  const toggle = e.target.closest('.nav-toggle');
  if (!toggle) return;
  const nav = document.querySelector('.main-nav');
  if (nav) nav.classList.toggle('open');
});

// ---------- Abas genéricas (data-tabs / data-tab / data-panel) ----------
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-tab]');
  if (!btn) return;
  const group = btn.closest('[data-tabs]');
  const scope = group.parentElement;
  group.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('active', b === btn));
  scope.querySelectorAll('[data-panel]').forEach((p) => {
    p.style.display = p.dataset.panel === btn.dataset.tab ? '' : 'none';
  });
});

// ---------- Abrir aba via #hash (ex.: login.html#cadastro) ----------
(function openTabFromHash() {
  const map = { cadastro: 'cadastro', entrar: 'entrar' };
  const target = map[location.hash.replace('#', '')];
  if (!target) return;
  const btn = document.querySelector(`[data-tab="${target}"]`);
  if (btn) btn.click();
})();

// ---------- Página de login/cadastro ----------
(function authPage() {
  const goalRadios = document.querySelectorAll('input[name="objetivo"]');
  if (!goalRadios.length) return;
  const providerFields = document.getElementById('dados-prestador');
  const update = () => {
    const isProvider = document.querySelector('input[name="objetivo"]:checked')?.value === 'prestador';
    if (providerFields) providerFields.style.display = isProvider ? '' : 'none';
  };
  goalRadios.forEach((r) => r.addEventListener('change', update));
  update();
})();

// ---------- Mostrar/ocultar senha ----------
const eyeSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
const eyeOffSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 8 10 8a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3.5 8 10 8a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/></svg>';

document.addEventListener('click', (e) => {
  const btn = e.target.closest('.toggle-pass');
  if (!btn) return;
  const input = btn.parentElement.querySelector('input');
  const show = input.type === 'password';
  input.type = show ? 'text' : 'password';
  btn.setAttribute('aria-label', show ? 'Ocultar senha' : 'Mostrar senha');
  btn.innerHTML = show ? eyeOffSvg : eyeSvg;
});

// ---------- Contador de caracteres (descrição do orçamento) ----------
(function charCounter() {
  const ta = document.querySelector('[data-counter]');
  if (!ta) return;
  const out = document.getElementById(ta.dataset.counter);
  const update = () => { out.textContent = `${ta.value.length}/${ta.maxLength}`; };
  ta.addEventListener('input', update);
  update();
})();

// ---------- Filtro de vagas ----------
(function jobsFilter() {
  const grid = document.getElementById('jobs-grid');
  if (!grid) return;
  const q = document.getElementById('f-busca');
  const serv = document.getElementById('f-servico');
  const reg = document.getElementById('f-regiao');
  const clear = document.getElementById('f-limpar');
  const count = document.getElementById('jobs-count');
  const empty = document.getElementById('jobs-empty');
  const cards = [...grid.querySelectorAll('.job-card')];

  const apply = () => {
    const text = (q.value || '').toLowerCase();
    let visible = 0;
    cards.forEach((c) => {
      const okText = !text || c.textContent.toLowerCase().includes(text);
      const okServ = !serv.value || c.dataset.servico === serv.value;
      const okReg = !reg.value || c.dataset.regiao === reg.value;
      const show = okText && okServ && okReg;
      c.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    count.textContent = `${visible} ${visible === 1 ? 'vaga aberta' : 'vagas abertas'}`;
    empty.style.display = visible ? 'none' : 'block';
  };

  [q, serv, reg].forEach((el) => el.addEventListener('input', apply));
  clear.addEventListener('click', () => {
    q.value = ''; serv.value = ''; reg.value = '';
    apply();
  });
})();

// ---------- Filtro do portfólio de obras ----------
(function worksFilter() {
  const grid = document.getElementById('works-grid');
  if (!grid) return;
  const pills = document.querySelectorAll('[data-filter]');
  const cards = [...grid.querySelectorAll('.work-card')];
  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pills.forEach((p) => p.classList.toggle('active', p === pill));
      const f = pill.dataset.filter;
      cards.forEach((c) => {
        c.style.display = !f || c.dataset.categoria === f ? '' : 'none';
      });
    });
  });
})();

// ---------- Propostas: abas + aceitar/recusar (demonstração) ----------
(function proposalsPage() {
  const list = document.getElementById('proposals-list');
  if (!list) return;
  const cards = [...list.querySelectorAll('.proposal-card')];
  const tabs = document.querySelectorAll('[data-ptab]');
  const counters = {
    recebidas: document.getElementById('st-recebidas'),
    pendentes: document.getElementById('st-pendentes'),
    contratadas: document.getElementById('st-contratadas'),
  };

  const refresh = () => {
    const pend = cards.filter((c) => c.dataset.status === 'pendente').length;
    const acc = cards.filter((c) => c.dataset.status === 'contratada').length;
    counters.recebidas.textContent = cards.length;
    counters.pendentes.textContent = pend;
    counters.contratadas.textContent = acc;
    const active = document.querySelector('[data-ptab].active')?.dataset.ptab || 'todas';
    cards.forEach((c) => {
      const show = active === 'todas' || c.dataset.status === active;
      c.style.display = show ? '' : 'none';
    });
    const todasTab = document.querySelector('[data-ptab="todas"]');
    if (todasTab) todasTab.textContent = `Todas (${cards.length})`;
  };

  tabs.forEach((t) =>
    t.addEventListener('click', () => {
      tabs.forEach((x) => x.classList.toggle('active', x === t));
      refresh();
    })
  );

  list.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const card = btn.closest('.proposal-card');
    const statusEl = card.querySelector('.proposal-status');
    if (btn.dataset.action === 'aceitar') {
      card.dataset.status = 'contratada';
      card.classList.add('accepted');
      card.classList.remove('rejected');
      statusEl.textContent = 'Contratada';
      statusEl.className = 'proposal-status badge badge-green';
    } else {
      card.dataset.status = 'recusada';
      card.classList.add('rejected');
      card.classList.remove('accepted');
      statusEl.textContent = 'Recusada';
      statusEl.className = 'proposal-status badge badge-gray';
    }
    refresh();
  });

  refresh();
})();

// ---------- Página WhatsApp: monta a mensagem e abre a conversa ----------
(function whatsappPage() {
  const form = document.getElementById('wa-form');
  if (!form) return;

  // ATENÇÃO: trocar pelo número oficial da JP Obras e Reformas (formato internacional, só dígitos).
  const WHATSAPP_NUMBER = '5511999999999';

  const assunto = document.getElementById('wa-assunto');
  const nome = document.getElementById('wa-nome');
  const bairro = document.getElementById('wa-bairro');
  const msg = document.getElementById('wa-mensagem');
  const preview = document.getElementById('wa-preview-text');
  const cards = document.querySelectorAll('[data-assunto]');

  const buildMessage = () => {
    const text = 'Olá, equipe JP Obras e Reformas!';
    const parts = [];
    if (assunto.value) parts.push(`Gostaria de falar sobre: ${assunto.value}.`);
    if (nome.value.trim()) parts.push(`Meu nome é ${nome.value.trim()}.`);
    if (bairro.value.trim()) parts.push(`Região: ${bairro.value.trim()}.`);
    if (msg.value.trim()) parts.push(msg.value.trim());
    return [text, ...parts].join(' ');
  };

  const update = () => { preview.textContent = buildMessage(); };

  cards.forEach((c) =>
    c.addEventListener('click', () => {
      cards.forEach((x) => x.classList.toggle('selected', x === c));
      const opt = [...assunto.options].find((o) => o.value === c.dataset.assunto);
      if (opt) assunto.value = opt.value;
      update();
    })
  );

  [assunto, nome, bairro, msg].forEach((el) => el.addEventListener('input', update));
  update();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage())}`;
    window.open(url, '_blank', 'noopener');
  });
})();
