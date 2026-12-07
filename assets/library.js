/* ==========================================================================
   个人笔记汇总 · 首页逻辑（左侧分类目录 + 全局搜索 + 同会话记忆）
   数据来源：assets/notes-data.js（window.LIBRARY_CONFIG / CATEGORIES / NOTES）
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var THEME_KEY = 'reading-library-theme';
  var VIEW_KEY = 'reading-library-view';
  var GROUP_KEY = 'reading-library-group';
  var RECENT_KEY = 'reading-library-recent';
  var READ_KEY = 'reading-library-read-ids';
  var SESSION_CAT_KEY = 'reading-library-session-cat';

  function storageGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function storageSet(key, val) {
    try { localStorage.setItem(key, val); } catch (e) {}
  }
  function storageRemove(key) {
    try { localStorage.removeItem(key); } catch (e) {}
  }
  function sessionGet(key) {
    try { return sessionStorage.getItem(key); } catch (e) { return null; }
  }
  function sessionSet(key, val) {
    try { sessionStorage.setItem(key, val); } catch (e) {}
  }

  /* ---------------------------- 主题切换 ---------------------------- */
  var toggles = document.querySelectorAll('.theme-toggle');

  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    toggles.forEach(function (b) {
      b.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
      b.setAttribute('title', t === 'dark' ? '切换到浅色主题' : '切换到深色主题');
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'dark' ? '#0d0f12' : '#f6f5f2');
  }

  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
  toggles.forEach(function (b) {
    b.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      storageSet(THEME_KEY, next);
    });
  });

  /* ---------------------------- 视图模式 ---------------------------- */
  var viewToggle = document.getElementById('view-toggle');
  var currentView = storageGet(VIEW_KEY) === 'compact' ? 'compact' : 'card';

  function applyView(v) {
    currentView = v === 'compact' ? 'compact' : 'card';
    root.setAttribute('data-view', currentView);
    if (viewToggle) {
      var isCompact = currentView === 'compact';
      viewToggle.setAttribute('aria-pressed', isCompact ? 'true' : 'false');
      viewToggle.setAttribute('title', isCompact ? '切换到卡片视图' : '切换到精简列表视图');
    }
  }
  applyView(currentView);
  if (viewToggle) {
    viewToggle.addEventListener('click', function () {
      var next = currentView === 'compact' ? 'card' : 'compact';
      applyView(next);
      storageSet(VIEW_KEY, next);
    });
  }

  /* ---------------------------- 内置图标库 ---------------------------- */
  var ICONS = {
    all: '<svg viewBox="0 0 24 24"><rect x="3.5" y="4" width="7" height="7" rx="1.6"/><rect x="13.5" y="4" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="6.5" rx="1.6"/></svg>',
    db: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="5.5" rx="7.5" ry="3"/><path d="M4.5 5.5v6.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V5.5"/><path d="M4.5 12v6.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V12"/></svg>',
    net: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M3.8 12h16.4M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5Z"/></svg>',
    flow: '<svg viewBox="0 0 24 24"><rect x="3.5" y="4" width="6.5" height="5.5" rx="1.4"/><rect x="14" y="14.5" width="6.5" height="5.5" rx="1.4"/><rect x="14" y="4" width="6.5" height="5.5" rx="1.4"/><path d="M10 6.8h4M17.2 9.5v5M6.8 9.5v7.8H14"/></svg>',
    algo: '<svg viewBox="0 0 24 24"><path d="M12 3.5 3.5 8 12 12.5 20.5 8 12 3.5Z"/><path d="M3.5 12.5 12 17l8.5-4.5M3.5 17 12 21.5 20.5 17"/></svg>',
    sys: '<svg viewBox="0 0 24 24"><rect x="4" y="4.5" width="16" height="15" rx="2.5"/><path d="M8 9.5l3 2.5-3 2.5M12.5 14.5H16"/></svg>',
    code: '<svg viewBox="0 0 24 24"><path d="m8.5 8-4 4 4 4M15.5 8l4 4-4 4M13.5 5.5l-3 13"/></svg>',
    book: '<svg viewBox="0 0 24 24"><path d="M5 4.5h10.5A2.5 2.5 0 0 1 18 7v12.5H6.5A1.5 1.5 0 0 1 5 18V4.5Z"/><path d="M5 17h13"/></svg>',
    def: '<svg viewBox="0 0 24 24"><path d="M6 3.5h9l4 4v13H6a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 6 3.5Z"/><path d="M14.5 3.5V8H19M8.5 12h7M8.5 16h5"/></svg>'
  };

  var ARROW_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  /* ---------------------------- 数据与分类整理 ---------------------------- */
  var config = window.LIBRARY_CONFIG || {};
  var notes = (window.NOTES || []).slice().sort(function (a, b) {
    return String(b.added || '').localeCompare(String(a.added || ''));
  });

  var listEl = document.getElementById('list');
  var sidebarEl = document.getElementById('sidebar');
  var sidebarNavEl = document.getElementById('sidebar-nav');
  var sidebarAllEl = document.getElementById('sidebar-all');
  var sidebarFootEl = document.getElementById('sidebar-foot');
  var mobileCatsEl = document.getElementById('mobile-cats');
  var menuToggleBtn = document.getElementById('menu-toggle');
  var sidebarCloseBtn = document.getElementById('sidebar-close');
  var sidebarBackdrop = document.getElementById('sidebar-backdrop');
  var brandHomeEl = document.getElementById('brand-home');

  var emptyEl = document.getElementById('empty');
  var emptyTitleEl = document.getElementById('empty-title');
  var emptySubEl = document.getElementById('empty-sub');
  var emptyResetBtn = document.getElementById('empty-reset');
  var resultEl = document.getElementById('result-line');
  var resetBtn = document.getElementById('reset-btn');
  var searchWrap = document.querySelector('.search');
  var searchInput = document.getElementById('search');
  var clearBtn = document.getElementById('search-clear');
  var brandCountEl = document.getElementById('brand-count');
  var eyebrowDotEl = document.getElementById('eyebrow-dot');
  var eyebrowTextEl = document.getElementById('eyebrow-text');
  var statUpdatedEl = document.getElementById('stat-updated');
  var pageTitleEl = document.getElementById('page-title');
  var mastheadSubEl = document.getElementById('masthead-sub');
  var recentSlotEl = document.getElementById('recent-slot');
  var groupSwitchEl = document.getElementById('group-switch');

  if (!listEl || !notes.length) return;

  // 构建可扩展分类表：先读显式 CATEGORIES，再对未显式注册的分类自动兜底
  var categories = [];
  var categoryMap = {};

  function registerCategory(cat) {
    if (!cat || !cat.id || categoryMap[cat.id]) return;
    var item = {
      id: String(cat.id),
      name: String(cat.name || cat.id),
      desc: String(cat.desc || ''),
      icon: cat.icon || 'def',
      tone: cat.tone || 'def'
    };
    categoryMap[item.id] = item;
    categories.push(item);
  }

  (window.CATEGORIES || []).forEach(registerCategory);

  function inferCategoryId(n) {
    if (n.category) {
      var id = String(n.category).trim();
      if (!categoryMap[id]) {
        registerCategory({ id: id, name: id, icon: 'def', tone: 'def' });
      }
      return id;
    }
    var hay = [n.kicker, (n.tags || []).join(' '), n.title].join(' ').toLowerCase();
    if (/mysql|数据库|sql|索引/.test(hay) && categoryMap.mysql) return 'mysql';
    if (/计算机网络|物理层|数据链路层|网络层|传输层|应用层/.test(hay) && categoryMap['cs-network']) return 'cs-network';
    if (/协议|http|tcp|udp|socket|网络/.test(hay) && categoryMap.protocol) return 'protocol';
    if (/linux|ubuntu|系统运维/.test(hay) && categoryMap.linux) return 'linux';
    if (!categoryMap.other) {
      registerCategory({ id: 'other', name: '其他笔记', desc: '未归类的复习笔记', icon: 'def', tone: 'def' });
    }
    return 'other';
  }

  function parseKicker(n, catObj) {
    var raw = String(n.kicker || '').trim();
    if (!raw) return { topic: catObj.name, sub: '' };
    var parts = raw.split(/\s*[·•/]\s*/);
    return {
      topic: parts[0] || catObj.name,
      sub: parts.slice(1).join(' · ')
    };
  }

  var metaById = {};
  var countByCat = {};
  categories.forEach(function (c) { countByCat[c.id] = 0; });

  notes.forEach(function (n) {
    var catId = inferCategoryId(n);
    var catObj = categoryMap[catId];
    var parsed = parseKicker(n, catObj);
    var hay = (parsed.sub + ' ' + (n.title || '')).toLowerCase();
    var iconKey = catObj.icon;
    if (catObj.tone === 'net' && /图解|流程/.test(hay)) iconKey = 'flow';

    metaById[n.id] = {
      categoryId: catId,
      categoryName: catObj.name,
      topic: parsed.topic,
      sub: parsed.sub,
      tone: catObj.tone,
      icon: ICONS[iconKey] || ICONS.def
    };
    countByCat[catId] = (countByCat[catId] || 0) + 1;
  });

  var defaultCategory = (config.defaultCategory && (config.defaultCategory === 'all' || categoryMap[config.defaultCategory]))
    ? config.defaultCategory
    : (categories[0] ? categories[0].id : 'all');

  function isValidCategory(id) {
    return id === 'all' || !!categoryMap[id];
  }

  function parseHashCategory() {
    var h = String(window.location.hash || '');
    var m = h.match(/^#cat=([a-z0-9_-]+)$/i);
    return m && isValidCategory(m[1]) ? m[1] : null;
  }

  function resolveInitialCategory() {
    var fromHash = parseHashCategory();
    if (fromHash) return fromHash;
    var fromSession = sessionGet(SESSION_CAT_KEY);
    if (fromSession && isValidCategory(fromSession)) return fromSession;
    return defaultCategory;
  }

  if (brandCountEl) brandCountEl.textContent = notes.length + ' 篇';
  if (sidebarFootEl) {
    sidebarFootEl.textContent = '共 ' + categories.length + ' 个分类 · ' + notes.length + ' 篇笔记';
  }

  /* ---------------------------- 工具函数 ---------------------------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function highlight(text, q) {
    var safe = esc(text);
    if (!q) return safe;
    var qSafe = esc(q);
    var idx = safe.toLowerCase().indexOf(qSafe.toLowerCase());
    if (idx < 0) return safe;
    return safe.slice(0, idx) + '<mark>' + safe.slice(idx, idx + qSafe.length) + '</mark>' + safe.slice(idx + qSafe.length);
  }

  function formatRelativeTime(ts) {
    if (!ts) return '';
    var diff = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (diff < 60) return '刚刚';
    if (diff < 3600) return Math.floor(diff / 60) + ' 分钟前';
    if (diff < 86400) return Math.floor(diff / 3600) + ' 小时前';
    var days = Math.floor(diff / 86400);
    if (days === 1) return '昨天';
    if (days < 30) return days + ' 天前';
    return '';
  }

  function getReadIds() {
    try {
      var arr = JSON.parse(storageGet(READ_KEY) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  var readSet = {};
  getReadIds().forEach(function (id) { readSet[id] = 1; });

  function recordVisit(id) {
    if (!id) return;
    readSet[id] = 1;
    storageSet(READ_KEY, JSON.stringify(Object.keys(readSet)));
    storageSet(RECENT_KEY, JSON.stringify({ id: id, ts: Date.now() }));
    // 同步记住当前分类，便于返回主页时定位
    sessionSet(SESSION_CAT_KEY, state.category);
  }

  /* ---------------------------- 抽屉开关（手机端） ---------------------------- */
  function setDrawerOpen(open) {
    if (!sidebarEl) return;
    var isOpen = !!open;
    sidebarEl.classList.toggle('is-open', isOpen);
    document.body.classList.toggle('drawer-open', isOpen);
    if (sidebarBackdrop) sidebarBackdrop.classList.toggle('show', isOpen);
    if (menuToggleBtn) menuToggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }

  if (menuToggleBtn) {
    menuToggleBtn.addEventListener('click', function () {
      setDrawerOpen(!sidebarEl.classList.contains('is-open'));
    });
  }
  if (sidebarCloseBtn) {
    sidebarCloseBtn.addEventListener('click', function () { setDrawerOpen(false); });
  }
  if (sidebarBackdrop) {
    sidebarBackdrop.addEventListener('click', function () { setDrawerOpen(false); });
  }

  /* ---------------------------- 最近阅读继续条 ---------------------------- */
  function renderRecentBanner() {
    if (!recentSlotEl) return;
    var raw = storageGet(RECENT_KEY);
    if (!raw) { recentSlotEl.hidden = true; return; }
    var rec = null;
    try { rec = JSON.parse(raw); } catch (e) { rec = null; }
    if (!rec || !rec.id) { recentSlotEl.hidden = true; return; }
    var target = notes.filter(function (n) { return n.id === rec.id; })[0];
    if (!target) { recentSlotEl.hidden = true; return; }

    var rel = formatRelativeTime(rec.ts);
    recentSlotEl.innerHTML =
      '<div class="recent-bar">' +
        '<a class="recent-link" href="' + esc(target.href) + '" data-id="' + esc(target.id) + '">' +
          '<span class="recent-pill">继续阅读</span>' +
          '<span class="recent-title">' + esc(target.title) + '</span>' +
          (rel ? '<span class="recent-time">' + esc(rel) + '</span>' : '') +
          '<span class="recent-go">' + ARROW_SVG + '</span>' +
        '</a>' +
        '<button class="recent-dismiss" type="button" aria-label="关闭继续阅读提示">' +
          '<svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></svg>' +
        '</button>' +
      '</div>';
    recentSlotEl.hidden = false;

    var dismiss = recentSlotEl.querySelector('.recent-dismiss');
    if (dismiss) {
      dismiss.addEventListener('click', function () {
        storageRemove(RECENT_KEY);
        recentSlotEl.hidden = true;
      });
    }
    var link = recentSlotEl.querySelector('.recent-link');
    if (link) {
      link.addEventListener('click', function (e) {
        handleNavigate(e, link, target.id);
      });
    }
  }

  /* ---------------------------- 状态与匹配 ---------------------------- */
  var state = {
    category: resolveInitialCategory(),
    q: '',
    group: storageGet(GROUP_KEY) === 'topic' ? 'topic' : 'time'
  };

  sessionSet(SESSION_CAT_KEY, state.category);

  function matchesSearch(n, q) {
    if (!q) return true;
    var m = metaById[n.id];
    var hay = [n.title, n.desc, n.kicker, m.categoryName, (n.tags || []).join(' ')].join(' ').toLowerCase();
    return hay.indexOf(q.toLowerCase()) > -1;
  }

  function switchCategory(catId, opts) {
    if (!isValidCategory(catId)) return;
    opts = opts || {};
    state.category = catId;
    sessionSet(SESSION_CAT_KEY, catId);

    // 主动切换分类时清空搜索，立刻看到该分类笔记
    if (opts.clearSearch !== false && state.q) {
      state.q = '';
      if (searchInput) searchInput.value = '';
    }

    if (opts.syncHash !== false) {
      var targetHash = '#cat=' + catId;
      if (window.location.hash !== targetHash) {
        try {
          if (window.history && history.replaceState) {
            history.replaceState(null, '', targetHash);
          } else {
            window.location.hash = targetHash;
          }
        } catch (e) {}
      }
    }

    setDrawerOpen(false);
    render();

    // 同步滚动手机端选中胶囊到可见区域
    if (mobileCatsEl) {
      var activePill = mobileCatsEl.querySelector('.mcat-pill.active');
      if (activePill && activePill.scrollIntoView) {
        try { activePill.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' }); } catch (e) {}
      }
    }
    if (opts.scrollTop !== false && window.scrollY > 120) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  /* ---------------------------- 构建目录导航 ---------------------------- */
  function buildSidebarButton(id, name, count, iconKey, tone) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cat-item';
    btn.setAttribute('data-cat', id);
    btn.setAttribute('data-tone', tone || 'def');
    btn.setAttribute('aria-current', 'false');
    btn.innerHTML =
      '<span class="cat-icon" aria-hidden="true">' + (ICONS[iconKey] || ICONS.def) + '</span>' +
      '<span class="cat-name">' + esc(name) + '</span>' +
      '<span class="cat-count">' + count + '</span>';
    btn.addEventListener('click', function () {
      switchCategory(id);
    });
    return btn;
  }

  function buildMobilePill(id, name, count, tone) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mcat-pill';
    btn.setAttribute('data-cat', id);
    btn.setAttribute('data-tone', tone || 'def');
    btn.setAttribute('aria-pressed', 'false');
    btn.innerHTML =
      '<span class="mcat-dot" aria-hidden="true"></span>' +
      '<span>' + esc(name) + '</span>' +
      '<span class="mcat-count">' + count + '</span>';
    btn.addEventListener('click', function () {
      switchCategory(id);
    });
    return btn;
  }

  function renderNavSkeleton() {
    if (sidebarNavEl) {
      sidebarNavEl.innerHTML = '';
      categories.forEach(function (c) {
        sidebarNavEl.appendChild(buildSidebarButton(c.id, c.name, countByCat[c.id] || 0, c.icon, c.tone));
      });
    }
    if (sidebarAllEl) {
      sidebarAllEl.innerHTML = '';
      sidebarAllEl.appendChild(buildSidebarButton('all', '全部笔记', notes.length, 'all', 'def'));
    }
    if (mobileCatsEl) {
      mobileCatsEl.innerHTML = '';
      categories.forEach(function (c) {
        mobileCatsEl.appendChild(buildMobilePill(c.id, c.name, countByCat[c.id] || 0, c.tone));
      });
      mobileCatsEl.appendChild(buildMobilePill('all', '全部', notes.length, 'def'));
    }
  }

  /* ---------------------------- 卡片构建 ---------------------------- */
  function buildCard(n, q) {
    var m = metaById[n.id];
    var a = document.createElement('a');
    a.className = 'card';
    a.href = n.href;
    a.setAttribute('data-id', n.id || '');
    a.setAttribute('data-theme-tone', m.tone);

    var kickerHtml = esc(m.categoryName) + (m.sub ? '<span class="kicker-sub"> · ' + esc(m.sub) + '</span>' : '');
    var tagsHtml = (n.tags || []).map(function (t) {
      var matched = q && t.toLowerCase().indexOf(q.toLowerCase()) > -1;
      return '<span class="tag' + (matched ? ' is-matched' : '') + '">' + esc(t) + '</span>';
    }).join('');

    var compactMeta = [m.categoryName, n.minutes].filter(Boolean).join(' · ');
    var isRead = !!readSet[n.id];

    a.innerHTML =
      '<div class="card-top">' +
        '<div class="card-topic">' +
          '<span class="card-icon" aria-hidden="true">' + m.icon + '</span>' +
          '<span class="card-kicker">' + kickerHtml + '</span>' +
        '</div>' +
        (n.minutes ? '<span class="card-time">' + esc(n.minutes) + '</span>' : '') +
      '</div>' +
      '<div class="card-main">' +
        '<h2 class="card-title">' + highlight(n.title, q) + '</h2>' +
        '<p class="card-desc">' + highlight(n.desc, q) + '</p>' +
        '<div class="card-compact-sub">' + esc(compactMeta) + '</div>' +
      '</div>' +
      '<div class="card-bottom">' +
        (tagsHtml ? '<div class="card-tags">' + tagsHtml + '</div>' : '') +
        '<div class="card-meta">' +
          '<div class="card-meta-left">' +
            '<span class="card-date">' + esc(n.added || '') + '</span>' +
            (isRead ? '<span class="card-read-badge">已读</span>' : '') +
          '</div>' +
          '<span class="card-go"><span class="card-go-label">阅读</span>' + ARROW_SVG + '</span>' +
        '</div>' +
      '</div>';

    return a;
  }

  /* ---------------------------- 主渲染 ---------------------------- */
  function updateMasthead(activeNotes, isSearching) {
    var catObj = state.category === 'all' ? null : categoryMap[state.category];
    var tone = isSearching ? 'def' : (catObj ? catObj.tone : 'def');

    if (eyebrowDotEl) eyebrowDotEl.setAttribute('data-tone', tone);

    if (isSearching) {
      if (eyebrowTextEl) eyebrowTextEl.textContent = 'GLOBAL SEARCH';
      if (pageTitleEl) pageTitleEl.textContent = '全局搜索';
      if (mastheadSubEl) mastheadSubEl.textContent = '正在全库 ' + notes.length + ' 篇笔记中检索，清空关键词即可回到「' + (catObj ? catObj.name : '全部笔记') + '」';
    } else if (catObj) {
      var idx = categories.indexOf(catObj) + 1;
      var num = (idx < 10 ? '0' : '') + idx;
      if (eyebrowTextEl) eyebrowTextEl.textContent = 'DIRECTORY · ' + num;
      if (pageTitleEl) pageTitleEl.textContent = catObj.name;
      if (mastheadSubEl) mastheadSubEl.textContent = catObj.desc || ('收录 ' + activeNotes.length + ' 篇「' + catObj.name + '」复习笔记');
    } else {
      if (eyebrowTextEl) eyebrowTextEl.textContent = 'ALL NOTES';
      if (pageTitleEl) pageTitleEl.textContent = '全部笔记';
      var preview = categories.map(function (c) { return c.name; }).join('、');
      if (mastheadSubEl) mastheadSubEl.textContent = '收录 ' + notes.length + ' 篇复习资料，涵盖 ' + preview + ' 等 ' + categories.length + ' 个分类';
    }

    if (statUpdatedEl) {
      var latest = activeNotes[0] && activeNotes[0].added ? activeNotes[0].added : (notes[0] && notes[0].added);
      statUpdatedEl.textContent = latest ? ('更新于 ' + latest) : '';
    }
  }

  function updateNavActive(isSearching) {
    if (sidebarEl) sidebarEl.classList.toggle('is-searching', isSearching);

    Array.prototype.forEach.call(document.querySelectorAll('.cat-item'), function (btn) {
      var on = btn.getAttribute('data-cat') === state.category;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-current', on ? 'page' : 'false');
    });

    Array.prototype.forEach.call(document.querySelectorAll('.mcat-pill'), function (btn) {
      var on = btn.getAttribute('data-cat') === state.category;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function updateGroupButtons(showSwitch) {
    if (!groupSwitchEl) return;
    groupSwitchEl.hidden = !showSwitch;
    if (!showSwitch) return;
    Array.prototype.forEach.call(groupSwitchEl.querySelectorAll('.seg-btn'), function (btn) {
      var on = btn.getAttribute('data-group') === state.group;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function render() {
    var q = state.q.trim();
    var isSearching = !!q;

    // 搜索时全局检索；平时只展示当前分类（或全部）
    var filtered = isSearching
      ? notes.filter(function (n) { return matchesSearch(n, q); })
      : (state.category === 'all'
          ? notes
          : notes.filter(function (n) { return metaById[n.id].categoryId === state.category; }));

    var showGroupSwitch = !isSearching && state.category === 'all';

    updateNavActive(isSearching);
    updateMasthead(filtered, isSearching);
    updateGroupButtons(showGroupSwitch);

    listEl.innerHTML = '';
    var frag = document.createDocumentFragment();

    if (filtered.length > 0) {
      if (showGroupSwitch && state.group === 'topic') {
        categories.forEach(function (cat) {
          var groupNotes = filtered.filter(function (n) { return metaById[n.id].categoryId === cat.id; });
          if (!groupNotes.length) return;
          var section = document.createElement('div');
          section.className = 'topic-group';
          section.innerHTML =
            '<div class="topic-head" style="--topic-fg:var(--t-' + cat.tone + ');--topic-bg:var(--t-' + cat.tone + '-bg)">' +
              '<span class="topic-head-badge" aria-hidden="true">' + (ICONS[cat.icon] || ICONS.def) + '</span>' +
              '<h3 class="topic-head-title">' + esc(cat.name) + '</h3>' +
              '<span class="topic-head-count">' + groupNotes.length + ' 篇</span>' +
              '<span class="topic-head-rule" aria-hidden="true"></span>' +
            '</div>';
          var grid = document.createElement('div');
          grid.className = 'cards-grid';
          groupNotes.forEach(function (n) { grid.appendChild(buildCard(n, q)); });
          section.appendChild(grid);
          frag.appendChild(section);
        });
      } else {
        var grid = document.createElement('div');
        grid.className = 'cards-grid';
        filtered.forEach(function (n) { grid.appendChild(buildCard(n, q)); });
        frag.appendChild(grid);
      }
      listEl.appendChild(frag);
    }

    var isEmpty = filtered.length === 0;
    emptyEl.classList.toggle('show', isEmpty);
    if (isEmpty) {
      if (isSearching) {
        if (emptyTitleEl) emptyTitleEl.textContent = '没有找到匹配的笔记';
        if (emptySubEl) emptySubEl.textContent = '换个关键词试试，或清空搜索返回原分类';
        if (emptyResetBtn) emptyResetBtn.textContent = '清空搜索';
      } else {
        var emptyCatName = categoryMap[state.category] ? categoryMap[state.category].name : '当前分类';
        if (emptyTitleEl) emptyTitleEl.textContent = '「' + emptyCatName + '」下还没有笔记';
        if (emptySubEl) emptySubEl.textContent = '你可以切到全部笔记浏览，或稍后在 notes-data.js 中补充';
        if (emptyResetBtn) emptyResetBtn.textContent = '查看全部笔记';
      }
    }

    if (resetBtn) resetBtn.hidden = !isSearching;

    if (resultEl) {
      if (isSearching) {
        resultEl.innerHTML =
          '<span class="search-scope-badge">全库</span>' +
          '找到 <b>' + filtered.length + '</b> 篇 · “' + esc(q) + '”';
      } else if (state.category === 'all') {
        resultEl.innerHTML = '共 <b>' + filtered.length + '</b> 篇笔记';
      } else {
        var curName = categoryMap[state.category] ? categoryMap[state.category].name : '';
        resultEl.innerHTML = esc(curName) + ' · 共 <b>' + filtered.length + '</b> 篇';
      }
    }

    if (searchWrap) searchWrap.classList.toggle('has-value', !!searchInput.value);
  }

  function clearSearch() {
    state.q = '';
    if (searchInput) searchInput.value = '';
    render();
  }

  /* ---------------------------- 交互绑定 ---------------------------- */
  if (brandHomeEl) {
    brandHomeEl.addEventListener('click', function (e) {
      e.preventDefault();
      switchCategory(defaultCategory, { clearSearch: true, scrollTop: true });
    });
  }

  searchInput.addEventListener('input', function () {
    state.q = searchInput.value;
    render();
  });
  searchInput.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      clearSearch();
      searchInput.blur();
    }
  });
  clearBtn.addEventListener('click', function () {
    clearSearch();
    searchInput.focus();
  });
  if (resetBtn) resetBtn.addEventListener('click', clearSearch);
  if (emptyResetBtn) {
    emptyResetBtn.addEventListener('click', function () {
      if (state.q.trim()) {
        clearSearch();
      } else {
        switchCategory('all');
      }
    });
  }

  if (groupSwitchEl) {
    groupSwitchEl.addEventListener('click', function (e) {
      var btn = e.target.closest && e.target.closest('.seg-btn');
      if (!btn) return;
      var next = btn.getAttribute('data-group') === 'topic' ? 'topic' : 'time';
      if (next === state.group) return;
      state.group = next;
      storageSet(GROUP_KEY, next);
      render();
    });
  }

  // 快捷键 `/` 或 Cmd/Ctrl+K 聚焦搜索；Esc 关闭移动端抽屉
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && sidebarEl && sidebarEl.classList.contains('is-open')) {
      setDrawerOpen(false);
      return;
    }
    var active = document.activeElement;
    var inInput = active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable);
    if (e.key === '/' && !inInput && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      searchInput.focus();
    } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    }
  });

  // 监听 URL hash 变化（支持浏览器前进/后退或直接带 #cat=xxx 打开）
  window.addEventListener('hashchange', function () {
    var hashCat = parseHashCategory();
    if (hashCat && hashCat !== state.category) {
      switchCategory(hashCat, { syncHash: false, scrollTop: false });
    }
  });

  /* ---------------------- 跳转加速与点击反馈 ---------------------- */
  var assetVersion = (document.querySelector('meta[name="asset-version"]') || {}).content || '';
  var prefetched = {};

  function prefetch(url) {
    if (!url || prefetched[url]) return;
    prefetched[url] = 1;
    var link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = url;
    document.head.appendChild(link);
  }

  function warmSharedAssets() {
    if (!assetVersion) return;
    prefetch('assets/note.css?v=' + assetVersion);
    prefetch('assets/note.js?v=' + assetVersion);
  }

  function warmLink(el) {
    if (!el) return;
    prefetch(el.getAttribute('href'));
    warmSharedAssets();
  }

  if (window.HTMLScriptElement && HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules')) {
    try {
      var rules = document.createElement('script');
      rules.type = 'speculationrules';
      rules.textContent = JSON.stringify({
        prerender: [{ source: 'list', urls: notes.map(function (n) { return n.href; }), eagerness: 'moderate' }]
      });
      document.head.appendChild(rules);
    } catch (e) {}
  }

  ['pointerenter', 'touchstart', 'focusin'].forEach(function (evt) {
    listEl.addEventListener(evt, function (e) {
      warmLink(e.target.closest && e.target.closest('.card'));
    }, { passive: true });
  });

  var idle = window.requestIdleCallback || function (fn) { return setTimeout(fn, 1200); };
  idle(function () {
    notes.slice(0, 2).forEach(function (n) { prefetch(n.href); });
    warmSharedAssets();
  });

  function handleNavigate(e, linkEl, id) {
    if (!linkEl || e.defaultPrevented) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      recordVisit(id);
      return;
    }
    var href = linkEl.getAttribute('href');
    if (!href) return;
    e.preventDefault();
    recordVisit(id);
    if (linkEl.classList.contains('card')) {
      linkEl.classList.add('is-loading');
      var goLabel = linkEl.querySelector('.card-go-label');
      if (goLabel) goLabel.textContent = '打开中…';
    }
    var bar = document.getElementById('loadbar');
    if (bar) bar.classList.add('show');
    warmLink(linkEl);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { window.location.href = href; });
    });
  }

  listEl.addEventListener('click', function (e) {
    var card = e.target.closest && e.target.closest('.card');
    if (!card) return;
    handleNavigate(e, card, card.getAttribute('data-id'));
  });

  // 浏览器返回（含 bfcache）时恢复卡片状态、刷新最近阅读条并同步同会话分类
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) {
      document.querySelectorAll('.card.is-loading').forEach(function (card) {
        card.classList.remove('is-loading');
        var goLabel = card.querySelector('.card-go-label');
        if (goLabel) goLabel.textContent = '阅读';
      });
      var bar = document.getElementById('loadbar');
      if (bar) bar.classList.remove('show');
    }
    renderRecentBanner();
  });

  renderNavSkeleton();
  renderRecentBanner();
  render();
})();
