/* SCIP L100 Master Concept Dictionary & Exam Question Bank — app logic */
(function () {
  'use strict';

  /* ---------- data ---------- */
  var DATA = (window.SCIP && window.SCIP.sections) ? window.SCIP.sections.slice() : [];
  DATA.sort(function (a, b) { return a.id - b.id; });
  var TOPICS = [], QUESTIONS = [], TOPIC_BY_ID = {}, Q_BY_ID = {};
  var TYPE_LABEL = { mcq: 'Multiple choice', multi: 'Multi-select', tf: 'True / False', scn: 'Scenario' };

  function strip(html) {
    return String(html || '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"').replace(/&#39;|&rsquo;|&lsquo;/g, "'").replace(/&rarr;/g, '->');
  }
  function norm(s) {
    return strip(s).toLowerCase().replace(/[\u2010-\u2015]/g, '-').replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ').trim();
  }

  DATA.forEach(function (sec) {
    sec.topics.forEach(function (t) {
      t.id = 't' + t.n;
      t.sec = sec.id;
      t.idxTitle = norm(t.title);
      t.idxTags = norm((t.tags || []).join(' '));
      t.idxBody = norm([t.def, t.how, t.trap, t.ref].join(' '));
      TOPICS.push(t);
      TOPIC_BY_ID[t.id] = t;
      (t.qs || []).forEach(function (q, i) {
        q.id = t.id + 'q' + (i + 1);
        q.topic = t;
        q.sec = sec.id;
        if (q.t === 'tf') q.o = ['True', 'False'];
        q.idx = norm([q.q, (q.o || []).join(' '), q.e].join(' '));
        QUESTIONS.push(q);
        Q_BY_ID[q.id] = q;
      });
    });
  });

  /* ---------- storage (may be unavailable) ---------- */
  var KEY = 'scipL100.dictionary.v1';
  var store = { bmT: {}, bmQ: {}, mastered: {}, theme: '' };
  try {
    var raw = window.localStorage.getItem(KEY);
    if (raw) {
      var p = JSON.parse(raw);
      store.bmT = p.bmT || {}; store.bmQ = p.bmQ || {}; store.mastered = p.mastered || {}; store.theme = p.theme || '';
    }
  } catch (e) { /* storage unavailable: keep in memory */ }
  function save() { try { window.localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { } }

  /* ---------- state ---------- */
  var state = { q: '', filter: 'all', sec: 0, mode: 'dict' };
  var answers = {};               // per-question UI state, keyed by context + id
  var quiz = null;

  /* ---------- helpers ---------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function order(q) {
    var idx = q.o.map(function (_, i) { return i; });
    if (q.t === 'tf') return idx;
    var r = rng(hash(q.id));
    for (var i = idx.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var tmp = idx[i]; idx[i] = idx[j]; idx[j] = tmp; }
    return idx;
  }
  function secById(id) { for (var i = 0; i < DATA.length; i++) if (DATA[i].id === id) return DATA[i]; return null; }
  var ICON = {
    bm: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
    link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 006 0l3-3a4 4 0 00-6-6l-1 1M14 10a4 4 0 00-6 0l-3 3a4 4 0 006 6l1-1"/></svg>'
  };

  /* ---------- search ---------- */
  function parseQuery(q) {
    var phrase = norm(q);
    var tokens = phrase.split(' ').filter(Boolean);
    var re = phrase && phrase.length <= 3 ? new RegExp('(^|[^a-z0-9])' + phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-z0-9])') : null;
    return { phrase: phrase, tokens: tokens, re: re };
  }
  // short queries (3 characters or fewer, such as "ARS") match whole words only
  function has(text, pq) { return pq.re ? pq.re.test(text) : text.indexOf(pq.phrase) > -1; }
  function scoreText(pq, title, tags, body) {
    if (!pq.phrase) return 1;
    var s = 0;
    if (has(title, pq)) s += 100;
    if (has(tags, pq)) s += 60;
    if (has(body, pq)) s += 30;
    if (s) return s;
    // fall back to "all significant words present" (words of 3+ characters); short-word queries such as "0 to 1" need the exact phrase
    var sig = pq.tokens.filter(function (k) { return k.length >= 3; });
    if (!sig.length || pq.tokens.length < 2) return 0;
    var all = title + ' ' + tags + ' ' + body;
    for (var i = 0; i < sig.length; i++) if (all.indexOf(sig[i]) === -1) return 0;
    var t = 5;
    sig.forEach(function (k) { if (title.indexOf(k) > -1) t += 8; if (tags.indexOf(k) > -1) t += 4; });
    return t;
  }

  /* ---------- pools ---------- */
  function inSec(x) { return !state.sec || x.sec === state.sec; }
  function topicPool(pq) {
    var f = state.filter;
    return TOPICS.filter(function (t) {
      if (!inSec(t)) return false;
      if (f === 'bookmarked' && !store.bmT[t.id]) return false;
      if (f === 'unmastered' && store.mastered[t.id]) return false;
      return true;
    }).map(function (t) { return { t: t, s: scoreText(pq, t.idxTitle, t.idxTags, t.idxBody) }; })
      .filter(function (r) { return r.s > 0; })
      .sort(function (a, b) { return pq.phrase ? (b.s - a.s) || (a.t.n - b.t.n) : a.t.n - b.t.n; })
      .map(function (r) { return r.t; });
  }
  function questionPool(pq, f) {
    f = f || state.filter;
    return QUESTIONS.filter(function (q) {
      if (!inSec(q)) return false;
      if (f === 'scenario' && q.t !== 'scn') return false;
      if (f === 'bookmarked' && !store.bmQ[q.id] && !store.bmT[q.topic.id]) return false;
      if (f === 'unmastered' && store.mastered[q.topic.id]) return false;
      return true;
    }).map(function (q) { return { q: q, s: scoreText(pq, '', '', q.idx) }; })
      .filter(function (r) { return r.s > 0; })
      .sort(function (a, b) { return pq.phrase ? (b.s - a.s) || (a.q.topic.n - b.q.topic.n) : 0; })
      .map(function (r) { return r.q; });
  }

  /* ---------- render: question ---------- */
  function qHTML(q, ctx, showFrom) {
    var key = ctx + ':' + q.id;
    var st = answers[key] || { sel: [], done: false, shown: false };
    var ord = order(q);
    var multi = q.t === 'multi';
    var correct = {}; q.a.forEach(function (i) { correct[i] = 1; });
    var finished = st.done || st.shown;
    var opts = ord.map(function (oi) {
      var cls = 'opt';
      var sel = st.sel.indexOf(oi) > -1;
      if (sel && !finished) cls += ' sel';
      if (finished && correct[oi]) cls += ' right';
      if (st.done && sel && !correct[oi]) cls += ' wrong';
      return '<button class="' + cls + '" data-act="opt" data-o="' + oi + '"' + (finished ? ' disabled' : '') + '><span class="box"></span><span>' + q.o[oi] + '</span></button>';
    }).join('');
    var verdict = '';
    if (st.done) {
      var ok = isRight(q, st.sel);
      verdict = '<div class="verdict ' + (ok ? 'ok' : 'no') + '"><b>' + (ok ? 'Correct.' : 'Not quite.') + '</b>' + q.e + '</div>';
    } else if (st.shown) {
      verdict = '<div class="verdict show"><b>Answer revealed.</b>' + q.e + '</div>';
    }
    var acts = '';
    if (!finished) {
      if (multi) acts += '<button class="btn" data-act="check"' + (st.sel.length ? '' : ' disabled') + '>Check answer</button>';
      acts += '<button class="btn ghost" data-act="reveal">Reveal answer</button>';
    } else {
      acts += '<button class="btn ghost" data-act="reset">Try again</button>';
    }
    var from = showFrom ? '<span class="q-from">from <a href="#' + q.topic.id + '" data-act="goto" data-t="' + q.topic.id + '">' + q.topic.n + '. ' + q.topic.title + '</a></span>' : '';
    return '<div class="q hl' + (multi ? ' multi' : '') + '" data-q="' + q.id + '" data-ctx="' + ctx + '">' +
      '<div class="q-top"><span class="q-type' + (q.t === 'scn' ? ' scn' : '') + '">' + TYPE_LABEL[q.t] + (multi ? ' · select ' + q.a.length : '') + '</span>' + from +
      '<button class="icon-btn q-bm' + (store.bmQ[q.id] ? ' on' : '') + '" data-act="bmq" aria-pressed="' + (!!store.bmQ[q.id]) + '" aria-label="Bookmark question">' + ICON.bm + '</button></div>' +
      '<p class="q-text">' + q.q + '</p><div class="opts">' + opts + '</div><div class="q-actions">' + acts + '</div>' + verdict + '</div>';
  }
  function isRight(q, sel) {
    if (sel.length !== q.a.length) return false;
    for (var i = 0; i < q.a.length; i++) if (sel.indexOf(q.a[i]) === -1) return false;
    return true;
  }

  /* ---------- render: topic card ---------- */
  var SRC = { manual: ['manual', 'L100 manual'], verify: ['verify', 'Verify'], mixed: ['manual', 'Manual + verify notes'] };
  function cardHTML(t, openQs) {
    var sec = secById(t.sec);
    var src = SRC[t.src] || SRC.manual;
    var m = !!store.mastered[t.id], b = !!store.bmT[t.id];
    var tags = (t.tags || []).slice(0, 6).map(function (g) { return '<span class="badge">' + esc(g) + '</span>'; }).join('');
    var qs = (t.qs || []).map(function (q) { return qHTML(q, 'card', false); }).join('');
    return '<article class="card' + (m ? ' mastered' : '') + '" id="' + t.id + '" data-t="' + t.id + '">' +
      '<div class="card-head"><span class="tnum">' + t.n + '</span><h3 class="hl">' + t.title + '</h3>' +
      '<div class="card-tools">' +
      '<button class="icon-btn' + (b ? ' on' : '') + '" data-act="bmt" aria-pressed="' + b + '" aria-label="Bookmark topic">' + ICON.bm + '</button>' +
      '<button class="icon-btn" data-act="copylink" aria-label="Copy link to topic">' + ICON.link + '</button></div></div>' +
      '<div class="meta hl"><span class="badge">Section ' + sec.id + '</span><span class="badge ' + src[0] + '">' + src[1] + '</span>' + (m ? '<span class="badge done">Mastered</span>' : '') + tags + '</div>' +
      '<div class="blk hl"><h4>Definition and core purpose</h4>' + t.def + '</div>' +
      '<div class="blk hl"><h4>How it works · configuration path · architecture</h4>' + t.how + '</div>' +
      '<div class="blk trap hl"><h4>Exam trap / key distinction</h4>' + t.trap + '</div>' +
      (t.ref ? '<p class="ref hl">Source: ' + t.ref + '</p>' : '') +
      '<details class="qs"' + (openQs ? ' open' : '') + '><summary>Exam questions (' + (t.qs || []).length + ')</summary>' + qs + '</details>' +
      '<div class="master-row"><button class="master-btn' + (m ? ' on' : '') + '" data-act="master" aria-pressed="' + m + '">' + ICON.check + (m ? 'Mastered' : 'Mark as mastered') + '</button></div>' +
      '</article>';
  }

  /* ---------- render: sidebar ---------- */
  function renderNav() {
    var totalM = TOPICS.filter(function (t) { return store.mastered[t.id]; }).length;
    $('#overall').innerHTML = '<b>' + totalM + ' / ' + TOPICS.length + '</b>topics mastered · ' + QUESTIONS.length + ' exam questions' +
      '<div class="bar" style="margin-top:8px"><i style="width:' + (TOPICS.length ? 100 * totalM / TOPICS.length : 0) + '%"></i></div>';
    var items = ['<li><button class="sec-btn all' + (state.sec === 0 ? ' on' : '') + '" data-sec="0"><span class="sec-num">All</span><span class="sec-title">All sections</span><span class="sec-meta">' + TOPICS.length + ' topics</span></button></li>'];
    var pills = ['<button class="pill' + (state.sec === 0 ? ' on' : '') + '" data-sec="0">All</button>'];
    DATA.forEach(function (s) {
      var mm = s.topics.filter(function (t) { return store.mastered[t.id]; }).length;
      var pct = s.topics.length ? Math.round(100 * mm / s.topics.length) : 0;
      items.push('<li><button class="sec-btn' + (state.sec === s.id ? ' on' : '') + '" data-sec="' + s.id + '"><span class="sec-num">' + s.id + '</span><span class="sec-title">' + s.title + '</span>' +
        '<span class="sec-meta">' + s.topics.length + ' topics · ' + mm + ' mastered <span class="bar" aria-label="' + pct + '% mastered"><i style="width:' + pct + '%"></i></span></span></button></li>');
      pills.push('<button class="pill' + (state.sec === s.id ? ' on' : '') + '" data-sec="' + s.id + '">S' + s.id + ' · ' + s.short + ' (' + mm + '/' + s.topics.length + ')</button>');
    });
    $('#secList').innerHTML = items.join('');
    $('#pills').innerHTML = pills.join('');
  }

  /* ---------- render: main ---------- */
  function render() {
    renderNav();
    $$('.chip').forEach(function (c) { c.classList.toggle('on', c.dataset.f === state.filter); });
    $$('.mode').forEach(function (m) { var on = m.dataset.mode === state.mode; m.classList.toggle('on', on); m.setAttribute('aria-selected', on); });
    $('#clearBtn').hidden = !state.q;
    if (state.mode === 'quiz') return renderQuiz();
    var pq = parseQuery(state.q);
    var f = state.filter;
    var showTopics = f === 'all' || f === 'concepts' || f === 'bookmarked' || f === 'unmastered';
    var showQs = f === 'questions' || f === 'scenario' || (pq.phrase && (f === 'all' || f === 'bookmarked' || f === 'unmastered')) || (f === 'bookmarked');
    var topics = showTopics ? topicPool(pq) : [];
    var qs = showQs ? questionPool(pq) : [];
    if (f === 'bookmarked' && !pq.phrase) qs = qs.filter(function (q) { return store.bmQ[q.id]; });
    updateChipCounts(pq);

    var html = [];
    var secLabel = state.sec ? 'Section ' + state.sec : 'all sections';
    var parts = [];
    if (showTopics) parts.push(topics.length + ' topic' + (topics.length === 1 ? '' : 's'));
    if (showQs) parts.push(qs.length + ' question' + (qs.length === 1 ? '' : 's'));
    $('#status').textContent = (pq.phrase ? 'Results for “' + state.q.trim() + '” in ' : 'Showing ') + secLabel + ': ' + parts.join(' and ') + '.';

    if (pq.phrase) {
      if (showTopics) {
        html.push('<h2 class="group-title">Topic dictionary cards (' + topics.length + ')</h2>');
        html.push(topics.length ? topics.map(function (t) { return cardHTML(t, false); }).join('') : '<p class="empty">No topic cards match.</p>');
      }
      if (showQs) {
        html.push('<h2 class="group-title">Exam questions (' + qs.length + ')</h2>');
        html.push(qs.length ? qs.map(function (q) { return qHTML(q, 'list', true); }).join('') : '<p class="empty">No questions match.</p>');
      }
    } else if (showTopics) {
      var openQs = f !== 'concepts';
      var bySec = {};
      topics.forEach(function (t) { (bySec[t.sec] = bySec[t.sec] || []).push(t); });
      DATA.forEach(function (s) {
        if (!bySec[s.id]) return;
        html.push('<div class="sec-head" id="s' + s.id + '"><span class="sec-num">' + s.id + '</span><h2>' + s.title + '</h2><p>' + s.blurb + '</p></div>');
        html.push(bySec[s.id].map(function (t) { return cardHTML(t, openQs); }).join(''));
      });
      if (!topics.length) html.push('<p class="empty">' + (f === 'bookmarked' ? 'No bookmarked topics yet. Use the bookmark icon on any card.' : f === 'unmastered' ? 'Every topic here is mastered. Nice work.' : 'No topics.') + '</p>');
      if (f === 'bookmarked') {
        html.push('<h2 class="group-title">Bookmarked questions (' + qs.length + ')</h2>');
        html.push(qs.length ? qs.map(function (q) { return qHTML(q, 'list', true); }).join('') : '<p class="empty">No bookmarked questions yet.</p>');
      }
    } else {
      var lastSec = 0;
      qs.forEach(function (q) {
        if (q.sec !== lastSec) { lastSec = q.sec; var s = secById(q.sec); html.push('<div class="sec-head"><span class="sec-num">' + s.id + '</span><h2>' + s.title + '</h2></div>'); }
        html.push(qHTML(q, 'list', true));
      });
      if (!qs.length) html.push('<p class="empty">No questions match.</p>');
    }
    $('#view').innerHTML = html.join('');
    if (pq.phrase) highlight($('#view'), pq);
  }

  function updateChipCounts(pq) {
    var counts = pq.phrase ? {
      all: topicPoolFor('all', pq).length + questionPool(pq, 'all').length,
      concepts: topicPoolFor('concepts', pq).length,
      questions: questionPool(pq, 'questions').length,
      scenario: questionPool(pq, 'scenario').length
    } : {};
    $$('.chip').forEach(function (c) {
      var n = counts[c.dataset.f];
      var base = c.dataset.label || (c.dataset.label = c.textContent);
      c.innerHTML = esc(base) + (n !== undefined ? '<span class="n">' + n + '</span>' : '');
    });
  }
  function topicPoolFor(f, pq) { var keep = state.filter; state.filter = f; var r = topicPool(pq); state.filter = keep; return r; }

  /* ---------- highlight ---------- */
  function highlight(root, pq) {
    var pats = [pq.phrase].concat(pq.tokens.filter(function (k) { return k.length >= 3 && k !== pq.phrase; }));
    pats = pats.filter(Boolean).sort(function (a, b) { return b.length - a.length; })
      .map(function (p) { var r = p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s+').replace(/-/g, '[-\\u2010-\\u2015]'); return p.length <= 3 ? '(?<![A-Za-z0-9])' + r + '(?![A-Za-z0-9])' : r; });
    if (!pats.length) return;
    var re = new RegExp('(' + pats.join('|') + ')', 'gi');
    var scopes = $$('.hl', root);
    if (root.classList && root.classList.contains('hl')) scopes.unshift(root);
    scopes.forEach(function (scope) {
      var walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, null);
      var nodes = [], n;
      while ((n = walker.nextNode())) { if (n.nodeValue.trim() && !(n.parentNode.closest && n.parentNode.closest('mark,.q-type,button.icon-btn'))) nodes.push(n); }
      nodes.forEach(function (node) {
        var text = node.nodeValue;
        re.lastIndex = 0;
        if (!re.test(text)) return;
        re.lastIndex = 0;
        var frag = document.createDocumentFragment(), last = 0, m;
        while ((m = re.exec(text))) {
          if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
          var mk = document.createElement('mark'); mk.textContent = m[0]; frag.appendChild(mk);
          last = m.index + m[0].length;
          if (m[0].length === 0) re.lastIndex++;
        }
        if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
        node.parentNode.replaceChild(frag, node);
      });
    });
  }

  /* ---------- quiz ---------- */
  function buildQuiz() {
    var pq = parseQuery(state.q);
    var f = state.filter === 'concepts' || state.filter === 'questions' ? 'all' : state.filter;
    var pool = questionPool(pq, f);
    if (f === 'bookmarked') pool = pool.filter(function (q) { return store.bmQ[q.id] || store.bmT[q.topic.id]; });
    var ids = pool.map(function (q) { return q.id; });
    for (var i = ids.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = ids[i]; ids[i] = ids[j]; ids[j] = t; }
    quiz = { ids: ids, i: 0, res: {}, sig: sig(), run: (quiz ? quiz.run + 1 : 1) };
    Object.keys(answers).forEach(function (k) { if (k.indexOf('quiz') === 0) delete answers[k]; });
  }
  function sig() { return [state.q, state.filter, state.sec].join('|'); }
  function renderQuiz() {
    updateChipCounts(parseQuery(state.q));
    if (!quiz || quiz.sig !== sig()) buildQuiz();
    var scope = (state.sec ? 'Section ' + state.sec : 'All sections') + (state.q ? ' · matching “' + state.q.trim() + '”' : '') + (state.filter !== 'all' ? ' · ' + state.filter : '');
    $('#status').textContent = 'Quiz mode: ' + scope + '.';
    if (!quiz.ids.length) { $('#view').innerHTML = '<div class="quiz"><p class="empty">No questions in this scope. Change the section, filter or search.</p></div>'; return; }
    var answered = Object.keys(quiz.res).length;
    var right = Object.keys(quiz.res).filter(function (k) { return quiz.res[k]; }).length;
    if (quiz.i >= quiz.ids.length) {
      var missed = quiz.ids.filter(function (id) { return quiz.res[id] === false; });
      $('#view').innerHTML = '<div class="quiz"><div class="card"><h3>Quiz complete</h3><div class="score">' + right + ' / ' + quiz.ids.length + '</div>' +
        '<p>' + (answered < quiz.ids.length ? (quiz.ids.length - answered) + ' question(s) were skipped or only revealed. ' : '') + (missed.length ? missed.length + ' answered incorrectly.' : 'No wrong answers.') + '</p>' +
        '<div class="q-actions">' + (missed.length ? '<button class="btn" data-act="qz-missed">Retry the ' + missed.length + ' missed</button>' : '') + '<button class="btn ghost" data-act="qz-new">New shuffled quiz</button></div></div></div>';
      return;
    }
    var q = Q_BY_ID[quiz.ids[quiz.i]];
    var pct = Math.round(100 * quiz.i / quiz.ids.length);
    $('#view').innerHTML = '<div class="quiz"><div class="quiz-bar"><span>Question <b>' + (quiz.i + 1) + '</b> of ' + quiz.ids.length + '</span><span class="bar"><i style="width:' + pct + '%"></i></span><span>Score <b>' + right + '</b> / ' + answered + '</span></div>' +
      qHTML(q, 'quiz' + quiz.run, true) +
      '<div class="quiz-nav"><button class="btn ghost" data-act="qz-prev"' + (quiz.i ? '' : ' disabled') + '>Previous</button><button class="btn ghost" data-act="qz-new">Restart</button><button class="btn" data-act="qz-next">' + (quiz.i === quiz.ids.length - 1 ? 'Finish' : 'Next') + '</button></div></div>';
  }

  /* ---------- events ---------- */
  function rerenderQuestion(el) {
    var q = Q_BY_ID[el.dataset.q];
    var ctx = el.dataset.ctx;
    var wrap = document.createElement('div');
    wrap.innerHTML = qHTML(q, ctx, !!el.querySelector('.q-from'));
    var fresh = wrap.firstChild;
    el.parentNode.replaceChild(fresh, el);
    if (state.q && state.mode === 'dict') highlight(fresh, parseQuery(state.q));
  }

  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-act],[data-sec],[data-mode],[data-f]');
    if (!b) return;
    if (b.dataset.sec !== undefined) { setSec(+b.dataset.sec); closeSide(); return; }
    if (b.dataset.mode) { state.mode = b.dataset.mode; render(); window.scrollTo(0, 0); return; }
    if (b.dataset.f) { state.filter = b.dataset.f; render(); window.scrollTo(0, 0); return; }
    var act = b.dataset.act;
    var qEl = b.closest('.q');
    var card = b.closest('.card[data-t]');
    if (qEl && (act === 'opt' || act === 'check' || act === 'reveal' || act === 'reset')) {
      var q = Q_BY_ID[qEl.dataset.q], key = qEl.dataset.ctx + ':' + q.id;
      var st = answers[key] || (answers[key] = { sel: [], done: false, shown: false });
      if (act === 'opt') {
        var oi = +b.dataset.o;
        if (q.t === 'multi') { var at = st.sel.indexOf(oi); if (at > -1) st.sel.splice(at, 1); else st.sel.push(oi); }
        else { st.sel = [oi]; st.done = true; }
      } else if (act === 'check') { st.done = true; }
      else if (act === 'reveal') { st.shown = true; }
      else if (act === 'reset') { answers[key] = { sel: [], done: false, shown: false }; }
      if (quiz && qEl.dataset.ctx === 'quiz' + quiz.run) {
        if (answers[key].done) quiz.res[q.id] = isRight(q, answers[key].sel);
        else if (act === 'reset') delete quiz.res[q.id];
        if (answers[key].shown && !answers[key].done && quiz.res[q.id] === undefined) quiz.res[q.id] = false;
        renderQuiz(); return;
      }
      rerenderQuestion(qEl);
      return;
    }
    if (act === 'bmq' && qEl) {
      var id = qEl.dataset.q;
      if (store.bmQ[id]) delete store.bmQ[id]; else store.bmQ[id] = 1;
      save(); b.classList.toggle('on', !!store.bmQ[id]); b.setAttribute('aria-pressed', !!store.bmQ[id]);
      return;
    }
    if (act === 'bmt' && card) {
      var tid = card.dataset.t;
      if (store.bmT[tid]) delete store.bmT[tid]; else store.bmT[tid] = 1;
      save(); b.classList.toggle('on', !!store.bmT[tid]); b.setAttribute('aria-pressed', !!store.bmT[tid]);
      return;
    }
    if (act === 'master' && card) {
      var mid = card.dataset.t;
      if (store.mastered[mid]) delete store.mastered[mid]; else store.mastered[mid] = 1;
      save();
      var y = card.getBoundingClientRect().top;
      if (state.filter === 'unmastered') { render(); return; }
      var w = document.createElement('div'); w.innerHTML = cardHTML(TOPIC_BY_ID[mid], card.querySelector('details.qs').open);
      card.parentNode.replaceChild(w.firstChild, card);
      if (state.q) highlight(document.getElementById(mid), parseQuery(state.q));
      renderNav();
      var nc = document.getElementById(mid); window.scrollBy(0, nc.getBoundingClientRect().top - y);
      return;
    }
    if (act === 'copylink' && card) {
      var url = location.href.split('#')[0] + '#' + card.dataset.t;
      try { history.replaceState(null, '', '#' + card.dataset.t); } catch (e) { }
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { flash('Link copied'); }, function () { flash('Link is in the address bar'); });
      else flash('Link is in the address bar');
      return;
    }
    if (act === 'goto') { ev.preventDefault(); gotoTopic(b.dataset.t); return; }
    if (act === 'qz-next') { quiz.i++; renderQuiz(); window.scrollTo(0, 0); return; }
    if (act === 'qz-prev') { quiz.i = Math.max(0, quiz.i - 1); renderQuiz(); return; }
    if (act === 'qz-new') { quiz = null; renderQuiz(); return; }
    if (act === 'qz-missed') {
      var missed = quiz.ids.filter(function (id) { return quiz.res[id] === false; });
      quiz = { ids: missed, i: 0, res: {}, sig: sig(), run: quiz.run + 1 };
      renderQuiz(); return;
    }
  });

  function flash(msg) { var s = $('#status'); var old = s.textContent; s.textContent = msg; setTimeout(function () { if (s.textContent === msg) s.textContent = old; }, 1600); }

  function setSec(id) {
    state.sec = id;
    try { history.replaceState(null, '', id ? '#s' + id : location.pathname + location.search); } catch (e) { }
    render();
    window.scrollTo(0, 0);
  }
  function gotoTopic(tid) {
    var t = TOPIC_BY_ID[tid]; if (!t) return;
    state.mode = 'dict'; state.q = ''; $('#q').value = ''; state.filter = 'all';
    if (state.sec && state.sec !== t.sec) state.sec = t.sec;
    render();
    try { history.replaceState(null, '', '#' + tid); } catch (e) { }
    var el = document.getElementById(tid);
    if (el) { el.scrollIntoView({ block: 'start' }); el.querySelector('h3').focus && el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); }
  }

  var timer;
  $('#q').addEventListener('input', function (e) {
    state.q = e.target.value;
    $('#clearBtn').hidden = !state.q;
    clearTimeout(timer);
    timer = setTimeout(function () { render(); window.scrollTo(0, 0); }, 40);
  });
  $('#q').addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (state.q) { clearSearch(); } else { e.target.blur(); } }
  });
  function clearSearch() { $('#q').value = ''; state.q = ''; render(); $('#q').focus(); }
  $('#clearBtn').addEventListener('click', clearSearch);
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !e.metaKey && !e.ctrlKey) { e.preventDefault(); var i = $('#q'); i.focus(); i.select(); }
    if (e.key === 'Escape' && $('#sidebar').classList.contains('open')) closeSide();
  });
  $('#brandLink').addEventListener('click', function (e) { e.preventDefault(); state.q = ''; $('#q').value = ''; state.filter = 'all'; state.mode = 'dict'; setSec(0); });

  /* sidebar drawer */
  function openSide() { $('#sidebar').classList.add('open'); $('#scrim').hidden = false; $('#menuBtn').setAttribute('aria-expanded', 'true'); }
  function closeSide() { $('#sidebar').classList.remove('open'); $('#scrim').hidden = true; $('#menuBtn').setAttribute('aria-expanded', 'false'); }
  $('#menuBtn').addEventListener('click', openSide);
  $('#closeSide').addEventListener('click', closeSide);
  $('#scrim').addEventListener('click', closeSide);

  /* theme */
  function applyTheme() { if (store.theme) document.documentElement.setAttribute('data-theme', store.theme); }
  $('#themeBtn').addEventListener('click', function () {
    var cur = document.documentElement.getAttribute('data-theme');
    if (!cur) cur = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    store.theme = cur === 'dark' ? 'light' : 'dark';
    applyTheme(); save();
  });
  applyTheme();

  /* sticky header height */
  var top = $('#top');
  function setTopH() { document.documentElement.style.setProperty('--top-h', top.offsetHeight + 'px'); }
  if (window.ResizeObserver) { var ro = new ResizeObserver(setTopH); ro.observe(top); } else window.addEventListener('resize', setTopH);
  setTopH();

  /* hash routing: #s3 (section) or #t12 (topic) */
  function fromHash() {
    var h = (location.hash || '').slice(1);
    if (/^s[1-9]$/.test(h)) { state.sec = +h.slice(1); render(); return; }
    if (/^t\d+$/.test(h) && TOPIC_BY_ID[h]) { render(); var el = document.getElementById(h); if (el) el.scrollIntoView({ block: 'start' }); return; }
    render();
  }
  window.addEventListener('hashchange', fromHash);

  /* expose for tests */
  window.SCIP_APP = { topics: TOPICS.length, questions: QUESTIONS.length, sections: DATA.length };

  if (!TOPICS.length) { $('#view').innerHTML = '<p class="empty">The data files did not load. Check that the data folder sits next to index.html.</p>'; return; }
  fromHash();
})();
