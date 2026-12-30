/* main.js - merender isi data.js dan menangani interaksi (situs statis). */

/* ---------- 0. KONSTANTA & STATE ---------- */
const state = {
  projects: [], certs: [], orgs: [], experience: [], skills: [],
  projectTab: 'all', projectQuery: '', projectTag: 'all',
  certQuery: '', orgTag: 'all', skillGroup: 'all'
};
let lastFocused = null; // elemen yang fokus sebelum modal dibuka





// Memuat semua data dari data.js ke objek state.
function loadState() {
  state.projects = PROJECTS_SEED;
  state.certs = CERTS_SEED;
  state.orgs = ORGS_SEED;
  state.experience = EXPERIENCE_SEED;
  state.skills = SKILLS_SEED;
}

/* ---------- 2. HELPER DOM ---------- */

// Membuat elemen: el('div', {className, text, attrs:{}}, [anak...])
function el(tag, opts, children) {
  const node = document.createElement(tag);
  opts = opts || {};
  if (opts.className) node.className = opts.className;
  if (opts.text !== undefined) node.textContent = opts.text;
  if (opts.attrs) Object.keys(opts.attrs).forEach(function (k) { node.setAttribute(k, opts.attrs[k]); });
  (children || []).forEach(function (c) { if (c) node.appendChild(c); });
  return node;
}

// Membungkus kartu dalam kolom grid Bootstrap (1 kolom di HP, 2 di tablet, 3 di desktop).
function colWrap(node) { return el('div', { className: 'col-12 col-md-6 col-lg-4' }, [node]); }

// Pesan "tidak ada hasil" memakai komponen alert Bootstrap.
function emptyBlock(text) {
  return el('div', { className: 'col-12' }, [el('div', { className: 'alert alert-light border text-center mb-0', text: text, attrs: { role: 'status' } })]);
}

// Mengosongkan isi sebuah elemen.
function clearNode(node) { while (node.firstChild) node.removeChild(node.firstChild); }

// Mengambil elemen berdasarkan id.
function byId(id) { return document.getElementById(id); }

