/* המלצות: צילומי מסך אמיתיים של הודעות (וואטסאפ ואינסטגרם).
   כדי להוסיף המלצה: לשים את התמונה ב־assets/img/proof/ ולהוסיף שורה ל־PROOF. */
const PROOF = [
  { src: 'proof-1.jpg', alt: 'הודעה בוואטסאפ: את הכי סבלנית ומסבירה טוב, ובזכותך גיליתי את קלוד לעסק שלי' },
  { src: 'proof-2.jpg', alt: 'הודעה בוואטסאפ: ברגע שסיימתי להגדיר את מערכת העיצוב, כל פוסט וריל הפכו לקלילים ומהירים' },
  { src: 'proof-3.jpg', alt: 'הודעה באינסטגרם: רק בזכותך אני מתעסקת עם קלוד, הפכת לי את זה לפשוט' },
  { src: 'proof-4.jpg', alt: 'הודעה בוואטסאפ: את חייבת לפרסם את הקורס שלך, בחיים לא ערכתי סרטון בכל כך קצת זמן' },
  { src: 'proof-5.jpg', alt: 'הודעה בוואטסאפ: דייקתי היום את קלוד עם השיטה שלך ויצא לי תוכן ממש טוב' },
];

(function () {
  const base = new URL('img/proof/', document.currentScript.src);
  const css = `
.pf{position:relative;margin-top:26px}
.pf-row{display:flex;gap:18px;align-items:flex-start;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 4px 20px;scrollbar-width:thin;-webkit-overflow-scrolling:touch}
.pf-shot{flex:0 0 min(380px,84%);scroll-snap-align:start;margin:0;border-radius:22px;overflow:hidden;box-shadow:0 24px 50px rgba(80,25,10,.16);background:#fff}
.pf-shot img{display:block;width:100%;height:auto}
.pf-nav{display:flex;gap:8px;justify-content:center;margin-top:6px}
.pf-nav button{width:50px;height:50px;border:0;border-radius:999px;background:#F3D3C2;box-shadow:0 10px 24px rgba(181,83,58,.2);font:700 20px/1 "IBM Plex Sans Hebrew",sans-serif;cursor:pointer;color:#141413}
.pf-nav button:hover{background:#D97757}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  document.querySelectorAll('[data-proof]').forEach(el => {
    const row = document.createElement('div'); row.className = 'pf-row'; row.tabIndex = 0; row.setAttribute('role', 'region');
    row.setAttribute('aria-label', 'הודעות מלקוחות, אפשר להחליק');
    PROOF.forEach(p => {
      const f = document.createElement('figure'); f.className = 'pf-shot';
      const img = document.createElement('img');
      img.src = new URL(p.src, base).href; img.alt = p.alt; img.loading = 'lazy';
      f.appendChild(img); row.appendChild(f);
    });
    const nav = document.createElement('div'); nav.className = 'pf-nav';
    const step = d => row.scrollBy({ left: d * (row.firstElementChild.offsetWidth + 18), behavior: document.documentElement.classList.contains('a11y-still') ? 'auto' : 'smooth' });
    // בדף מימין לשמאל, "הבאה" זזה שמאלה
    [['→', 'הקודמת', 1], ['←', 'הבאה', -1]].forEach(([s, l, d]) => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = s; b.setAttribute('aria-label', 'להודעה ' + l);
      b.addEventListener('click', () => step(d)); nav.appendChild(b);
    });
    const wrap = document.createElement('div'); wrap.className = 'pf';
    wrap.append(row, nav);
    el.appendChild(wrap);
  });
})();
