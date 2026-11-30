/* ==========================================================================
   手机复习阅读库 · 首页逻辑
   数据来源：assets/notes-data.js（window.NOTES）
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var THEME_KEY = 'reading-library-theme';
  var VIEW_KEY = 'reading-library-view';
  var GROUP_KEY = 'reading-library-group';
  var RECENT_KEY = 'reading-library-recent';
  var READ_KEY = 'reading-library-read-ids';

  function storageGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function storageSet(key, val) {
    try { localStorage.setItem(key, val); } catch (e) {}
  }
  function storageRemove(key) {
    try { localStorage.removeItem(key); } catch (e) {}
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

  /* ---------------------------- 数据整理 ---------------------------- */
  var notes = (window.NOTES || []).slice().sort(function (a, b) {
    return String(b.added || '').localeCompare(String(a.added || ''));
  });

  var listEl = document.getElementById('list');
  var filtersEl = document.getElementById('filters');
  var emptyEl = document.getElementById('empty');
  var resultEl = document.getElementById('result-line');
  var resetBtn = document.getElementById('reset-btn');
  var emptyResetBtn = document.getElementById('empty-reset');
  var searchWrap = document.querySelector('.search');
  var searchInput = document.getElementById('search');
  var clearBtn = document.getElementById('search-clear');
  var brandCountEl = document.getElementById('brand-count');
  var statUpdatedEl = document.getElementById('stat-updated');
  var mastheadSubEl = document.getElementById('masthead-sub');
  var recentSlotEl = document.getElementById('recent-slot');
  var groupSwitchEl = document.getElementById('group-switch');

  if (!listEl || !notes.length) return;

  /* ------------------------ 专题自动识别与图标 ------------------------ */
  var ICONS = {
    db: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="5.5" rx="7.5" ry="3"/><path d="M4.5 5.5v6.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V5.5"/><path d="M4.5 12v6.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V12"/></svg>',
    net: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M3.8 12h16.4M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5Z"/></svg>',
    flow: '<svg viewBox="0 0 24 24"><rect x="3.5" y="4" width="6.5" height="5.5" rx="1.4"/><rect x="14" y="14.5" width="6.5" height="5.5" rx="1.4"/><rect x="14" y="4" width="6.5" height="5.5" rx="1.4"/><path d="M10 6.8h4M17.2 9.5v5M6.8 9.5v7.8H14"/></svg>',
    algo: '<svg viewBox="0 0 24 24"><path d="M12 3.5 3.5 8 12 12.5 20.5 8 12 3.5Z"/><path d="M3.5 12.5 12 17l8.5-4.5M3.5 17 12 21.5 20.5 17"/></svg>',
    sys: '<svg viewBox="0 0 24 24"><rect x="4" y="4.5" width="16" height="15" rx="2.5"/><path d="M8 9.5l3 2.5-3 2.5M12.5 14.5H16"/></svg>',
    def: '<svg viewBox="0 0 24 24"><path d="M6 3.5h9l4 4v13H6a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 6 3.5Z"/><path d="M14.5 3.5V8H19M8.5 12h7M8.5 16h5"/></svg>'
  };

  var ARROW_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  function parseKicker(n) {
    var raw = String(n.kicker || '').trim();
    if (!raw) {
      var fallback = (n.tags && n.tags[0]) ? n.tags[0] : '其他笔记';
      return { topic: fallback, sub: '' };
    }
    var parts = raw.split(/\s*[·•/]\s*/);
    return {
      topic: parts[0] || '其他笔记',
      sub: parts.slice(1).join(' · ')
    };
  }

  function resolveMeta(n) {
    var parsed = parseKicker(n);
    var hay = (parsed.topic + ' ' + parsed.sub + ' ' + (n.tags || []).join(' ') + ' ' + (n.title || '')).toLowerCase();
    var tone = 'def';
    var iconKey = 'def';

    if (/数据库|mysql|sql|redis|索引|pg|postgres|mongo/.test(hay)) {
      tone = 'db';
      iconKey = 'db';
    } else if (/网络|http|tcp|udp|ip|dns|socket|tls|ssl/.test(hay)) {
      tone = 'net';
      iconKey = /图解|流程/.test(hay) ? 'flow' : 'net';
    } else if (/算法|数据结构|刷题|leetcode|树|图论/.test(hay)) {
      tone = 'algo';
      iconKey = 'algo';
    } else if (/系统|linux|os|并发|架构|docker|k8s|jvm|python|go|java/.test(hay)) {
      tone = 'sys';
      iconKey = 'sys';
    }

    return {
      topic: parsed.topic,
      sub: parsed.sub,
      tone: tone,
      icon: ICONS[iconKey] || ICONS.def
    };
  }

  var metaById = {};
  var topicOrder = [];
  var topicMetaMap = {};
  notes.forEach(function (n) {
    var m = resolveMeta(n);
    metaById[n.id] = m;
    if (!topicMetaMap[m.topic]) {
      topicMetaMap[m.topic] = m;
      topicOrder.push(m.topic);
    }
  });

  /* ------------------------ 标签与头部统计 ------------------------ */
  var allTags = [];
  var seenTag = {};
  notes.forEach(function (n) {
    (n.tags || []).forEach(function (t) {
      if (!t || seenTag[t]) return;
      seenTag[t] = 1;
      allTags.push(t);
    });
  });

  function countByTag(tag) {
    return notes.filter(function (n) { return (n.tags || []).indexOf(tag) > -1; }).length;
  }
  allTags.sort(function (a, b) { return countByTag(b) - countByTag(a) || a.localeCompare(b); });

  if (brandCountEl) brandCountEl.textContent = notes.length + ' 篇';
  if (statUpdatedEl && notes[0] && notes[0].added) {
    statUpdatedEl.textContent = '更新于 ' + notes[0].added;
  }
  if (mastheadSubEl) {
    var topicPreview = topicOrder.slice(0, 3).join('、');
    mastheadSubEl.textContent =
      '收录 ' + notes.length + ' 篇复习资料，涵盖 ' + topicPreview +
      (topicOrder.length > 3 ? ' 等 ' + topicOrder.length + ' 个专题' : ' · ' + allTags.length + ' 个标签');
  }

  /* ------------------------ 工具函数 ------------------------ */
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
  }

  /* ------------------------ 最近阅读继续条 ------------------------ */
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

  /* ------------------------ 状态与过滤 ------------------------ */
  var state = {
    tag: '*',
    q: '',
    group: storageGet(GROUP_KEY) === 'topic' ? 'topic' : 'time'
  };

  function matches(n, tag, q) {
    if (tag !== '*' && (n.tags || []).indexOf(tag) === -1) return false;
    if (!q) return true;
    var hay = [n.title, n.desc, n.kicker, (n.tags || []).join(' ')].join(' ').toLowerCase();
    return hay.indexOf(q.toLowerCase()) > -1;
  }

  function countFor(tag) {
    return notes.filter(function (n) { return matches(n, tag, state.q.trim()); }).length;
  }

  /* ------------------------ 卡片构建 ------------------------ */
  function buildCard(n, q) {
    var m = metaById[n.id];
    var a = document.createElement('a');
    a.className = 'card';
    a.href = n.href;
    a.setAttribute('data-id', n.id || '');
    a.setAttribute('data-theme-tone', m.tone);

    var kickerHtml = esc(m.topic) + (m.sub ? '<span class="kicker-sub"> · ' + esc(m.sub) + '</span>' : '');
    var tagsHtml = (n.tags || []).map(function (t) {
      var matched = (state.tag !== '*' && t === state.tag) || (q && t.toLowerCase().indexOf(q.toLowerCase()) > -1);
      return '<span class="tag' + (matched ? ' is-matched' : '') + '">' + esc(t) + '</span>';
    }).join('');

    var compactMeta = [m.topic, n.minutes].filter(Boolean).join(' · ');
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

  /* ------------------------ 渲染筛选按钮与列表 ------------------------ */
  function renderChips() {
    filtersEl.innerHTML = '';
    var items = [{ tag: '*', label: '全部' }].concat(allTags.map(function (t) {
      return { tag: t, label: t };
    }));
    items.forEach(function (it) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.setAttribute('data-tag', it.tag);
      b.setAttribute('aria-pressed', 'false');
      b.innerHTML = '<span>' + esc(it.label) + '</span><span class="chip-count">' + countFor(it.tag) + '</span>';
      b.addEventListener('click', function () {
        state.tag = it.tag;
        render();
      });
      filtersEl.appendChild(b);
    });
  }

  function updateGroupButtons() {
    if (!groupSwitchEl) return;
    Array.prototype.forEach.call(groupSwitchEl.querySelectorAll('.seg-btn'), function (btn) {
      var on = btn.getAttribute('data-group') === state.group;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function render() {
    var q = state.q.trim();
    var filtered = notes.filter(function (n) { return matches(n, state.tag, q); });

    listEl.innerHTML = '';
    var frag = document.createDocumentFragment();

    if (filtered.length > 0) {
      if (state.group === 'topic') {
        topicOrder.forEach(function (topic) {
          var groupNotes = filtered.filter(function (n) { return metaById[n.id].topic === topic; });
          if (!groupNotes.length) return;
          var tm = topicMetaMap[topic];
          var section = document.createElement('div');
          section.className = 'topic-group';
          section.innerHTML =
            '<div class="topic-head" style="--topic-fg:var(--t-' + tm.tone + ');--topic-bg:var(--t-' + tm.tone + '-bg)">' +
              '<span class="topic-head-badge" aria-hidden="true">' + tm.icon + '</span>' +
              '<h3 class="topic-head-title">' + esc(topic) + '</h3>' +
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

    // 更新筛选 chip 状态与数量
    Array.prototype.forEach.call(filtersEl.querySelectorAll('.chip'), function (chip) {
      var tag = chip.getAttribute('data-tag');
      var on = tag === state.tag;
      chip.classList.toggle('active', on);
      chip.setAttribute('aria-pressed', on ? 'true' : 'false');
      var count = chip.querySelector('.chip-count');
      if (count) count.textContent = countFor(tag);
    });

    updateGroupButtons();

    var hasFilter = state.tag !== '*' || !!q;
    emptyEl.classList.toggle('show', filtered.length === 0);
    if (resetBtn) resetBtn.hidden = !hasFilter;

    if (resultEl) {
      var parts = ['显示 <b>' + filtered.length + '</b> 篇'];
      if (state.tag !== '*') parts.push('标签「' + esc(state.tag) + '」');
      if (q) parts.push('“' + esc(q) + '”');
      resultEl.innerHTML = parts.join(' · ');
    }

    if (searchWrap) searchWrap.classList.toggle('has-value', !!searchInput.value);
  }

  function resetAllFilters() {
    state.tag = '*';
    state.q = '';
    if (searchInput) searchInput.value = '';
    render();
  }

  /* ------------------------ 交互绑定 ------------------------ */
  searchInput.addEventListener('input', function () {
    state.q = searchInput.value;
    render();
  });
  searchInput.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      searchInput.value = '';
      state.q = '';
      render();
      searchInput.blur();
    }
  });
  clearBtn.addEventListener('click', function () {
    searchInput.value = '';
    state.q = '';
    render();
    searchInput.focus();
  });
  if (resetBtn) resetBtn.addEventListener('click', resetAllFilters);
  if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAllFilters);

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

  // 快捷键 `/` 或 Cmd/Ctrl+K 聚焦搜索
  document.addEventListener('keydown', function (e) {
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

  // 浏览器返回（含 bfcache）时恢复卡片状态并刷新最近阅读条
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

  renderChips();
  renderRecentBanner();
  render();
})();