// Gambar placeholder (SVG data-URI) bila foto belum tersedia.
function placeholderImage(label) {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><rect width="800" height="500" fill="#E8D8B9"/>' +
    '<text x="400" y="260" font-family="Arial" font-size="34" font-weight="700" fill="#1B2A4A" text-anchor="middle">' +
    String(label || 'Foto belum tersedia').replace(/[<&>]/g, '') .slice(0, 40) + '</text></svg>';
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

// Membuat <img> dengan alt dan fallback jika file gambar gagal dimuat.
function makeImg(src, alt) {
  const img = el('img', { attrs: { src: src, alt: alt, loading: 'lazy' } });
  img.addEventListener('error', function () { img.src = placeholderImage(alt); });
  return img;
}

// Membuat deretan tag berwarna (variasi t1..t3 bergantian).
function makeTags(list) {
  const wrap = el('div', { className: 'tags' });
  list.forEach(function (t, i) { wrap.appendChild(el('span', { className: 'badge tag t' + (i % 4), text: t })); });
  return wrap;
}

// Merender blok konten (paragraf / list / sub-judul) ke dalam container.
function renderBlocks(blocks, container) {
  blocks.forEach(function (b) {
    if (b.t === 'img') container.appendChild(el('figure', { className: 'case-fig' }, [
      el('a', { attrs: { href: b.src, target: '_blank', rel: 'noopener', title: 'Buka ukuran penuh' } }, [el('img', { attrs: { src: b.src, alt: b.text, loading: 'lazy' } })]),
      el('figcaption', { text: b.text + ' Klik untuk memperbesar.' })
    ]));
    else if (b.t === 'p') container.appendChild(el('p', { className: b.em ? 'em' : '', text: b.text }));
    else if (b.t === 'h') container.appendChild(el('h5', { text: b.text }));
    else {
      const list = el(b.t === 'ol' ? 'ol' : 'ul');
      b.items.forEach(function (it) { list.appendChild(el('li', { text: it })); });
      container.appendChild(list);
    }
  });
}

// Menampilkan toast sementara (jQuery fadeIn / fadeOut).
function showToast(message) {
  const $t = $('#toast');
  $t.stop(true, true).text(message).fadeIn(200).delay(2200).fadeOut(400);
}

/* ---------- 3. MODAL ---------- */

// Membuka modal Bootstrap dengan isi (node DOM). wide = true -> dialog lebih lebar (modal-xl).
function openModal(contentNode, wide) {
  lastFocused = document.activeElement;
  const body = byId('modalBody');
  clearNode(body);
  body.appendChild(contentNode);
  const dialog = byId('modalBox');
  dialog.classList.toggle('modal-xl', !!wide);
  dialog.classList.toggle('modal-lg', !wide);
  bootstrap.Modal.getOrCreateInstance(byId('modal'), { keyboard: false }).show();   // Esc ditangani sendiri di bindEvents()
}

// Menutup modal Bootstrap (fokus dikembalikan oleh event hidden.bs.modal di bindEvents()).
function closeModal() {
  const inst = bootstrap.Modal.getInstance(byId('modal'));
  if (inst) inst.hide();
}

/* ---------- 4. VALIDASI FORM ---------- */


// Mengecek URL http/https dengan konstruktor URL.
function isValidUrl(text) {
  try { const u = new URL(text); return u.protocol === 'http:' || u.protocol === 'https:'; }
  catch (e) { return false; }
}







/* ---------- 5. NAVBAR, SCROLL, SCROLLSPY ---------- */

// Smooth scroll ke section (jQuery animate) dengan offset tinggi navbar.
function smoothScrollTo(hash) {
  const $target = $(hash);
  if (!$target.length) return;
  const navH = $('#navbar').outerHeight() || 60;
  const top = hash === '#home' ? 0 : $target.offset().top - navH + 1;
  $('html, body').stop(true).animate({ scrollTop: top }, 600);
  if (history.replaceState) history.replaceState(null, '', hash);
}

// Menutup menu navbar (mobile) memakai komponen Collapse Bootstrap.
function closeMenu() {
  const menu = byId('navMenu');
  if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
}

// Scrollspy: menandai menu aktif sesuai section yang sedang terlihat.
function updateScrollSpy() {
  const navH = $('#navbar').outerHeight() || 60;
  const y = window.scrollY + navH + window.innerHeight * 0.25;
  let current = '';
  document.querySelectorAll('main section[id]').forEach(function (sec) {
    if (y >= sec.offsetTop) current = sec.id;        // percabangan: section terakhir yang terlewati
  });
  document.querySelectorAll('#navMenu .nav-link').forEach(function (a) {
    const active = a.getAttribute('href') === '#' + current;
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  });
}

// Handler scroll: bayangan navbar, tombol kembali ke atas, scrollspy.
function onScroll() {
  $('#navbar').toggleClass('scrolled', window.scrollY > 10);
  if (window.scrollY > 500) $('#fabTop').fadeIn(200); else $('#fabTop').fadeOut(200);
  updateScrollSpy();
}

// Animasi fade-in saat elemen .reveal masuk layar (IntersectionObserver).
function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { items.forEach(function (i) { i.classList.add('in'); }); return; }
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  items.forEach(function (i) { io.observe(i); });
}

/* ---------- 6. ABOUT: teks, counter, skills ---------- */

// Mengisi teks subjudul & profil dari data.js.
function renderTexts() {
  byId('aboutSub').textContent = SUBTITLES.about;
  byId('projectsSub').textContent = SUBTITLES.projects;
  byId('expSub').textContent = SUBTITLES.experience;
  byId('certSub').textContent = SUBTITLES.certs;
  byId('orgSub').textContent = SUBTITLES.orgs;
  byId('contactSub').textContent = SUBTITLES.contact;
  byId('aboutSummary').textContent = PROFILE.summary;
  byId('aboutQuote').textContent = PROFILE.quote;
  byId('footerYear').textContent = PROFILE.year;
  const roles = { pm: 'PRODUCT MANAGEMENT', project: 'PROJECT MANAGEMENT', data: 'DATA ANALYST | DATA SCIENCE' };
  const key = new URLSearchParams(location.search).get('role');
  byId('heroRole').textContent = Object.prototype.hasOwnProperty.call(roles, key) ? roles[key] : PROFILE.heroRole;
}

