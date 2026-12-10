// app.js — Install & Registration Log (standalone, dependency-free).
//
// Data lives in localStorage only. Nothing is uploaded anywhere.
// Passwords, API keys, and tokens are never stored — a registration
// record only notes where its credential lives (e.g. "stored in vault").
(function () {
  'use strict';

  var STORE_KEY = 'irl-entries-v1';
  var SYNC_KEY = 'irl-last-sync';
  var FILTERS = ['all', 'projects', 'registrations', 'works', 'limited'];

  var entries = [];
  var filter = 'all';
  var query = '';

  // ---------- helpers ----------
  function $(id) { return document.getElementById(id); }

  function todayLocal() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function uid() {
    return 'e' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function t(key) { return window.I18N.t(key); }
  function loc(v) { return window.I18N.localized(v); }

  // ---------- storage ----------
  function load() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) { /* corrupted storage: fall through to seed */ }
    // First run: seed with generic examples only.
    var seed = (window.SEED_DATA || { projects: [], registrations: [] });
    return seed.projects.concat(seed.registrations);
  }

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(entries)); } catch (e) {}
  }

  function getLastSync() {
    try { return localStorage.getItem(SYNC_KEY) || ''; } catch (e) { return ''; }
  }
  function setLastSync(ts) {
    try { localStorage.setItem(SYNC_KEY, ts); } catch (e) {}
  }

  // ---------- filtering ----------
  function visibleEntries() {
    var q = query.trim().toLowerCase();
    return entries.filter(function (e) {
      if (filter === 'projects' && e.type !== 'project') return false;
      if (filter === 'registrations' && e.type !== 'registration') return false;
      if (filter === 'works' && !(e.type === 'project' && e.machineStatus === 'works')) return false;
      if (filter === 'limited' && !(e.type === 'project' && (e.machineStatus === 'limited' || e.machineStatus === 'broken'))) return false;
      if (!q) return true;
      var hay = [e.name, e.site, e.account, loc(e.what), loc(e.purpose), loc(e.usage),
        loc(e.machineReason), loc(e.freeNote), e.location, e.status, e.credLocation]
        .join(' ').toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function machineBadge(status) {
    if (status === 'works') return '<span class="badge badge-ok">' + escapeHtml(t('machine.works')) + '</span>';
    if (status === 'limited') return '<span class="badge badge-warn">' + escapeHtml(t('machine.limited')) + '</span>';
    if (status === 'broken') return '<span class="badge badge-bad">' + escapeHtml(t('machine.broken')) + '</span>';
    return '<span class="badge badge-neutral">' + escapeHtml(t('machine.unverified')) + '</span>';
  }

  function freeBadge(status) {
    if (status === 'free') return '<span class="badge badge-ok">' + escapeHtml(t('free.free')) + '</span>';
    if (status === 'free-tier') return '<span class="badge badge-accent">' + escapeHtml(t('free.freeTier')) + '</span>';
    return '<span class="badge badge-warn">' + escapeHtml(t('free.paid')) + '</span>';
  }

  function regBadge(status) {
    if (status === 'active') return '<span class="badge badge-ok">' + escapeHtml(t('reg.active')) + '</span>';
    if (status === 'pending') return '<span class="badge badge-warn">' + escapeHtml(t('reg.pending')) + '</span>';
    return '<span class="badge badge-neutral">' + escapeHtml(t('reg.closed')) + '</span>';
  }

  function field(label, value, mono) {
    if (value == null || String(value).trim() === '') return '';
    return '<div><dt>' + escapeHtml(label) + '</dt><dd' + (mono ? ' class="mono"' : '') + '>' +
      escapeHtml(value) + '</dd></div>';
  }

  // ---------- rendering ----------
  function renderStats() {
    var today = todayLocal();
    var tp = entries.filter(function (e) { return e.type === 'project' && e.date === today; });
    var works = tp.filter(function (e) { return e.machineStatus === 'works'; }).length;
    var tr = entries.filter(function (e) { return e.type === 'registration' && e.date === today; });
    var totalP = entries.filter(function (e) { return e.type === 'project'; }).length;
    var totalR = entries.filter(function (e) { return e.type === 'registration'; }).length;
    $('statTodayProjects').textContent = tp.length;
    $('statWorks').textContent = works + '/' + tp.length;
    $('statTodayRegs').textContent = tr.length;
    $('statTotal').textContent = entries.length;
    $('statTotalLabel').textContent = t('stats.total');
    $('statTotalSub').textContent = totalP + ' ' + t('stats.totalProjects') + ' · ' + totalR + ' ' + t('stats.totalRegs');
  }

  function renderSync() {
    var last = getLastSync();
    $('syncText').textContent = t('sync.auto');
    $('syncLast').textContent = t('sync.last') + ': ' + (last || t('sync.never'));
    $('syncBtn').textContent = t('sync.now');
  }

  function renderFilters() {
    var wrap = $('filters');
    wrap.innerHTML = '';
    FILTERS.forEach(function (f) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (filter === f ? ' active' : '');
      b.textContent = t('filter.' + f);
      b.addEventListener('click', function () { filter = f; render(); });
      wrap.appendChild(b);
    });
  }

  function dateLabel(dateStr) {
    var today = todayLocal();
    var y = new Date();
    y.setDate(y.getDate() - 1);
    var yStr = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0');
    if (dateStr === today) return dateStr + ' · ' + t('date.today');
    if (dateStr === yStr) return dateStr + ' · ' + t('date.yesterday');
    return dateStr;
  }

  function cardHtml(e) {
    var example = e.isExample ? ' <span class="badge badge-neutral">' + escapeHtml(t('badge.example')) + '</span>' : '';
    if (e.type === 'project') {
      return '<article class="card">' +
        '<div class="card-head"><div class="card-title">' +
        '<div class="kind">' + escapeHtml(t('section.projects')) + '</div>' +
        '<h3>' + escapeHtml(e.name || '') + '</h3>' +
        '</div></div>' +
        '<div class="badges">' + machineBadge(e.machineStatus) + freeBadge(e.freeStatus) + example + '</div>' +
        '<dl class="fields">' +
        field(t('labels.what'), loc(e.what)) +
        field(t('labels.purpose'), loc(e.purpose)) +
        field(t('labels.usage'), loc(e.usage)) +
        field(t('labels.machine'), loc(e.machineReason)) +
        field(t('labels.free'), loc(e.freeNote)) +
        field(t('labels.location'), e.location, true) +
        '</dl>' +
        '<div class="card-actions">' +
        '<button class="btn btn-small" type="button" data-edit="' + e.id + '">' + escapeHtml(t('actions.edit')) + '</button>' +
        '<button class="btn btn-small btn-danger" type="button" data-del="' + e.id + '">' + escapeHtml(t('actions.delete')) + '</button>' +
        '</div></article>';
    }
    return '<article class="card">' +
      '<div class="card-head"><div class="card-title">' +
      '<div class="kind">' + escapeHtml(t('section.registrations')) + '</div>' +
      '<h3>' + escapeHtml(e.site || '') + '</h3>' +
      '</div></div>' +
      '<div class="badges">' + regBadge(e.status) + example + '</div>' +
      '<dl class="fields">' +
      field(t('labels.account'), e.account, true) +
      field(t('labels.status'), t('reg.' + (e.status || 'active'))) +
      field(t('labels.cred'), e.credLocation) +
      '</dl>' +
      '<div class="card-actions">' +
      '<button class="btn btn-small" type="button" data-edit="' + e.id + '">' + escapeHtml(t('actions.edit')) + '</button>' +
      '<button class="btn btn-small btn-danger" type="button" data-del="' + e.id + '">' + escapeHtml(t('actions.delete')) + '</button>' +
      '</div></article>';
  }

  function renderList() {
    var list = visibleEntries();
    var root = $('entriesRoot');
    root.innerHTML = '';
    var empty = $('emptyState');
    var hasAny = entries.length > 0;
    empty.hidden = list.length > 0;
    if (list.length === 0) {
      empty.querySelector('p').textContent = hasAny ? t('empty.noMatch') : t('empty.body');
      empty.querySelector('h2').textContent = t('empty.title');
      return;
    }
    // Group by date, newest first.
    var groups = {};
    list.forEach(function (e) { (groups[e.date] = groups[e.date] || []).push(e); });
    Object.keys(groups).sort().reverse().forEach(function (date) {
      var g = document.createElement('section');
      g.className = 'date-group';
      var projects = groups[date].filter(function (e) { return e.type === 'project'; }).length;
      var regs = groups[date].length - projects;
      g.innerHTML = '<div class="date-heading"><h2>' + escapeHtml(dateLabel(date)) + '</h2>' +
        '<span class="count">' + projects + ' ' + escapeHtml(t('stats.totalProjects')) +
        ' · ' + regs + ' ' + escapeHtml(t('stats.totalRegs')) + '</span></div>' +
        '<div class="entries">' + groups[date].map(cardHtml).join('') + '</div>';
      root.appendChild(g);
    });
    // Wire edit / delete buttons.
    root.querySelectorAll('[data-edit]').forEach(function (b) {
      b.addEventListener('click', function () { openEdit(b.getAttribute('data-edit')); });
    });
    root.querySelectorAll('[data-del]').forEach(function (b) {
      b.addEventListener('click', function () { deleteEntry(b.getAttribute('data-del')); });
    });
  }

  function applyI18n() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
    });
    $('searchInput').setAttribute('placeholder', t('search.placeholder'));
    var langBtn = $('langBtn');
    langBtn.textContent = t('app.langToggle');
    langBtn.setAttribute('title', t('app.langToggleTitle'));
    document.title = 'Install & Registration Log · ' + t('app.title');
  }

  function render() {
    applyI18n();
    renderStats();
    renderSync();
    renderFilters();
    renderList();
  }

  // ---------- CRUD ----------
  function openAdd(type) {
    $('entryForm').reset();
    $('fId').value = '';
    $('fType').value = type;
    $('fDate').value = todayLocal();
    $('projectFields').hidden = type !== 'project';
    $('regFields').hidden = type !== 'registration';
    $('modalTitle').textContent = t(type === 'project' ? 'modal.addProject' : 'modal.addReg');
    $('modalBackdrop').hidden = false;
  }

  function openEdit(id) {
    var e = entries.find(function (x) { return x.id === id; });
    if (!e) return;
    $('fId').value = e.id;
    $('fType').value = e.type;
    $('fDate').value = e.date || todayLocal();
    $('projectFields').hidden = e.type !== 'project';
    $('regFields').hidden = e.type !== 'registration';
    if (e.type === 'project') {
      $('fName').value = e.name || '';
      $('fWhat').value = loc(e.what);
      $('fPurpose').value = loc(e.purpose);
      $('fUsage').value = loc(e.usage);
      $('fMachine').value = e.machineStatus || 'unverified';
      $('fFree').value = e.freeStatus || 'free';
      $('fMachineReason').value = loc(e.machineReason);
      $('fFreeNote').value = loc(e.freeNote);
      $('fLocation').value = e.location || '';
      $('modalTitle').textContent = t('modal.editProject');
    } else {
      $('fSite').value = e.site || '';
      $('fAccount').value = e.account || '';
      $('fStatus').value = e.status || 'active';
      $('fCred').value = e.credLocation || '';
      $('modalTitle').textContent = t('modal.editReg');
    }
    $('modalBackdrop').hidden = false;
  }

  function closeModal() { $('modalBackdrop').hidden = true; }

  function deleteEntry(id) {
    if (!window.confirm(t('confirm.delete'))) return;
    entries = entries.filter(function (e) { return e.id !== id; });
    save();
    render();
  }

  function submitForm(ev) {
    ev.preventDefault();
    var id = $('fId').value || uid();
    var type = $('fType').value;
    var existing = entries.find(function (e) { return e.id === id; });
    var rec = existing || { id: id, type: type };
    rec.date = $('fDate').value || todayLocal();
    rec.isExample = false;
    if (type === 'project') {
      rec.name = $('fName').value.trim();
      rec.what = $('fWhat').value.trim();
      rec.purpose = $('fPurpose').value.trim();
      rec.usage = $('fUsage').value.trim();
      rec.machineStatus = $('fMachine').value;
      rec.freeStatus = $('fFree').value;
      rec.machineReason = $('fMachineReason').value.trim();
      rec.freeNote = $('fFreeNote').value.trim();
      rec.location = $('fLocation').value.trim();
    } else {
      rec.site = $('fSite').value.trim();
      rec.account = $('fAccount').value.trim();
      rec.status = $('fStatus').value;
      // Credential location only — never a password, key, or token.
      rec.credLocation = $('fCred').value.trim();
    }
    if (!existing) entries.push(rec);
    save();
    closeModal();
    render();
  }

  // ---------- export ----------
  function download(filename, text, mime) {
    var blob = new Blob([text], { type: mime || 'text/plain;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  function exportJson() {
    download('muse-install-registration-log-' + todayLocal() + '.json',
      JSON.stringify(entries, null, 2), 'application/json');
  }

  function mdValue(v) { return String(loc(v) || '').replace(/\n/g, ' '); }

  function exportMd() {
    var lines = ['# ' + t('app.title'), ''];
    var groups = {};
    entries.forEach(function (e) { (groups[e.date] = groups[e.date] || []).push(e); });
    Object.keys(groups).sort().reverse().forEach(function (date) {
      lines.push('## ' + date, '');
      groups[date].forEach(function (e) {
        if (e.type === 'project') {
          lines.push('### ' + (e.name || ''));
          lines.push('- ' + t('labels.what') + ': ' + mdValue(e.what));
          lines.push('- ' + t('labels.purpose') + ': ' + mdValue(e.purpose));
          lines.push('- ' + t('labels.usage') + ': ' + mdValue(e.usage));
          lines.push('- ' + t('labels.machine') + ': ' + t('machine.' + (e.machineStatus || 'unverified')) +
            (mdValue(e.machineReason) ? ' — ' + mdValue(e.machineReason) : ''));
          lines.push('- ' + t('labels.free') + ': ' + t('free.' + (e.freeStatus || 'free')) +
            (mdValue(e.freeNote) ? ' — ' + mdValue(e.freeNote) : ''));
          if (e.location) lines.push('- ' + t('labels.location') + ': `' + e.location + '`');
        } else {
          lines.push('### ' + (e.site || ''));
          lines.push('- ' + t('labels.account') + ': `' + (e.account || '') + '`');
          lines.push('- ' + t('labels.status') + ': ' + t('reg.' + (e.status || 'active')));
          if (e.credLocation) lines.push('- ' + t('labels.cred') + ': ' + e.credLocation);
        }
        lines.push('');
      });
    });
    download('muse-install-registration-log-' + todayLocal() + '.md',
      lines.join('\n'), 'text/markdown;charset=utf-8');
  }

  // ---------- sync ----------
  function syncNow() {
    // Standalone mode: there is no server to sync from. Re-read local
    // storage (in case another tab changed it) and stamp the sync time.
    // In the Muse-hosted version this also pulls the day's new installs
    // and registrations into the log (daily 23:03 auto-sync).
    entries = load();
    var now = new Date();
    var ts = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' +
      String(now.getDate()).padStart(2, '0') + ' ' +
      String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    setLastSync(ts);
    render();
  }

  // ---------- init ----------
  function init() {
    entries = load();
    save(); // persist the seed on first run
    $('searchInput').addEventListener('input', function (ev) {
      query = ev.target.value;
      renderList();
    });
    $('addProjectBtn').addEventListener('click', function () { openAdd('project'); });
    $('addRegBtn').addEventListener('click', function () { openAdd('registration'); });
    $('exportJsonBtn').addEventListener('click', exportJson);
    $('exportMdBtn').addEventListener('click', exportMd);
    $('syncBtn').addEventListener('click', syncNow);
    $('cancelBtn').addEventListener('click', closeModal);
    $('entryForm').addEventListener('submit', submitForm);
    $('modalBackdrop').addEventListener('click', function (ev) {
      if (ev.target === $('modalBackdrop')) closeModal();
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') closeModal();
    });
    $('langBtn').addEventListener('click', function () {
      window.I18N.setLang(window.I18N.getLang() === 'zh' ? 'en' : 'zh');
      render();
    });
    // Keep multiple tabs in sync.
    window.addEventListener('storage', function (ev) {
      if (ev.key === STORE_KEY) { entries = load(); render(); }
    });
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
