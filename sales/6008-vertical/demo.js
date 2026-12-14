/* Fuji 竖屏 · 统一 DEMO 控制器
 * 所有页面共用：左下常驻 DEMO → 状态地图 → 直达任意页面 / 状态
 * 用法：在 </body> 前引入 <script src="demo.js" data-fuji-demo></script>
 */
(function () {
  'use strict';
  if (window.__fujiDemoReady) return;
  window.__fujiDemoReady = true;

  var PAGE = location.pathname.split('/').pop() || 'index.html';
  var QS = new URLSearchParams(location.search);

  // 页面文件（与交付目录一一对应）
  var F = {
    home: 'welcome-horizontal-1-row.html',
    products: 'flow-products.html',
    pay: 'checkout-ratio-40-60.html',
    make: 'flow-preparation.html'
  };

  // 状态地图：分组 → 入口。action 分两类：go=跨页跳转，call=本页原地切换
  var GROUPS = [
    { label: '流程页面', items: [
      { t: '欢迎页', go: F.home, p: {} },
      { t: '商品页', go: F.products, p: {} },
      { t: '支付页', go: F.pay, p: { methods: 3, state: 'confirm' } },
      { t: '制作页', go: F.make, p: { cups: 3, state: 'make1' } }
    ]},
      { label: '支付方式 · 多选', kind: 'ways', items: [
{ id: 'vietqr', t: 'VQR' },
{ id: 'momo', t: 'MOMO' },
{ id: 'cash', t: '现金' },
{ id: 'card', t: 'POS' }
]},
{ label: '支付页 · 状态', items: [
      { t: '方式选择页', act: 'payState', v: 'confirm' },
      { t: '扫码支付', act: 'payState', v: 'waiting' },
      { t: '现金支付', act: 'payState', v: 'cash' },
      { t: '刷卡支付', act: 'payState', v: 'card' },
      { t: '支付成功', act: 'payResult', v: 'paid' },
      { t: '支付失败', act: 'payResult', v: 'failed' }
    ]},
    { label: '商品页', items: [
      { t: '有购物车', go: F.products, p: { cart: 1 } },
      { t: '无购物车', go: F.products, p: { cart: 0 } },
      { t: '已投入现金', go: F.products, p: { cart: 1, cash: 50000 } },
      { t: '现金为 0', go: F.products, p: { cart: 1, cash: 0 } }
    ]},
    { label: '购物车 · 二次配置页（点商品看效果）', items: [
      { t: '冰摩卡 · 中间弹出', act: 'cfgDemo', v: '4' },
      { t: '浓缩咖啡 · 中间弹出', act: 'cfgDemo', v: '5' },
      { t: '冰馥芮白 · 中间弹出', act: 'cfgDemo', v: '6' },
      { t: '冰美式 · 底部抽屉', act: 'cfgDemo', v: '1' }
    ]},
    { label: '购物车 · 弹窗形态', items: [
      { t: '打开购物车', act: 'cartDemo', v: 'open' },
      { t: '中间弹窗（默认）', act: 'cartDemo', v: 'center' },
      { t: '底部抽屉（旧方案）', act: 'cartDemo', v: 'drawer' }
    ]},
    { label: '制作页 · 杯数', kind: 'cups', items: [
      { t: '1 杯', n: 1, go: F.make, p: { cups: 1, state: 'make1' } },
      { t: '2 杯', n: 2, go: F.make, p: { cups: 2, state: 'make1' } },
      { t: '3 杯', n: 3, go: F.make, p: { cups: 3, state: 'make1' } }
    ]},
    { label: '制作页 · 阶段', kind: 'stage', items: [
      { t: '制作中', go: F.make, p: { cups: 3, state: 'make1' } },
      { t: '待取走(第1杯)', go: F.make, p: { cups: 3, state: 'ready1' } },
      { t: '末杯待取走', go: F.make, p: { cups: 3, state: 'ready3' } }
    ]},
    { label: '制作页 · 操作', items: [
      { t: '取走当前杯', act: 'takeCup' }
    ]}
  ];

  var CSS = [
    '.fuji-demo-trigger{position:absolute;left:26px;bottom:26px;z-index:9000;display:flex;align-items:center;gap:10px;padding:13px 22px;border:0;border-radius:999px;background:#08395c;color:#fff;box-shadow:0 8px 26px rgba(4,26,42,.36);cursor:pointer;font:800 20px/1 -apple-system,"PingFang SC",sans-serif;letter-spacing:.04em}',
    '.fuji-demo-trigger b{font-size:18px;letter-spacing:.12em}',
    '.fuji-demo-trigger i{font-style:normal;font-size:16px;font-weight:600;color:#8fd0ff}',
    '.fuji-demo-dock{position:absolute;inset:0;z-index:9100;display:none}',
    '.fuji-demo-dock.is-open{display:block}',
    '.fuji-demo-scrim{position:absolute;inset:0;background:rgba(6,28,45,.34)}',
    '.fuji-demo-panel{position:absolute;left:18px;top:80px;width:980px;max-height:1740px;overflow-y:auto;padding:26px 30px 32px;border-radius:26px;background:linear-gradient(158deg,#0b4f80 0%,#08395c 100%);box-shadow:0 24px 70px rgba(4,26,42,.5)}',
    '.fuji-demo-head{display:flex;align-items:center;gap:12px;padding-bottom:18px;border-bottom:1px solid rgba(255,255,255,.18)}',
    '.fuji-demo-badge{padding:5px 11px;border-radius:7px;background:#fff;color:#08395c;font-size:16px;font-weight:900;letter-spacing:.1em}',
    '.fuji-demo-title{font-size:26px;font-weight:800;color:#fff}',
    '.fuji-demo-close{margin-left:auto;width:46px;height:46px;border:0;border-radius:50%;background:rgba(255,255,255,.16);color:#fff;font-size:22px;cursor:pointer}',
    '.fuji-demo-group{margin-top:20px}',
    '.fuji-demo-label{margin:0 0 12px;color:rgba(255,255,255,.72);font-size:17px;font-weight:700}',
    '.fuji-demo-row{display:flex;flex-wrap:wrap;gap:12px}',
    '.fuji-demo-chip{padding:12px 18px;border:1px solid rgba(255,255,255,.28);border-radius:999px;background:rgba(255,255,255,.10);color:#fff;font:700 18px/1 -apple-system,"PingFang SC",sans-serif;cursor:pointer;white-space:nowrap}',
    '.fuji-demo-chip:hover{background:rgba(255,255,255,.22)}',
    '.fuji-demo-chip.is-now{border-color:#fff;background:#fff;color:#08395c}',
    '.fuji-demo-chip.is-cur{border-color:#7fd4ff;background:rgba(127,212,255,.22);color:#fff;box-shadow:inset 0 0 0 1px rgba(127,212,255,.5)}',
    '.fuji-demo-check{display:flex;align-items:center;gap:11px;padding:11px 18px 11px 13px;border:1px solid rgba(255,255,255,.28);border-radius:999px;background:rgba(255,255,255,.10);color:#fff;font:700 18px/1 -apple-system,"PingFang SC",sans-serif;cursor:pointer;white-space:nowrap;transition:background .16s ease,border-color .16s ease}',
    '.fuji-demo-check:hover{background:rgba(255,255,255,.22)}',
    '.fuji-demo-check i{display:flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:7px;border:2px solid rgba(255,255,255,.55);font-style:normal;flex:none}',
    '.fuji-demo-check.on{background:#fff;border-color:#fff;color:#08395c}',
    '.fuji-demo-check.on i{background:#0877c9;border-color:#0877c9;color:#fff}',
    '.fuji-demo-count{margin-top:12px;color:rgba(255,255,255,.72);font-size:16px;line-height:1.4}',
    '.fuji-demo-note{margin:20px 0 0;color:rgba(255,255,255,.6);font-size:16px;line-height:1.5}',
    '.fuji-demo-page{position:absolute;right:24px;bottom:30px;z-index:9000;padding:8px 14px;border-radius:999px;background:rgba(8,57,92,.72);color:#fff;font:600 14px/1 -apple-system,sans-serif}'
  ].join('\n');

  function injectCSS() {
    var s = document.createElement('style');
    s.setAttribute('data-fuji-demo-style', '');
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  // 移除各页旧的内联 DEMO / debugDock，避免两套面板并存
  function removeLegacy() {
    var ids = ['flowNavDock', 'flowNavTrigger', 'debugDock', 'debugTrigger', 'demoTrigger'];
    ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.parentNode) el.parentNode.removeChild(el);
    });
    Array.prototype.forEach.call(document.querySelectorAll('.flow-nav-dock,.debug-dock,.flow-nav-trigger,.debug-trigger,.demo-trigger'), function (el) {
      if (el.parentNode) el.parentNode.removeChild(el);
    });
  }

  // ===== 当前实际杯数（与制作页保持一致）=====