// Membuat 4 kartu angka dari STATS (perulangan forEach).
function renderStats() {
  const wrap = byId('statsGrid');
  clearNode(wrap);
  STATS.forEach(function (s) {
    const num = el('span', { className: 'num', text: s.target ? '0' : s.value });
    if (s.target) num.setAttribute('data-target', s.target);
    wrap.appendChild(el('div', { className: 'col-6 col-lg-3' }, [el('div', { className: 'stat h-100' }, [num, el('span', { className: 'lbl', text: s.label })])]));
  });
}

// Counter angka: animasi 0 -> target memakai jQuery .animate().
function animateCounter(node) {
  const target = Number(node.getAttribute('data-target'));
  $({ n: 0 }).animate({ n: target }, {
    duration: 1800, easing: 'swing',
    step: function (now) { node.textContent = Math.floor(now).toLocaleString('id-ID'); },
    complete: function () { node.textContent = target.toLocaleString('id-ID'); }
  });
}

// Menjalankan counter sekali saja ketika kartu angka terlihat.
function initCounters() {
  const grid = byId('statsGrid');
  let done = false;
  const run = function () {
    if (done) return; done = true;
    grid.querySelectorAll('[data-target]').forEach(animateCounter);
  };
  if (!('IntersectionObserver' in window)) { run(); return; }
  new IntersectionObserver(function (entries, io) {
    if (entries[0].isIntersecting) { run(); io.disconnect(); }
  }, { threshold: 0.4 }).observe(grid);
}

// Membuat tombol filter kategori skill, lalu chip skill.
function renderSkills() {
  const bar = byId('skillFilters'), wrap = byId('skillsWrap');
  clearNode(bar); clearNode(wrap);
  const groups = ['all'];
  state.skills.forEach(function (s) { if (groups.indexOf(s.group) === -1) groups.push(s.group); });
  groups.forEach(function (g) {
    const b = el('button', { className: 'btn btn-outline-navy btn-sm rounded-pill chip-btn' + (g === state.skillGroup ? ' active' : ''), text: g === 'all' ? 'Semua' : g, attrs: { type: 'button', 'data-group': g } });
    bar.appendChild(b);
  });
  // Satu kartu per kategori: tools berlogo di kiri, daftar skill di kanan.
  groups.slice(1).forEach(function (g) {
    const items = state.skills.filter(function (s) { return s.group === g; });
    const tools = el('ul', { className: 'tool-list' }), skills = el('ul', { className: 'skill-list' });
    items.forEach(function (s) {
      if (s.type !== 'tool') { skills.appendChild(el('li', { text: s.name })); return; }
      const logo = s.icon
        ? el('img', { attrs: { src: 'assets/img/tools/' + s.icon + '.svg', alt: '', width: '34', height: '34' } })
        : el('span', { className: 'tool-mono', text: s.name.slice(0, 2), attrs: { 'aria-hidden': 'true' } });
      tools.appendChild(el('li', {}, [logo, el('span', { text: s.name })]));
    });
    wrap.appendChild(el('article', { className: 'skill-card', attrs: { 'data-group': g } }, [
      el('h4', { text: g }),
      el('div', { className: 'skill-cols' }, [
        el('div', {}, [el('h5', { text: 'Tools' }), tools]),
        el('div', {}, [el('h5', { text: 'Skills' }), skills])
      ])
    ]));
  });
}

// Filter skill dengan jQuery: fadeOut yang tidak cocok, fadeIn yang cocok.
function filterSkills(group) {
  state.skillGroup = group;
  $('#skillFilters .chip-btn').removeClass('active').filter(function () { return $(this).data('group') === group; }).addClass('active');
  $('#skillsWrap .skill-card').each(function () {
    const $c = $(this);
    if (group === 'all' || $c.attr('data-group') === group) $c.fadeIn(250); else $c.fadeOut(200);
  });
}

/* ---------- 7. PROJECTS ---------- */

