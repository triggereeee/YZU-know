/* ============================================================
 * 「长带知道」YZU Know · 前端逻辑
 * 纯原生 JS，无依赖。负责：哈希路由 / 搜索 / 分类筛选 /
 * 列数切换 / 来源筛选 / 活动日历 / 本地留言板 / 动态标题
 * ============================================================ */
(function () {
  'use strict';

  var DATA = window.YZKN_DATA;
  var CATS = DATA.categories;
  var CAT_BY_SLUG = {};
  CATS.forEach(function (c) { CAT_BY_SLUG[c.slug] = c; });

  var PAGE_SIZE = 30;

  /* ---------- 数据预处理 ---------- */
  var ITEMS = DATA.items.map(function (it, i) {
    return {
      id: i,
      t: it.t,
      d: it.d,
      c: it.c,
      s: it.s || '长江大学',
      u: it.u || '#',
      x: it.x || ''
    };
  }).sort(function (a, b) {
    if (a.d === b.d) return a.id - b.id;
    return a.d < b.d ? 1 : -1;
  });

  var COUNTS = {};
  var LATEST = {};
  ITEMS.forEach(function (it) {
    if (!LATEST[it.c] || it.d > LATEST[it.c]) LATEST[it.c] = it.d;
  });

  // 有新消息的分类排在前面；空分类垫底，同日期保持原有顺序
  function byLatest(a, b) {
    var da = LATEST[a.slug] || '', db = LATEST[b.slug] || '';
    if (da === db) return 0;
    if (!da) return 1;
    if (!db) return -1;
    return da < db ? 1 : -1;
  }
  ITEMS.forEach(function (it) { COUNTS[it.c] = (COUNTS[it.c] || 0) + 1; });
  var GROUP_COUNTS = { activity: 0, information: 0 };
  CATS.forEach(function (c) {
    if (c.group === 'activity' || c.group === 'information') {
      GROUP_COUNTS[c.group] += COUNTS[c.slug] || 0;
    }
  });

  var SOURCES = (function () {
    var m = {}, arr = [];
    ITEMS.forEach(function (it) { m[it.s] = (m[it.s] || 0) + 1; });
    Object.keys(m).sort(function (a, b) { return m[b] - m[a]; })
      .forEach(function (s) { arr.push({ name: s, n: m[s] }); });
    return arr;
  })();

  /* ---------- 工具 ---------- */
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function todayStr() {
    var n = new Date();
    return n.getFullYear() + '-' + pad(n.getMonth() + 1) + '-' + pad(n.getDate());
  }

  function fmtDate(d) {
    var p = d.split('-');
    var today = todayStr();
    var t = new Date(today + 'T00:00:00');
    var x = new Date(d + 'T00:00:00');
    var diff = Math.round((t - x) / 86400000);
    if (diff === 0) return '今天';
    if (diff === 1) return '昨天';
    if (diff === 2) return '前天';
    var sameYear = p[0] === today.slice(0, 4);
    return (sameYear ? '' : p[0] + '年') + parseInt(p[1], 10) + '月' + parseInt(p[2], 10) + '日';
  }

  function sortByOrder(list) {
    return list.slice().sort(function (a, b) {
      if (a.d === b.d) return state.order === 'asc' ? a.id - b.id : b.id - a.id;
      return state.order === 'asc' ? (a.d < b.d ? -1 : 1) : (a.d < b.d ? 1 : -1);
    });
  }

  function itemMatches(it, q) {
    if (!q) return true;
    var hay = (it.t + ' ' + it.s + ' ' + (it.x || '') + ' ' + (CAT_BY_SLUG[it.c] ? CAT_BY_SLUG[it.c].name : '')).toLowerCase();
    return q.toLowerCase().split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
  }

  /* ---------- 状态 ---------- */
  var state = {
    view: 'home',
    slug: null,
    intent: null,
    q: '',
    cols: Number(localStorage.getItem('yzuKnow.cols')) || 1,
    order: localStorage.getItem('yzuKnow.order') === 'asc' ? 'asc' : 'desc',
    source: '',
    shown: PAGE_SIZE,
    calMonth: null,   // 'YYYY-MM'
    calDay: null
  };

  var $view = document.getElementById('view');
  var $search = document.getElementById('search-input');
  var skipScroll = false;

  /* ---------- 图标（Lucide） ---------- */
  var CAT_ICON = {
    arts: 'music',
    recruitment: 'users',
    lectures: 'mic',
    skills: 'book-open',
    careers: 'briefcase',
    exchange: 'plane',
    campus: 'newspaper',
    research: 'flask-conical',
    departments: 'building-2',
    life: 'home',
    academics: 'graduation-cap',
    scholarships: 'award',
    services: 'wrench'
  };

  function icon(name) {
    return '<i data-lucide="' + name + '" class="ic"></i>';
  }

  function paintIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons({ attrs: { 'stroke-width': 1.6 } });
    }
  }

  /* ---------- 侧栏 ---------- */
  function renderSidebar(active) {
    var html = '<div class="side-group">' +
      '<div class="side-title">全部</div>' +
      '<a class="side-all' + (active === 'all' ? ' is-active' : '') + '" href="#/">' + icon('layers') +
      '浏览全部活动和通知<span class="count">' + ITEMS.length + '</span></a>' +
      '</div>';

    ['activity', 'information'].forEach(function (g) {
      var gname = g === 'activity' ? '活动' : '通知';
      var cats = CATS.filter(function (c) { return c.group === g; }).slice().sort(byLatest);
      html += '<div class="side-group"><div class="side-title">' + gname + '</div><ul class="side-list">';
      html += '<li><a class="side-link' + (active === g ? ' is-active' : '') + '" href="#/intent/' + g + '">' +
        icon('list') + '全部<span class="count">' + GROUP_COUNTS[g] + '</span></a></li>';
      cats.forEach(function (c) {
        html += '<li><a class="side-link' + (active === 'cat:' + c.slug ? ' is-active' : '') + '" href="#/category/' + c.slug + '" title="' + esc(c.desc) + '">' +
          icon(CAT_ICON[c.slug] || 'circle') + esc(c.name) +
          '<span class="count">' + (COUNTS[c.slug] || 0) + '</span></a></li>';
      });
      html += '</ul></div>';
    });

    html += '<div class="side-group"><div class="side-title">更多</div><ul class="side-list">' +
      '<li><a class="side-link' + (active === 'links' ? ' is-active' : '') + '" href="#/links">' + icon('compass') + '校内平台导航</a></li>' +
      '<li><a class="side-link' + (active === 'calendar' ? ' is-active' : '') + '" href="#/calendar">' + icon('calendar-days') + '活动日历</a></li>' +
      '<li><a class="side-link' + (active === 'messages' ? ' is-active' : '') + '" href="#/messages">' + icon('message-square') + '留言区</a></li>' +
      '<li><a class="side-link' + (active === 'about' ? ' is-active' : '') + '" href="#/about">' + icon('info') + '信息来源</a></li>' +
      '</ul></div>';

    document.getElementById('sidebar').innerHTML = html;
  }

  /* ---------- 通用渲染片段 ---------- */
  function itemHTML(it, hideCat) {
    var cat = CAT_BY_SLUG[it.c] || { name: '未分类', group: 'information' };
    var meta = hideCat
      ? esc(it.s)
      : esc(cat.name) + '<span class="sep">·</span>' + esc(it.s);
    return '<li class="item">' +
      '<div class="item-main">' +
        '<a class="item-title" href="' + esc(it.u) + '" target="_blank" rel="noopener">' + esc(it.t) + '</a>' +
        (it.x ? '<p class="item-sum">' + esc(it.x) + '</p>' : '') +
        '<div class="item-meta">' + meta + '</div>' +
      '</div>' +
      '<div class="item-date">' + esc(it.d) + '</div>' +
      '</li>';
  }

  function listHTML(list, hideCat) {
    if (!list.length) return '';
    var cls = 'list' + (state.cols === 2 ? ' two-col' : '');
    var slice = list.slice(0, state.shown);
    return '<ul class="' + cls + '">' + slice.map(function (it) {
      return itemHTML(it, hideCat);
    }).join('') + '</ul>';
  }

  function sourceOptions() {
    var opts = '<option value="">全部来源</option>';
    SOURCES.forEach(function (s) {
      opts += '<option value="' + esc(s.name) + '"' + (state.source === s.name ? ' selected' : '') + '>' + esc(s.name) + '（' + s.n + '）</option>';
    });
    return opts;
  }

  function toolbarHTML() {
    return '<div class="toolbar">' +
      '<select class="select" id="source-filter" aria-label="按来源筛选">' + sourceOptions() + '</select>' +
      '<span class="order" role="group" aria-label="按时间排序">' +
        '<button type="button" data-order="asc" class="' + (state.order === 'asc' ? 'is-on' : '') + '">正序</button>' +
        '<span class="sep">/</span>' +
        '<button type="button" data-order="desc" class="' + (state.order === 'desc' ? 'is-on' : '') + '">倒序</button>' +
      '</span>' +
      '<span class="cols" role="group" aria-label="列数">' +
        '<button type="button" data-cols="1" class="' + (state.cols === 1 ? 'is-on' : '') + '">单栏</button>' +
        '<span class="sep">/</span>' +
        '<button type="button" data-cols="2" class="' + (state.cols === 2 ? 'is-on' : '') + '">双栏</button>' +
      '</span>' +
      '</div>';
  }

  var HINTS = {
    scholarships: { src: '本科生院 / 学生工作处 / 研究生院', kw: '奖学金、助学金、国家奖学金、综测、评奖评优' },
    recruitment: { src: '校团委 / 各学院学生工作办公室', kw: '社团招新、志愿服务、学生组织、社会实践' },
    exchange: { src: '国际交流与合作处 / 留学生招生', kw: '交换生、暑期学校、公派留学、访学' }
  };

  function emptyHTML(slug) {
    var cat = CAT_BY_SLUG[slug];
    var hint = HINTS[slug];
    return '<div class="empty"><strong>「' + esc(cat ? cat.name : '该分类') + '」暂无条目</strong>' +
      '源站检索范围内没有可归入该分类的内容。' +
      (hint ? '<br>可查：' + esc(hint.src) + '（关键词：' + esc(hint.kw) + '）。' : '') +
      '</div>';
  }

  function loadMoreHTML(list) {
    if (list.length <= state.shown) return '';
    var rest = list.length - state.shown;
    return '<div class="loadmore"><button type="button" class="btn" id="load-more">加载更多（还有 ' + rest + ' 条）</button></div>';
  }

  function bindListEvents() {
    var more = document.getElementById('load-more');
    if (more) {
      more.addEventListener('click', function () {
        state.shown += PAGE_SIZE;
        skipScroll = true;
        render();
      });
    }
    var sel = document.getElementById('source-filter');
    if (sel) {
      sel.addEventListener('change', function () {
        state.source = sel.value;
        state.shown = PAGE_SIZE;
        render();
      });
    }
    Array.prototype.forEach.call(document.querySelectorAll('.cols button'), function (b) {
      b.addEventListener('click', function () {
        state.cols = Number(b.getAttribute('data-cols'));
        localStorage.setItem('yzuKnow.cols', state.cols);
        render();
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll('.order button'), function (b) {
      b.addEventListener('click', function () {
        var next = b.getAttribute('data-order');
        if (next === state.order) return;
        state.order = next;
        state.shown = PAGE_SIZE;
        localStorage.setItem('yzuKnow.order', next);
        // 让地址栏也跟上，避免 URL 里的 order 在下次 render 时把选择覆盖回去
        var h = location.hash || '#/';
        if (/[?&]order=/.test(h)) h = h.replace(/order=[^&]*/, 'order=' + next);
        else h += (h.indexOf('?') === -1 ? '?' : '&') + 'order=' + next;
        if (h !== location.hash) location.hash = h; else render();
      });
    });
  }

  /* ---------- 视图：全部（按分类分段） ---------- */
  function viewHome() {
    var html = '<header class="view-head">' +
      '<div><h1 class="view-title">全部活动与通知</h1></div>' +
      toolbarHTML() +
      '</header>' + quickHTML();

    // 有最新消息的分类排在最前（跨活动 / 通知分组），空分类不出现
    var cats = CATS.filter(function (c) { return (COUNTS[c.slug] || 0) > 0; }).slice().sort(byLatest);
    cats.forEach(function (c) {
      var list = sortByOrder(ITEMS.filter(function (it) {
        return it.c === c.slug && itemMatches(it, state.q) && (!state.source || it.s === state.source);
      }));
      if (!list.length) return;
      html += '<section class="section"><div class="section-head">' +
        '<h2 class="section-title">' + esc(c.name) + '</h2>' +
        '<span class="section-count">' + COUNTS[c.slug] + ' 条</span>' +
        '<a class="section-more" href="#/category/' + c.slug + '">查看全部</a></div>' +
        '<ul class="list' + (state.cols === 2 ? ' two-col' : '') + '">' + list.slice(0, 6).map(function (it) {
          return itemHTML(it, true);
        }).join('') + '</ul></section>';
    });

    $view.innerHTML = html;
    bindListEvents();
  }

  /* ---------- 视图：分类 / 分组 / 搜索 ---------- */
  function viewList(opts) {
    var list;
    if (opts.slug) {
      list = ITEMS.filter(function (it) { return it.c === opts.slug && itemMatches(it, opts.q); });
    } else if (opts.intent) {
      list = ITEMS.filter(function (it) {
        var c = CAT_BY_SLUG[it.c];
        return c && c.group === opts.intent && itemMatches(it, opts.q);
      });
    } else {
      list = ITEMS.filter(function (it) { return itemMatches(it, opts.q); });
    }

    if (state.source) list = list.filter(function (it) { return it.s === state.source; });
    list = sortByOrder(list);

    var cat = opts.slug ? CAT_BY_SLUG[opts.slug] : null;
    var title, sub;
    if (opts.q) {
      title = '搜索：' + opts.q;
      sub = '命中 <b>' + list.length + '</b> 条。';
    } else if (cat) {
      title = cat.name;
      sub = esc(cat.desc) + ' · 共 <b>' + list.length + '</b> 条';
    } else if (opts.intent) {
      title = opts.intent === 'activity' ? '全部活动' : '全部通知';
      sub = '共 <b>' + list.length + '</b> 条';
    } else {
      title = '全部条目';
      sub = '共 <b>' + list.length + '</b> 条';
    }

    var html = '<header class="view-head"><div>' +
      '<h1 class="view-title">' + esc(title) + '</h1>' +
      '<p class="view-sub">' + sub + '</p></div>' +
      toolbarHTML() + '</header>';

    if (!list.length) {
      html += opts.slug ? emptyHTML(opts.slug)
        : '<div class="empty"><strong>没有匹配的条目</strong>换个关键词，或换一个分类。</div>';
    } else {
      html += listHTML(list, !!opts.slug) + loadMoreHTML(list);
    }

    $view.innerHTML = html;
    bindListEvents();
  }

  /* ---------- 视图：活动日历 ---------- */
  function monthKey(d) { return d.slice(0, 7); }

  function viewCalendar() {
    if (!state.calMonth) state.calMonth = monthKey(ITEMS[0].d);
    var mk = state.calMonth;
    var y = Number(mk.slice(0, 4));
    var m = Number(mk.slice(5, 7));

    var byDay = {};
    ITEMS.forEach(function (it) {
      if (monthKey(it.d) === mk) {
        (byDay[it.d] = byDay[it.d] || []).push(it);
      }
    });

    var first = new Date(y, m - 1, 1);
    var startDow = (first.getDay() + 6) % 7; // 周一为一周起点
    var daysInMonth = new Date(y, m, 0).getDate();
    var prevDays = new Date(y, m - 1, 0).getDate();

    var cells = [];
    for (var i = startDow - 1; i >= 0; i--) {
      cells.push({ day: prevDays - i, muted: true });
    }
    for (var d = 1; d <= daysInMonth; d++) {
      var key = y + '-' + pad(m) + '-' + pad(d);
      cells.push({ day: d, key: key, items: byDay[key] || [], muted: false });
    }
    while (cells.length % 7 !== 0) cells.push({ day: cells.length - (startDow + daysInMonth) + 1, muted: true, tail: true });

    var gridHTML = ['一', '二', '三', '四', '五', '六', '日']
      .map(function (n) { return '<div class="cal-dow">' + n + '</div>'; }).join('');

    gridHTML += cells.map(function (c) {
      if (c.muted) return '<div class="cal-cell is-muted"><div class="cal-day">' + c.day + '</div></div>';
      var n = c.items.length;
      var cls = 'cal-cell' + (n ? ' has' : '') + (state.calDay === c.key ? ' is-on' : '');
      var inner = '<div class="cal-day">' + c.day + '</div>';
      if (n) {
        inner += '<div class="cal-count">' + n + ' 条</div>';
        inner += '<div class="cal-titles">' + c.items.slice(0, 2).map(function (it) { return esc(it.t); }).join('<br>') + '</div>';
      }
      return '<button type="button" class="' + cls + '" data-day="' + (c.key || '') + '">' + inner + '</button>';
    }).join('');

    var dayItems = state.calDay ? ITEMS.filter(function (it) { return it.d === state.calDay; }) : [];

    var html = '<header class="view-head"><div>' +
      '<h1 class="view-title">活动日历</h1>' +
      '<p class="view-sub">点击有内容的日期查看当日条目。数据覆盖 ' +
      ITEMS[ITEMS.length - 1].d + ' 至 ' + ITEMS[0].d + '。</p></div></header>' +
      '<div class="cal-wrap"><div class="cal-bar">' +
        '<button type="button" class="btn" id="cal-prev">' + icon('chevron-left') + '上一月</button>' +
        '<span class="cal-month">' + y + ' 年 ' + m + ' 月</span>' +
        '<button type="button" class="btn" id="cal-next">下一月' + icon('chevron-right') + '</button>' +
        '<span class="spacer"></span>' +
      '</div><div class="cal-grid">' + gridHTML + '</div></div>';

    if (state.calDay) {
      html += '<section class="section"><div class="section-head">' +
        '<h2 class="section-title">' + state.calDay.replace(/-/g, ' / ') + '</h2>' +
        '<span class="section-count">' + dayItems.length + ' 条</span>' +
        '<a class="section-more" href="#/calendar" id="cal-clear">清除筛选</a></div>' +
        (dayItems.length ? '<ul class="list">' + dayItems.map(function (it) {
          return itemHTML(it, false);
        }).join('') + '</ul>' : '') +
        '</section>';
    }

    $view.innerHTML = html;

    document.getElementById('cal-prev').addEventListener('click', function () {
      state.calMonth = shiftMonth(state.calMonth, -1); state.calDay = null; render();
    });
    document.getElementById('cal-next').addEventListener('click', function () {
      state.calMonth = shiftMonth(state.calMonth, 1); state.calDay = null; render();
    });
    Array.prototype.forEach.call(document.querySelectorAll('.cal-cell.has'), function (b) {
      b.addEventListener('click', function () {
        state.calDay = b.getAttribute('data-day');
        render();
      });
    });
  }

  function shiftMonth(mk, delta) {
    var y = Number(mk.slice(0, 4)), m = Number(mk.slice(5, 7)) + delta;
    while (m < 1) { m += 12; y -= 1; }
    while (m > 12) { m -= 12; y += 1; }
    return y + '-' + pad(m);
  }

  /* ---------- 视图：留言区 ---------- */
  var MSG_KEY = 'yzuKnow.messages';

  function getMessages() {
    try {
      var raw = localStorage.getItem(MSG_KEY);
      if (!raw) {
        var seed = [{
          name: '站点管理员',
          text: '欢迎来到「长带知道」。这里是本地演示留言板：留言保存在你自己的浏览器 localStorage 中，不会上传到任何服务器。接入后端时把 saveMessages() 换成一次 POST 即可。',
          at: new Date().toISOString()
        }];
        localStorage.setItem(MSG_KEY, JSON.stringify(seed));
        return seed;
      }
      var arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function saveMessages(arr) {
    try { localStorage.setItem(MSG_KEY, JSON.stringify(arr.slice(0, 200))); } catch (e) {}
  }

  function fmtTime(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return '';
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function viewMessages() {
    var msgs = getMessages();
    var html = '<header class="view-head"><div>' +
      '<h1 class="view-title">留言区</h1>' +
      '<p class="view-sub">补充遗漏的活动、反馈分类归属、报告失效链接。</p></div></header>' +
      '<form class="msg-form" id="msg-form">' +
        '<div class="row"><input name="name" maxlength="24" placeholder="昵称（可留空，默认「匿名同学」）"></div>' +
        '<textarea name="text" rows="3" maxlength="600" placeholder="写点什么，例如：漏了一条「长江讲坛第 83 讲」…" required></textarea>' +
        '<div class="msg-foot"><span>请勿填写手机号、学号等个人信息。</span>' +
        '<button class="btn solid" type="submit">发布留言</button></div>' +
      '</form>' +
      (msgs.length ? '<ul class="msg-list">' + msgs.map(function (m) {
        return '<li class="msg"><div class="msg-head"><span class="msg-name">' + esc(m.name) + '</span><span>' + fmtTime(m.at) + '</span></div>' +
          '<p class="msg-body">' + esc(m.text) + '</p></li>';
      }).join('') + '</ul>' : '<div class="empty"><strong>还没有留言</strong>成为第一个留言的人。</div>');

    $view.innerHTML = html;
    document.getElementById('msg-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target;
      var text = f.text.value.trim();
      if (!text) return;
      var arr = getMessages();
      arr.unshift({ name: (f.name.value.trim() || '匿名同学').slice(0, 24), text: text.slice(0, 600), at: new Date().toISOString() });
      saveMessages(arr);
      render();
    });
  }

  /* ---------- 视图：信息来源 ---------- */
  function viewAbout() {
    var rows = SOURCES.map(function (s) {
      return '<tr><td>' + esc(s.name) + '</td><td>' + s.n + '</td></tr>';
    }).join('');

    var catRows = CATS.map(function (c) {
      return '<tr><td>' + esc(c.name) + '</td><td><code>' + c.slug + '</code></td><td>' + (c.group === 'activity' ? '活动' : '通知') + '</td><td>' + esc(c.desc) + '</td><td>' + (COUNTS[c.slug] || 0) + '</td></tr>';
    }).join('');

    $view.innerHTML = '<header class="view-head"><div>' +

      '<h1 class="view-title">信息来源与分类说明</h1>' +
      '<p class="view-sub">数据全部来自长江大学公开页面，标题、日期与链接保持原样；分类为搬运时按 pkuknow.cn 体系归并。</p></div></header>' +
      '<div class="prose">' +
      '<h3>数据来源</h3>' +
      '<ul><li>站内检索：<a href="' + esc(DATA.meta.sourceUrl) + '" target="_blank" rel="noopener">yangtzeu.edu.cn/ss.jsp?wbtreeid=1218</a>（采集前 8 页，快照 ' + esc(DATA.meta.updated) + '）</li>' +
      '<li>通知公告：<a href="https://news.yangtzeu.edu.cn/tzgg.htm" target="_blank" rel="noopener">news.yangtzeu.edu.cn/tzgg.htm</a></li>' +
      '<li>各学院/部门站点：kxyj、jky、fl、chem、shuxue、zhongwen、gh、jw、gs、lib、art、nxy、rsc 等子站</li></ul>' +
      '<p>当前共 <b>' + ITEMS.length + '</b> 条，其中活动 <b>' + GROUP_COUNTS.activity + '</b> 条、通知 <b>' + GROUP_COUNTS.information + '</b> 条。' +
      '源站检索池为 ' + DATA.meta.totalPool.toLocaleString('en-US') + ' 条，可通过抓取脚本继续扩充。</p>' +
      '<h3>分类体系（对照 pkuknow.cn）</h3>' +
      '<table><thead><tr><th>分类</th><th>slug / 路由</th><th>分组</th><th>定位</th><th>条数</th></tr></thead><tbody>' + catRows + '</tbody></table>' +
      '<h3>来源分布</h3>' +
      '<table><thead><tr><th>来源</th><th>条数</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<h3>版权与免责</h3>' +
      '<p>本站为非商业性的校园信息聚合演示，所有内容版权归长江大学及各原发布单位所有，条目均跳转原文。' +
      '分类归属为自动/人工推测，可能与官方口径不同；如要求下线某条内容，删除 <code>data/items.js</code> 中对应对象即可。</p>' +
      '</div>';
  }

  /* ---------- 视图：校内平台导航 ---------- */
  var QUICK = [
    { n: '官网', u: 'https://www.yangtzeu.edu.cn/' },
    { n: '办事大厅', u: 'https://ehall.yangtzeu.edu.cn/' },
    { n: '教务处', u: 'https://jwc.yangtzeu.edu.cn/' },
    { n: '图书馆', u: 'https://lib.yangtzeu.edu.cn/' },
    { n: '研究生院', u: 'https://gs.yangtzeu.edu.cn/' },
    { n: '就业网', u: 'http://yangtzeu.91wllm.cn/' }
  ];

  function quickHTML() {
    return '<div class="quick"><span class="quick-label">常用</span>' +
      QUICK.map(function (q) {
        return '<a href="' + esc(q.u) + '" target="_blank" rel="noopener">' + esc(q.n) + '</a>';
      }).join('<span class="quick-sep">·</span>') +
      '<a class="quick-more" href="#/links">全部平台</a></div>';
  }

  function linkRow(it) {
    var inner =
      '<dt>' + esc(it.tag || '') + '</dt>' +
      '<dd>' +
        (it.u
          ? '<a class="index-name" href="' + esc(it.u) + '" target="_blank" rel="noopener">' + esc(it.n) + '</a>'
          : '<span class="index-name">' + esc(it.n) + '</span>') +
        (it.badge ? '<span class="role">' + esc(it.badge) + '</span>' : '') +
        '<p class="index-desc">' + esc(it.d) + '</p>' +
        (it.tags ? '<span class="index-tags">' + esc(it.tags.join('　·　')) + '</span>' : '') +
      '</dd>';

    return '<div class="index-row' + (it.u ? '' : ' is-pending') + '">' + inner + '</div>';
  }

  function viewLinks() {
    var groups = DATA.links || [];
    var total = groups.reduce(function (n, g) { return n + g.items.length; }, 0);

    var html = '<header class="view-head"><div>' +
      '<h1 class="view-title">校内平台导航</h1></div></header>';

    groups.forEach(function (g) {
      html += '<section class="links-group">' +
        '<div class="links-group-head"><h2 class="section-title">' + esc(g.group) + '</h2>' +
        '<span class="section-count">' + g.items.length + '</span></div>' +
        '<p class="links-group-desc">' + esc(g.desc) + '</p>' +
        '<dl class="index">' + g.items.map(linkRow).join('') + '</dl></section>';
    });

    html += '<div class="prose" style="margin-top:34px"><h3>怎么用这套入口</h3>' +
      '<ul><li><b>新生第一周</b>：官网 → 办事大厅 → 用统一身份认证激活账号 → 教务处看课表。</li>' +
      '<li><b>写论文</b>：图书馆 → 数据库列表（知网 / Web of Science）→ 座位预约走图书馆公众号或办事大厅。</li>' +
      '<li><b>找实习</b>：就业信息网看招聘，本站在「就业」分类里同步校内宣讲与招聘公告。</li>' +
      '<li><b>查通知</b>：新闻网 + 各学院子站；本站在「通知」分组下按校园/科研/院系/学业/服务等分类整理。</li></ul>' +
      '<h3>说明</h3><p>以上入口均指向学校公开页面，本站只做聚合与说明，不代理登录、不保存任何账号信息。' +
      '「长大在线」为学生团队自运营站点，入口以校内传播为准。</p></div>';

    $view.innerHTML = html;
  }

  /* ---------- 路由 ---------- */
  function parseHash() {
    var raw = location.hash.replace(/^#/, '');
    var parts = raw.split('?');
    var path = parts[0] || '/';
    var params = new URLSearchParams(parts[1] || '');
    if (path === '/' || path === '') return { view: 'home', order: params.get('order') || '' };
    var seg = path.split('/').filter(Boolean);

    if (seg[0] === 'category' && seg[1]) return { view: 'list', slug: seg[1], q: params.get('q') || '' };
    if (seg[0] === 'intent' && seg[1]) return { view: 'list', intent: seg[1] };
    if (seg[0] === 'search') return { view: 'list', q: params.get('q') || '', order: params.get('order') || '' };
    if (seg[0] === 'links') return { view: 'links' };
    if (seg[0] === 'calendar') return { view: 'calendar' };
    if (seg[0] === 'messages') return { view: 'messages' };
    if (seg[0] === 'about') return { view: 'about' };
    return { view: 'home' };
  }

  function setTitle(t) {
    document.title = t + ' · ' + DATA.meta.site;
  }

  function render() {
    var r = parseHash();

    if (r.view === 'home') {
      if (r.order === 'asc' || r.order === 'desc') state.order = r.order;
      renderSidebar('all');
      viewHome();
      setTitle('全部活动与通知');
    } else if (r.view === 'list') {
      if (r.q !== undefined) state.q = r.q;
      if (r.order === 'asc' || r.order === 'desc') state.order = r.order;
      if (r.slug) state.slug = r.slug;
      state.shown = PAGE_SIZE;
      renderSidebar(r.q ? 'search' : (r.slug ? 'cat:' + r.slug : 'intent:' + r.intent));
      viewList({ slug: r.slug, intent: r.intent || null, q: r.q || '' });
      var cat = r.slug ? CAT_BY_SLUG[r.slug] : null;
      setTitle(r.q ? '搜索 ' + r.q : (cat ? cat.name : (r.intent === 'activity' ? '全部活动' : '全部通知')));
    } else if (r.view === 'calendar') {
      renderSidebar('calendar');
      viewCalendar();
      setTitle('活动日历');
    } else if (r.view === 'links') {
      renderSidebar('links');
      viewLinks();
      setTitle('校内平台导航');
    } else if (r.view === 'messages') {
      renderSidebar('messages');
      viewMessages();
      setTitle('留言区');
    } else if (r.view === 'about') {
      renderSidebar('about');
      viewAbout();
      setTitle('信息来源');
    }

    // 同步搜索框
    if (r.q !== undefined && $search.value !== r.q) $search.value = r.q;
    if (r.view !== 'list' && !state.keepQuery) { /* 保留输入框内容，避免打字时被清空 */ }
    if (!skipScroll) window.scrollTo({ top: 0, behavior: 'auto' });
    skipScroll = false;
    document.getElementById('year').textContent = new Date().getFullYear();
    paintIcons();
  }

  /* ---------- 搜索交互 ---------- */
  var timer = null;
  $search.addEventListener('input', function () {
    var v = $search.value.trim();
    clearTimeout(timer);
    timer = setTimeout(function () {
      if (v) {
        location.hash = '#/search?q=' + encodeURIComponent(v);
      } else if (parseHash().view === 'list' && parseHash().q) {
        location.hash = '#/';
      }
    }, 220);
  });

  $search.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { $search.value = ''; $search.blur(); }
  });

  document.addEventListener('keydown', function (e) {
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
      e.preventDefault();
      $search.focus();
      $search.select();
    }
  });

  window.addEventListener('hashchange', render);

  /* ---------- 启动 ---------- */
  // 主页统计条
  var stat = document.getElementById('stat-line');
  if (stat) {
    stat.textContent = '数据快照 ' + DATA.meta.updated.slice(0, 10);
  }
  render();
})();
