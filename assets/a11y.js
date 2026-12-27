/*
  נגישות: כפתור ותפריט שמופיעים בכל עמודי האתר.
  כדי להוסיף לעמוד חדש, שורה אחת בתוך <head> (הנתיב לפי מיקום העמוד):
    <script src="../assets/a11y.js"></script>
  העמוד עצמו צריך <main>, ואלמנט עם id="content" במקום שבו מתחיל התוכן (אליו מדלג הקישור "דילוג לתוכן").
  הבחירות נשמרות רק בדפדפן של הגולשת. שום מידע לא נשלח.
*/
(function () {
  const KEY = 'lior-a11y';
  const STATEMENT = new URL('../accessibility/', document.currentScript.src).href;
  const root = document.documentElement;
  const osStill = matchMedia('(prefers-reduced-motion: reduce)');
  const STEPS = [1, 1.15, 1.3, 1.5, 1.75, 2];
  const TOGGLES = [
    ['contrast', 'ניגודיות גבוהה'],
    ['still', 'עצירת אנימציות'],
    ['links', 'הדגשת קישורים'],
    ['read', 'גופן וריווח נוחים לקריאה'],
  ];

  let state = {};
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  if (!STEPS[state.size]) state.size = 0;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
  const isOn = k => !!state[k] || (k === 'still' && osStill.matches);

  const css = document.createElement('style');
  css.textContent = `
:focus-visible{outline:3px solid #141413 !important;outline-offset:2px !important;box-shadow:0 0 0 7px #FFFFFF !important}
#content:focus{outline:none !important;box-shadow:none !important}
.a11y-skip{position:fixed;top:10px;right:10px;z-index:1000;padding:12px 22px;border-radius:999px;background:#141413;color:#FAF9F5;font:700 17px "IBM Plex Sans Hebrew",system-ui,sans-serif;text-decoration:none}
.a11y-skip:not(:focus){clip-path:inset(50%);width:1px;height:1px;padding:0;overflow:hidden;white-space:nowrap}

html.a11y-still{scroll-behavior:auto !important}
html.a11y-still *,html.a11y-still *::before,html.a11y-still *::after{animation:none !important;transition:none !important}
html.a11y-still :is(.pop,.cml,.q,.reveal,.seq,.ln,.msg){opacity:1 !important;transform:none !important}
html.a11y-still .popc~.popc,html.a11y-still .caret{display:none !important}
html.a11y-still .draw{stroke-dashoffset:0 !important}

html.a11y-links a[href]{text-decoration:underline !important;text-decoration-thickness:2px !important;text-underline-offset:4px !important;outline:2px solid currentColor;outline-offset:3px}

html.a11y-read body *{font-family:Arial,"Noto Sans Hebrew",sans-serif !important;letter-spacing:.03em !important;word-spacing:.12em !important}
html.a11y-read body :is(p,li,summary,label,small,span,div){line-height:1.8 !important}

html.a11y-contrast body,html.a11y-contrast body *:not(svg,svg *,img){background-color:#FFFFFF !important;background-image:none !important;color:#000000 !important;-webkit-text-fill-color:currentColor !important;border-color:#000000 !important;box-shadow:none !important;text-shadow:none !important}
html.a11y-contrast :is(.blob,.dots-bg,.rays){display:none !important}
html.a11y-contrast body :is(a,a *){color:#00008B !important}
html.a11y-contrast body :is(button,.cta,.cta-t,.btn,.a11y-skip,.tag),html.a11y-contrast body :is(button,.cta,.cta-t,.btn) *:not(svg,svg *){background-color:#000000 !important;color:#FFFFFF !important}
html.a11y-contrast body :is(.card,.win,.chat,.app,.stage,.after,.su-done,details,input,select){border:2px solid #000000 !important}
html.a11y-contrast body button:is([aria-selected=false],[aria-pressed=false]):not(svg,svg *),html.a11y-contrast body button:is([aria-selected=false],[aria-pressed=false]) *:not(svg,svg *){background-color:#FFFFFF !important;color:#000000 !important}
html.a11y-contrast body :is([aria-selected],[aria-pressed]){border:2px solid #000000 !important}
html.a11y-contrast body :is(.bar,.chart div){border:1px solid #000000 !important}
html.a11y-contrast body :is(.bar i,.chart div.now,.prog){background-color:#000000 !important}
html.a11y-contrast body .chart div:not(.now){background-color:#BDBDBD !important}
html.a11y-contrast body svg [stroke="#FFFFFF"]{stroke:#000000}
html.a11y-contrast body .btn svg,html.a11y-contrast body button svg{color:#FFFFFF}
html.a11y-contrast body button:disabled{opacity:.6 !important}
html.a11y-contrast body :is(.cta,.cta-t,.btn)::after{display:none !important}
`;
  document.head.append(css);

  /* הגדלת טקסט: לכל אלמנט עם טקסט נשמר הגודל המקורי, והכלל ב-CSS מכפיל אותו. */
  const sizes = document.createElement('style');
  document.head.append(sizes);
  const measured = new Set();
  const hasText = el => el.matches('input,select,textarea') || [...el.childNodes].some(n => n.nodeType === 3 && n.data.trim());
  function measure(scope) {
    const els = [scope, ...scope.querySelectorAll('*')].filter(el => !el.closest('svg,script,style,#a11y') && hasText(el));
    if (!els.length) return;
    sizes.disabled = true;
    const px = els.map(el => { const s = getComputedStyle(el); return [parseFloat(s.fontSize), parseFloat(s.lineHeight)]; });
    sizes.disabled = false;
    els.forEach((el, i) => {
      const id = Math.round(px[i][0] * 10) + '-' + (px[i][1] ? Math.round(px[i][1] / px[i][0] * 100) : 0);
      el.dataset.fs = id; measured.add(id);
    });
    sizes.textContent = [...measured].map(id => {
      const [f, l] = id.split('-');
      return `html.a11y-size [data-fs="${id}"]{font-size:calc(${f / 10}px*var(${f > 280 ? '--a11y-kh' : '--a11y-k'})) !important${+l ? `;line-height:${l / 100}` : ''}}`;
    }).join('\n') + `
html.a11y-size body *{white-space:normal !important;overflow-wrap:break-word}
html.a11y-size body .num{white-space:nowrap !important}
html.a11y-size body .kpis{grid-template-columns:1fr}
html.a11y-size body .tabs{flex-wrap:wrap}
html.a11y-size body .steps{grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr))}
html.a11y-size body .row{grid-template-columns:1fr auto}
html.a11y-size body .row .bar{grid-column:1/-1;grid-row:2}
html.a11y-size body :is(.ticker,.ticker *,.m){white-space:revert !important}
html.a11y-size body .ticker *{white-space:nowrap !important}
html.a11y-size body .m{white-space:pre-line !important}
html.a11y-size body .pic{aspect-ratio:auto !important}`;
  }
  let watcher, resizeTimer;
  function applySize() {
    const k = STEPS[state.size], big = k > 1;
    root.style.setProperty('--a11y-k', k);
    root.style.setProperty('--a11y-kh', Math.min(k, 1.25)); /* כותרות כבר גדולות, גדלות פחות כדי שמילים לא יישברו */
    if (big && document.body && !watcher) {
      measure(document.body);
      watcher = new MutationObserver(ms => {
        const added = new Set();
        ms.forEach(m => m.addedNodes.forEach(n => { const el = n.nodeType === 1 ? n : m.target; if (el.isConnected && !el.dataset?.fs) added.add(el); }));
        added.forEach(measure);
      });
      watcher.observe(document.body, { childList: true, subtree: true });
    }
    root.classList.toggle('a11y-size', big);
  }
  addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { if (watcher && state.size) measure(document.body); }, 250); });

  function apply() {
    TOGGLES.forEach(([k]) => root.classList.toggle('a11y-' + k, isOn(k)));
    applySize();
  }
  apply();

  function build() {
    const skip = document.createElement('a');
    skip.className = 'a11y-skip'; skip.href = '#content'; skip.textContent = 'דילוג לתוכן';
    skip.addEventListener('click', e => {
      const c = document.getElementById('content'); if (!c) return;
      e.preventDefault(); c.tabIndex = -1; c.focus();
    });
    document.body.prepend(skip);

    const host = document.createElement('div');
    host.id = 'a11y'; host.setAttribute('role', 'region'); host.setAttribute('aria-label', 'נגישות');
    /* מחוץ ל-body, כדי שהכללים שמשנים את העמוד לא ישנו את התפריט */
    root.append(host);
    const sh = host.attachShadow({ mode: 'open' });
    sh.innerHTML = `<style>
*{box-sizing:border-box}
:host{all:initial;position:fixed;left:16px;bottom:16px;z-index:999;direction:rtl;font-family:"IBM Plex Sans Hebrew",system-ui,sans-serif;color:#141413}
button{font:inherit;color:inherit;cursor:pointer}
:focus-visible{outline:3px solid #141413;outline-offset:2px;box-shadow:0 0 0 7px #FFFFFF}
.open{width:54px;height:54px;border-radius:50%;border:2px solid #FAF9F5;background:#141413;color:#FAF9F5;display:grid;place-items:center;box-shadow:0 10px 26px rgba(20,20,19,.35);padding:0}
.open svg{width:32px;height:32px}
.panel{position:absolute;left:0;bottom:66px;width:min(320px,calc(100vw - 32px));max-height:calc(100vh - 100px);overflow:auto;background:#FAF9F5;border:2px solid #141413;border-radius:24px;padding:18px;box-shadow:0 30px 70px rgba(20,20,19,.35);font-size:17px;line-height:1.4}
.panel[hidden]{display:none}
.head{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
h2{margin:0;font-size:21px}
.x{width:44px;height:44px;border:0;border-radius:50%;background:#E8E6DC;font-size:20px;line-height:1}
.size{display:flex;align-items:center;gap:8px;background:#FFFFFF;border:1.5px solid #76746C;border-radius:16px;padding:8px 14px 8px 8px;margin-bottom:8px}
.size span{flex:1;font-weight:700}
.size button{width:46px;height:44px;border:0;border-radius:12px;background:#F3D3C2;font-weight:700;font-size:20px}
.size button[aria-disabled=true]{background:#E8E6DC;color:#5E5D59;cursor:default}
.size output{min-width:3.2em;text-align:center;direction:ltr}
.t{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:50px;padding:8px 14px;margin-bottom:8px;border:1.5px solid #76746C;border-radius:16px;background:#FFFFFF;font-weight:700;text-align:right}
.t small{display:block;font-weight:400;font-size:14px;color:#4A4945}
.t small[hidden]{display:none}
.t i{flex:none;width:28px;height:28px;border-radius:50%;border:2px solid #76746C;display:grid;place-items:center;font-style:normal;font-size:16px}
.t[aria-pressed=true]{background:#F3D3C2;border-color:#141413}
.t[aria-pressed=true] i{background:#141413;border-color:#141413;color:#FFFFFF}
.t[aria-pressed=true] i::before{content:"✓"}
.t[aria-disabled=true]{cursor:default}
.foot{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:4px}
.foot button{min-height:44px;padding:0 16px;border-radius:999px;border:1.5px solid #141413;background:none;font-weight:700}
.foot a{color:#141413;font-weight:700;padding:10px 0}
</style>
<button type="button" class="open" aria-expanded="false" aria-controls="p" aria-label="תפריט נגישות"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="4.2" r="1.7" fill="currentColor" stroke="none"/><path d="M4.5 8.2l5 1.3v4.2L7.5 21M19.5 8.2l-5 1.3v4.2l2 7.3M9.5 9.5h5M9.5 13.7h5"/></svg></button>
<div class="panel" id="p" role="dialog" aria-labelledby="h" hidden>
<div class="head"><h2 id="h">נגישות</h2><button type="button" class="x" aria-label="סגירת התפריט">✕</button></div>
<div class="size" role="group" aria-label="גודל הטקסט"><span>גודל הטקסט</span><button type="button" data-d="-1" aria-label="הקטנת הטקסט">−</button><output aria-live="polite"></output><button type="button" data-d="1" aria-label="הגדלת הטקסט">+</button></div>
${TOGGLES.map(([k, t]) => `<button type="button" class="t" data-k="${k}"><span>${t}${k === 'still' ? '<small hidden>פעיל לפי הגדרות המכשיר שלך</small>' : ''}</span><i aria-hidden="true"></i></button>`).join('')}
<div class="foot"><button type="button" class="reset">איפוס</button><a href="${STATEMENT}">הצהרת נגישות</a></div>
</div>`;
    const $ = s => sh.querySelector(s), open = $('.open'), panel = $('.panel');
    const draw = () => {
      $('output').textContent = Math.round(STEPS[state.size] * 100) + '%';
      $('[data-d="-1"]').setAttribute('aria-disabled', state.size === 0);
      $('[data-d="1"]').setAttribute('aria-disabled', state.size === STEPS.length - 1);
      sh.querySelectorAll('.t').forEach(b => b.setAttribute('aria-pressed', isOn(b.dataset.k)));
      $('[data-k=still]').setAttribute('aria-disabled', osStill.matches);
      $('small').hidden = !osStill.matches;
    };
    const toggle = (show, back) => {
      panel.hidden = !show; open.setAttribute('aria-expanded', show);
      if (show) $('.x').focus(); else if (back) open.focus();
    };
    open.addEventListener('click', () => toggle(panel.hidden, true));
    $('.x').addEventListener('click', () => toggle(false, true));
    sh.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) toggle(false, true); });
    document.addEventListener('pointerdown', e => { if (!panel.hidden && !e.composedPath().includes(host)) toggle(false); });
    panel.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.d) state.size = Math.max(0, Math.min(STEPS.length - 1, state.size + +b.dataset.d));
      else if (b.dataset.k) { if (b.dataset.k === 'still' && osStill.matches) return; state[b.dataset.k] = !state[b.dataset.k]; }
      else if (b.classList.contains('reset')) state = { size: 0 };
      else return;
      save(); apply(); draw();
    });
    osStill.addEventListener('change', () => { apply(); draw(); });
    draw(); apply();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