function currentCups() {
  try {
    if (window.fujiPrepView && typeof window.fujiPrepView.cups === 'number') return window.fujiPrepView.cups;
  } catch (e) {}
  try {
    var q = new URLSearchParams(location.search);
    // 支付页/商品页用 items（订单杯数），制作页用 cups
    var n = Number(q.get('items'));
    if (!(n >= 1 && n <= 3)) n = Number(q.get('cups'));
    if (n >= 1 && n <= 3) return n;
  } catch (e) {}
  return 3;
}
// ===== 支付方式多选（DEMO 勾选）=====
var WAY_ORDER = ['vietqr', 'momo', 'cash', 'card'];
var WAYS_KEY = 'fuji.demo.ways';
function selectedWays() {
  var ids = null;
  try { ids = JSON.parse(sessionStorage.getItem(WAYS_KEY) || 'null'); } catch (e) { ids = null; }
  if (!Array.isArray(ids) || !ids.length) ids = ['vietqr'];   // 全不勾 → 默认 VQR
  return WAY_ORDER.filter(function (id) { return ids.indexOf(id) >= 0; });
}
function saveWays(ids) {
  try { sessionStorage.setItem(WAYS_KEY, JSON.stringify(ids)); } catch (e) {}
}
function waysSummary() {
  var n = selectedWays().length;
  return '已选 ' + n + ' 种 · 支付页显示 ' + n + ' 个按钮';
}
// 勾选变化 → 应用到支付页
function applyWays() {
  var ids = selectedWays();
  var view = window.fujiCheckoutView;
  if (view && typeof view.setWays === 'function') { view.setWays(ids); return; }
  // 不在支付页：带参跳过去
  location.href = url('checkout-ratio-40-60.html', { methods: ids.length, ways: ids.join(','), state: 'confirm' });
}
// 勾选切换
function toggleWay(id) {
  var ids = selectedWays().slice();
  var i = ids.indexOf(id);
  if (i >= 0) ids.splice(i, 1); else ids.push(id);
  if (!ids.length) ids = ['vietqr'];        // 全不勾 → 默认 VQR
  ids = WAY_ORDER.filter(function (x) { return ids.indexOf(x) >= 0; });  // 固定顺序
  saveWays(ids);
  refreshChecks();
  applyWays();
}
// 刷新勾选态与计数文案
function refreshChecks() {
  var ids = selectedWays();
  Array.prototype.forEach.call(document.querySelectorAll('[data-fuji-demo-way]'), function (b) {
    var on = ids.indexOf(b.getAttribute('data-fuji-demo-way')) >= 0;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
    var box = b.querySelector('i');
    if (box) box.textContent = on ? '✓' : '';
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-fuji-demo-count]'), function (el) {
    el.textContent = waysSummary();
  });
}
function url(file, params) {
    var u = new URL(file, location.href);
    var lang = QS.get('lang');
    u.searchParams.set('embed', '1');
    if (lang) u.searchParams.set('lang', lang);
    Object.keys(params || {}).forEach(function (k) { u.searchParams.set(k, params[k]); });
    return u.href;
  }

  function isCurrent(file) {
    return PAGE === file;
  }

  function callInPage(item) {
    var ok = false;
    if (item.act === 'payState' && window.fujiCheckoutView && window.fujiCheckoutView.setState) {
      ok = window.fujiCheckoutView.setState(item.v) !== false;
    } else if (item.act === 'payResult' && window.fujiCheckoutView && window.fujiCheckoutView.setPayResult) {
      window.fujiCheckoutView.setPayResult(item.v); ok = true;
    } else if (item.act === 'takeCup' && window.fujiPrepView && window.fujiPrepView.taken) {
// taken() 返回 false 表示当前不是「待取走」状态，此时不应再跳转
window.fujiPrepView.taken();
ok = true;
} else if (item.act === 'lang' && window.FujiI18n && window.FujiI18n.setLang) {
      window.FujiI18n.setLang(item.v); return true;
    } else if (item.act === 'cfgDemo' && window.openConfig) {
      // 原地打开指定商品的配置页：4/5/6 居中，其余底部
      window.openConfig(Number(item.v)); return true;
    } else if (item.act === 'cartDemo' && window.setCartOpen) {
      // 购物车内容在中间弹窗 / 底部抽屉之间原地切换
      if (item.v !== 'open') document.documentElement.classList.toggle('cart-center', item.v === 'center');
      window.setCartOpen(true); return true;
    }
    return ok;
  }

  function activate(item) {
    if (item.act) {
      if (callInPage(item)) { syncNow(item); return; }
      // 本页无对应 API：带参跳到支付页，保留目标状态
      var target = item.act === 'payResult'
        ? { methods: 3, state: 'confirm', payresult: item.v }
        : { methods: 3, state: item.v };
      location.href = url(F.pay, target);
      return;
    }
    var target = item.go;
    var params = item.p || {};
    if (isCurrent(target) && (target === F.pay || target === F.make)) {
      var applied = false;
      if (target === F.pay && window.fujiCheckoutView) {
        if (params.methods) window.fujiCheckoutView.setMethods(params.methods);
        if (params.state) window.fujiCheckoutView.setState(params.state);
        applied = true;
      } else if (target === F.make && window.fujiPrepView) {
        if (params.cups) window.fujiPrepView.setCupCount(params.cups);
        if (params.state) window.fujiPrepView.show(params.state);
        applied = true;
      }
      if (applied) { syncNow(item); return; }
    }
    location.href = url(target, params);
  }

  function markCurrent() {
    var buttons = document.querySelectorAll('[data-fuji-demo-go]');
    Array.prototype.forEach.call(buttons, function (b) {
      var file = b.getAttribute('data-fuji-demo-go');
      var same = file === PAGE;
      if (same) {
        var raw = b.getAttribute('data-fuji-demo-params') || '';
        var p = new URLSearchParams(raw);
        ['methods', 'state', 'cups', 'cart', 'page', 'lang', 'cfg'].forEach(function (k) {
          if (p.has(k) && QS.get(k) !== p.get(k)) same = false;
        });
      }
      b.classList.toggle('is-now', !!same);
    });
  }

  function syncNow(item) {
    markCurrent();
  }

  function build() {
    var stage = document.getElementById('stage') || document.body;
    injectCSS();
    removeLegacy();

    var trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'fuji-demo-trigger';
    trigger.innerHTML = '<b>FUJI</b><i>DEMO</i>';
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-expanded', 'false');

    var dock = document.createElement('div');
    dock.className = 'fuji-demo-dock';
    dock.setAttribute('role', 'dialog');
    dock.innerHTML = '<div class="fuji-demo-scrim" data-fuji-demo-close></div>' +
      '<div class="fuji-demo-panel"><div class="fuji-demo-head">' +
      '<span class="fuji-demo-badge">DEMO</span><span class="fuji-demo-title">Fuji 竖屏 · 状态切换</span>' +
      '<button class="fuji-demo-close" type="button" data-fuji-demo-close aria-label="关闭">×</button></div>' +
      GROUPS.map(function (g) {
        return '<div class="fuji-demo-group"><p class="fuji-demo-label">' + g.label + '</p><div class="fuji-demo-row">' +
          g.items.map(function (it) {
            if (g.kind === 'cups') {
              var cur = currentCups();
              var isCur = it.n === cur;
              var qc = new URLSearchParams();
              qc.set('cups', String(it.n)); qc.set('state', 'make1');
              return '<button class="fuji-demo-chip' + (isCur ? ' is-cur' : '') + '" type="button" data-fuji-demo-go="' + it.go + '" data-fuji-demo-params="' + qc.toString() + '">' + it.t + (isCur ? ' · 当前' : '') + '</button>';
            }
            if (g.kind === 'stage') {
              var cups = currentCups();
              var q2 = new URLSearchParams();
              Object.keys(it.p || {}).forEach(function (k) { q2.set(k, k === 'cups' ? String(cups) : it.p[k]); });
              return '<button class="fuji-demo-chip" type="button" data-fuji-demo-go="' + it.go + '" data-fuji-demo-params="' + q2.toString() + '">' + it.t + '</button>';
            }
            if (g.kind === 'ways') {
              var on = selectedWays().indexOf(it.id) >= 0;
              return '<button class="fuji-demo-check' + (on ? ' on' : '') + '" type="button" data-fuji-demo-way="' + it.id + '" aria-pressed="' + (on ? 'true' : 'false') + '"><i>' + (on ? '✓' : '') + '</i>' + it.t + '</button>';
            }
            if (it.act) return '<button class="fuji-demo-chip" type="button" data-fuji-demo-act="' + it.act + '" data-fuji-demo-v="' + it.v + '">' + it.t + '</button>';
            var q = new URLSearchParams();
            Object.keys(it.p || {}).forEach(function (k) { q.set(k, it.p[k]); });
            return '<button class="fuji-demo-chip" type="button" data-fuji-demo-go="' + it.go + '"' +
              (Object.keys(it.p || {}).length ? ' data-fuji-demo-params="' + q.toString() + '"' : '') + '>' + it.t + '</button>';
          }).join('') + '</div>' + (g.kind === 'ways' ? '<p class="fuji-demo-count" data-fuji-demo-count>' + waysSummary() + '</p>' : '') + '</div>';
      }).join('') +
      '<p class="fuji-demo-note">链路：欢迎页 → 商品页 → 支付页 → 制作页。二次配置页：冰摩卡/浓缩咖啡/冰馥芮白居中弹出，其余底部抽屉。购物车内容同样在屏幕中间弹窗显示；点条目「编辑」预填配置，保存后回到购物车弹窗；可一键切回旧底部抽屉方案。</p></div>';

    var tag = document.createElement('div');
    tag.className = 'fuji-demo-page';
    tag.textContent = PAGE;

    stage.appendChild(trigger);
    stage.appendChild(dock);
    stage.appendChild(tag);

    function open() { dock.classList.add('is-open'); trigger.setAttribute('aria-expanded', 'true'); }
    function close() { dock.classList.remove('is-open'); trigger.setAttribute('aria-expanded', 'false'); }
    window.fujiDemo = { open: open, close: close, goto: function (file, params) { activate({ go: file, p: params || {} }); } };

    function stop(e) { e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation(); }

    trigger.addEventListener('click', function (e) { stop(e); open(); });
    dock.addEventListener('click', function (e) {
      stop(e);
      if (e.target.closest('[data-fuji-demo-close]')) { close(); return; }
      var act = e.target.closest('[data-fuji-demo-act]');
      if (act) { close(); activate({ act: act.getAttribute('data-fuji-demo-act'), v: act.getAttribute('data-fuji-demo-v') }); return; }
      var way = e.target.closest('[data-fuji-demo-way]');
if (way) { toggleWay(way.getAttribute('data-fuji-demo-way')); return; }
var go = e.target.closest('[data-fuji-demo-go]');
      if (go) {
        close();
        var raw = go.getAttribute('data-fuji-demo-params') || '';
        var p = {};
        new URLSearchParams(raw).forEach(function (v, k) { p[k] = v; });
        activate({ go: go.getAttribute('data-fuji-demo-go'), p: p });
      }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    markCurrent();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(build, 0); });
  else setTimeout(build, 0);
})();