// Mengisi dropdown filter tag dari semua tag unik proyek.
function renderProjectTagOptions() {
  const sel = byId('projectTag');
  clearNode(sel);
  sel.appendChild(el('option', { text: 'Semua tag', attrs: { value: 'all' } }));
  const seen = [];
  state.projects.forEach(function (p) {
    p.tags.forEach(function (t) { if (seen.indexOf(t) === -1) seen.push(t); });
  });
  seen.sort().forEach(function (t) { sel.appendChild(el('option', { text: t, attrs: { value: t } })); });
  sel.value = state.projectTag;
}

// Mengembalikan proyek yang lolos tab + pencarian + filter tag.
function getFilteredProjects() {
  const q = state.projectQuery.toLowerCase();
  return state.projects.filter(function (p) {
    if (state.projectTab !== 'all' && p.type !== state.projectTab) return false;
    if (state.projectTag !== 'all' && p.tags.indexOf(state.projectTag) === -1) return false;
    if (q) {
      const hay = (p.title + ' ' + p.tags.join(' ')).toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    return true;
  });
}

// Membuat satu kartu galeri proyek.
function makeProjectCard(p) {
  const card = el('article', { className: 'card', attrs: { tabindex: '0', role: 'button', 'aria-label': 'Buka detail ' + p.title } });
  card.appendChild(el('div', { className: 'card-img' }, [makeImg(p.image, p.alt || p.title)]));
  const body = el('div', { className: 'card-body' }, [
    el('h3', { className: 'card-title', text: p.title }),
    makeTags(p.tags),
    el('p', { className: 'card-date', text: (p.type === 'competition' ? 'Competition' : 'Project') + ' · ' + p.date }),
    el('p', { className: 'card-sum', text: p.summary })
  ]);
  const foot = el('div', { className: 'card-foot' }, [el('span', { text: p.badge || 'Lihat detail' })]);
  body.appendChild(foot);
  card.appendChild(body);
  const open = function () { openProjectModal(p); };
  card.addEventListener('click', open);
  card.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  return card;
}

// Menampilkan daftar proyek sesuai filter (perulangan + percabangan).
function renderProjects() {
  const grid = byId('projectGrid');
  clearNode(grid);
  const list = getFilteredProjects();
  list.forEach(function (p) { grid.appendChild(colWrap(makeProjectCard(p))); });
  if (list.length === 0) grid.appendChild(emptyBlock('Tidak ada proyek yang cocok dengan pencarian/filter.'));
  byId('projectInfo').textContent = 'Menampilkan ' + list.length + ' dari ' + state.projects.length + ' proyek';
}

// Modal detail proyek: peran, kontribusi, tech stack, impact, link live demo.
function openProjectModal(p) {
  const box = el('div');
  const cover = makeImg(p.image, p.alt || p.title);
  cover.className = 'modal-cover';
  box.appendChild(cover);
  const pad = el('div', { className: 'modal-pad' });
  if (p.badge) pad.appendChild(el('span', { className: 'm-badge', text: p.badge }));
  pad.appendChild(el('h3', { text: p.title, attrs: { id: 'modalTitle' } }));
  pad.appendChild(makeTags(p.tags));
  const dl = el('dl', { className: 'm-meta' });
  const rows = (p.details || []).concat([{ label: 'YEAR', value: p.date }]);
  rows.forEach(function (r) { dl.appendChild(el('dt', { text: r.label })); dl.appendChild(el('dd', { text: r.value })); });
  pad.appendChild(dl);
  pad.appendChild(el('p', { text: p.summary }));
  if (p.link && p.link.url) {
    const a = el('a', { className: 'btn btn-navy rounded-pill', text: 'Buka: ' + p.link.label, attrs: { href: p.link.url, target: '_blank', rel: 'noopener noreferrer', 'aria-label': 'Buka link ' + p.link.label + ' (tab baru)' } });
    const wrap = el('p', {}, [a]); wrap.style.margin = '1rem 0';
    pad.appendChild(wrap);
  }
  (p.sections || []).forEach(function (s) {
    const sec = el('div', { className: 'm-sec' }, [el('h4', { text: s.heading })]);
    renderBlocks(s.blocks, sec);
    pad.appendChild(sec);
  });
  box.appendChild(pad);
  openModal(box);
}

/* ---------- 8. EXPERIENCE & EDUCATION ---------- */

// Membuat timeline vertikal; tiap item bisa di-expand dengan slideToggle.
function renderTimeline() {
  const ol = byId('timeline');
  clearNode(ol);
  state.experience.forEach(function (x, i) {
    const head = el('button', { className: 'tl-head', attrs: { type: 'button', 'aria-expanded': i === 0 ? 'true' : 'false' } }, [
      el('span', { className: 'tl-period', text: x.period }),
      el('span', { className: 'tl-title', text: x.title }),
      x.role ? el('span', { className: 'tl-role', text: x.role }) : null,
      el('span', { className: 'tl-org', text: x.org })
    ]);
    const list = el('ul', { className: 'tl-body' });
    x.points.forEach(function (pt) { list.appendChild(el('li', { text: pt })); });
    if (i === 0) list.style.display = 'block';
    head.addEventListener('click', function () {
      $(list).slideToggle(250);
      head.setAttribute('aria-expanded', String(head.getAttribute('aria-expanded') !== 'true'));
    });
    ol.appendChild(el('li', { className: 'tl-item' }, [head, list]));
  });
  if (state.experience.length === 0) ol.appendChild(el('li', { className: 'msg-empty', text: 'Belum ada experience.' }));
}

// Menampilkan Education: subjudul dan 3 kelompok mata kuliah.
function renderEducation() {
  byId('eduSub').textContent = EDUCATION.subtitle;
  const grid = byId('eduGrid');
  clearNode(grid);
  EDUCATION.groups.forEach(function (g) {
    const ul = el('ul');
    g.courses.forEach(function (c) { ul.appendChild(el('li', { text: c })); });
    grid.appendChild(el('div', { className: 'col-md-4' }, [el('div', { className: 'edu-col h-100' }, [el('h4', { text: g.group }), ul])]));
  });
}

/* ---------- 9. CERTIFICATIONS ---------- */

// Mengembalikan sertifikat yang cocok dengan kata kunci nama.
function getFilteredCerts() {
  const q = state.certQuery.toLowerCase();
  return state.certs.filter(function (c) { return c.title.toLowerCase().indexOf(q) !== -1; });
}

// Membuat kartu sertifikat (gaya sama seperti Project/Organizations):
// foto, nama, penyelenggara, periode, status. Klik kartu -> modal detail + gambar besar.
function makeCertCard(c) {
  const card = el('article', { className: 'card', attrs: { tabindex: '0', role: 'button', 'aria-label': 'Buka detail ' + c.title } });
  card.appendChild(el('div', { className: 'card-img' }, [makeImg(c.image, c.alt || c.title)]));
  const foot = el('div', { className: 'card-foot' }, [el('span', { className: 'badge status', text: c.status })]);
  card.appendChild(el('div', { className: 'card-body' }, [
    el('h3', { className: 'card-title', text: c.title }),
    makeTags(c.issuers),
    el('p', { className: 'card-date', text: c.period }),
    foot
  ]));
  const open = function () { openCertImageModal(c); };
  card.addEventListener('click', open);
  card.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  return card;
}

// Menampilkan daftar sertifikat hasil pencarian.
function renderCerts() {
  const grid = byId('certGrid');
  clearNode(grid);
  const list = getFilteredCerts();
  list.forEach(function (c) { grid.appendChild(colWrap(makeCertCard(c))); });
  if (list.length === 0) grid.appendChild(emptyBlock('Sertifikat tidak ditemukan.'));
  byId('certInfo').textContent = 'Menampilkan ' + list.length + ' dari ' + state.certs.length + ' sertifikat';
}

// Modal sertifikat: gambar besar + keterangan sesuai isi sertifikat.
function openCertImageModal(c) {
  const box = el('div');
  const img = makeImg(c.image, c.alt || c.title);
  img.className = 'modal-img'; img.loading = 'eager';
  box.appendChild(img);
  const pad = el('div', { className: 'modal-pad' });
  pad.appendChild(el('h3', { text: c.title, attrs: { id: 'modalTitle' } }));
  pad.appendChild(makeTags(c.issuers));
  pad.appendChild(el('p', { className: 'card-date', text: c.status + ' · ' + c.period }));
  const sec = el('div', { className: 'm-sec' });
  if (c.docLine) sec.appendChild(el('p', { text: c.docLine }));
  c.text.forEach(function (t) { sec.appendChild(el('p', { text: t })); });
  if (c.signedBy) sec.appendChild(el('p', { className: 'em', text: c.signedBy }));
  pad.appendChild(sec);
  box.appendChild(pad);
  openModal(box);
}

/* ---------- 10. ORGANIZATIONS ---------- */

// Menghitung jumlah poin kontribusi (item list) pada sebuah organisasi.
function countPoints(o) {
  let n = 0;
  o.blocks.forEach(function (b) { if (b.t === 'ul') n += b.items.length; });
  return n;
}

// Membuat tombol filter tag: hanya tag yang muncul >= 2 kali.
function renderOrgFilters() {
  const bar = byId('orgFilters');
  clearNode(bar);
  const count = {};
  state.orgs.forEach(function (o) { o.tags.forEach(function (t) { count[t] = (count[t] || 0) + 1; }); });
  const tags = ['all'].concat(Object.keys(count).filter(function (t) { return count[t] >= 2; }));
  tags.forEach(function (t) {
    const label = t === 'all' ? 'Semua (' + state.orgs.length + ')' : t + ' (' + count[t] + ')';
    bar.appendChild(el('button', { className: 'btn btn-outline-navy btn-sm rounded-pill chip-btn' + (t === state.orgTag ? ' active' : ''), text: label, attrs: { type: 'button', 'data-tag': t } }));
  });
}

// Membuat kartu organisasi/volunteering.
function makeOrgCard(o) {
  const card = el('article', { className: 'card', attrs: { tabindex: '0', role: 'button', 'aria-label': 'Buka detail ' + o.title } });
  card.appendChild(el('div', { className: 'card-img' }, [makeImg(o.image, o.alt || o.title)]));
  const pts = countPoints(o);
  const foot = el('div', { className: 'card-foot' }, [el('span', { text: pts ? pts + ' poin kontribusi' : 'Studi kasus & refleksi' })]);
  card.appendChild(el('div', { className: 'card-body' }, [
    el('h3', { className: 'card-title', text: o.title }),
    makeTags(o.tags),
    el('p', { className: 'card-date', text: o.date + (o.place ? ' · ' + o.place : '') }),
    el('p', { className: 'card-sum', text: o.summary }),
    foot
  ]));
  const open = function () { openOrgModal(o); };
  card.addEventListener('click', open);
  card.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  return card;
}

// Menampilkan kartu organisasi sesuai filter tag.
function renderOrgs() {
  const grid = byId('orgGrid');
  clearNode(grid);
  const list = state.orgs.filter(function (o) { return state.orgTag === 'all' || o.tags.indexOf(state.orgTag) !== -1; });
  list.forEach(function (o) { grid.appendChild(colWrap(makeOrgCard(o))); });
  if (list.length === 0) grid.appendChild(emptyBlock('Tidak ada kegiatan untuk tag ini.'));
  byId('orgInfo').textContent = 'Menampilkan ' + list.length + ' dari ' + state.orgs.length + ' kegiatan';
}

// Modal detail organisasi (mendukung teks panjang seperti DANA & Mekari).
function openOrgModal(o) {
  const box = el('div');
  const cover = makeImg(o.image, o.alt || o.title);
  cover.className = 'modal-cover';
  box.appendChild(cover);
  const pad = el('div', { className: 'modal-pad' });
  pad.appendChild(el('h3', { text: o.title, attrs: { id: 'modalTitle' } }));
  pad.appendChild(makeTags(o.tags));
  pad.appendChild(el('p', { className: 'card-date', text: o.date + (o.place ? ' · ' + o.place : '') }));
  const sec = el('div', { className: 'm-sec' });
  renderBlocks(o.blocks, sec);
  pad.appendChild(sec);
  box.appendChild(pad);
  openModal(box);
}

/* ---------- 11. CONTACT: tombol, form pesan, daftar pesan ---------- */

// Membuat tombol kontak dari CONTACTS: ikon + nama dalam SATU elemen <a>.
function renderContactButtons() {
  const wrap = byId('contactButtons');
  clearNode(wrap);
  CONTACTS.forEach(function (c) {
    const a = el('a', { className: 'contact-btn', attrs: { href: c.url, 'aria-label': c.aria, title: c.aria } }, [
      el('i', { className: c.icon, attrs: { 'aria-hidden': 'true' } }),
      el('span', { text: c.label })
    ]);
    if (c.external) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    // Di laptop, buka Gmail di tab baru (mailto sering tidak merespons); di HP tetap memakai aplikasi email.
    if (c.type === 'email' && !/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
      a.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(c.url.replace('mailto:', ''));
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    wrap.appendChild(a);
  });
}

























/* ---------- 13. HERO FOTO (fallback placeholder) ---------- */

// Jika foto hero belum ada, tampilkan siluet placeholder.
// GANTI FOTO: letakkan PNG transparan di assets/img/hero/foto-hero.png
function initHeroPhoto() {
  const silhouette = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 540"><path fill="#1B2A4A" d="M180 40a62 62 0 1 1 0 124 62 62 0 0 1 0-124zM40 540c0-120 50-210 140-210s140 90 140 210z"/></svg>');
  ['heroPhoto', 'aboutPhoto'].forEach(function (id) {
    const img = byId(id);
    img.addEventListener('error', function () { img.src = silhouette; });
  });
}

/* ---------- 14. PEMASANGAN EVENT ---------- */

// Memasang semua event listener (addEventListener + jQuery .on()).
function bindEvents() {
  // Navigasi smooth scroll (jQuery .on)
  $(document).on('click', '.nav-link-scroll', function (e) {
    e.preventDefault();
    closeMenu();
    smoothScrollTo($(this).attr('href'));
  });
  $(document).on('click', '.to-top', function () { $('html, body').animate({ scrollTop: 0 }, 600); });

  // Scroll: navbar, scrollspy, tombol ke atas
  window.addEventListener('scroll', onScroll, { passive: true });

  // Keyboard: Esc menutup modal & menu
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeModal(); closeMenu(); }
  });
  // Klik area gelap / tombol X menutup modal
  // Event modal Bootstrap: fokus ke tombol tutup saat tampil, kembalikan fokus saat tertutup
  byId('modal').addEventListener('shown.bs.modal', function () { byId('modal').querySelector('.btn-close').focus(); });
  byId('modal').addEventListener('hidden.bs.modal', function () { if (lastFocused && lastFocused.focus) lastFocused.focus(); });

  // Skills filter (jQuery)
  $('#skillFilters').on('click', '.chip-btn', function () { filterSkills($(this).data('group')); });

  // Projects: tab, pencarian (event input), filter tag
  $('#projectTabs').on('click', '.nav-link', function () {
    state.projectTab = $(this).data('tab');
    $('#projectTabs .nav-link').removeClass('active').attr('aria-selected', 'false');
    $(this).addClass('active').attr('aria-selected', 'true');
    renderProjects();
  });
  byId('projectSearch').addEventListener('input', function (e) { state.projectQuery = e.target.value.trim(); renderProjects(); });
  byId('projectTag').addEventListener('change', function (e) { state.projectTag = e.target.value; renderProjects(); });

  // Certifications: pencarian nama
  byId('certSearch').addEventListener('input', function (e) { state.certQuery = e.target.value.trim(); renderCerts(); });

  // Organizations: filter tag
  $('#orgFilters').on('click', '.chip-btn', function () {
    state.orgTag = $(this).data('tag');
    $('#orgFilters .chip-btn').removeClass('active');
    $(this).addClass('active');
    renderOrgs();
  });
}

/* ---------- 15. INISIALISASI ---------- */

// Titik awal: dijalankan setelah DOM siap (jQuery ready).
$(function () {
  loadState();
  renderTexts();
  renderStats();
  renderSkills();
  renderProjectTagOptions();
  renderProjects();
  renderTimeline();
  renderEducation();
  renderCerts();
  renderOrgFilters();
  renderOrgs();
  renderContactButtons();
  initHeroPhoto();
  bindEvents();
  initReveal();
  initCounters();
  onScroll();
});
