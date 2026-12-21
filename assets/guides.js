/*
  רשימת המדריכים שמופיעים בעמוד הבית.
  כדי להוסיף מדריך חדש: מעתיקים בלוק אחד { ... } בתוך GUIDES, משנים את הטקסטים, ושומרים.

  level   באיזה שלב בדרך המדריך מופיע: 1, 2 או 3 (השלבים מוגדרים ב-LEVELS למטה)
  status  "free" = חינם, "soon" = בקרוב (בלי קישור ובלי מחיר), "paid" = בתשלום (לעתיד)
  signup  לכרטיס "בקרוב": כתובת טופס Brevo, מציג הרשמה לרגע שזה נפתח
  link    התיקייה של העמוד באתר, למשל "budget/". ריק = עוד אין עמוד.
  preview איך נראה המדריך בכרטיס: doc, phone, app, files, auto (מוגדרים ב-PREVIEWS למטה)
  meta    שורה קטנה מתחת לכותרת, למשל "10 דקות קריאה"
*/
const LEVELS = [
  { n: 1, title: 'מתחילות מכאן', who: 'אף פעם לא נגעת ב־Claude, או שפתחת פעם־פעמיים ולא הבנת על מה כולם מדברים.' },
  { n: 2, title: 'עוזר שמכיר אותך', who: 'כבר עובדת עם AI, ורוצה שיכתוב, יתכנן ויעבוד כמוך ולא כמו כולם.' },
  { n: 3, title: 'בונות כלים משלך', who: 'למי שכבר עבדה עם Claude Code ומכירה אותו, ורוצה אפליקציה או אוטומציה שעובדת בשבילה.' },
];

const GUIDES = [
  {
    level: 1, status: 'free', link: 'free/#claude', preview: 'doc',
    title: 'מה זה בכלל Claude?',
    meta: 'מדריך קריאה · 10 דקות',
    text: 'איך פותחים חשבון, חינם או בתשלום, חמישה מושגים שחשוב להכיר, ושלוש בקשות לנסות כבר היום.',
  },
  {
    level: 1, status: 'free', link: 'free/#muse', preview: 'phone',
    title: 'מיוז של מטא: איך מתחילים',
    meta: 'מדריך קריאה · עם 10 פרומפטים מוכנים',
    text: 'מה הסוכן החדש של מטא יודע לעשות לעסק, מה לא לתת לו לעשות לבד, והיום הראשון צעד אחרי צעד.',
  },
  {
    level: 2, status: 'soon', link: '', preview: 'files',
    signup: 'https://1e0ae76a.sibforms.com/serve/MUIFAKopt5a921piFk9ExyFyRnunCmRNQNYuLywtQJhO0-JpIwWMu5Y7i89i0t4KA_hpElu9vm3YeVfZgt_xJ6zYZVGtqCA5YeAkyw5Q_b9eMJjjZMed8h8h8lg_mhkIWCYoqEufRCq1IZuoo9njAK3gXNWXE7KboL7DQJZZOAfB6mT0ZL4TAo7gqzJ7TskLcssPker_tBxlChOyNw==',
    title: 'Claude שעובד בשביל העסק שלך',
    meta: 'מדריך מלא',
    text: 'מלמדות את Claude פעם אחת מי את, מי הקהל שלך ואיך את מדברת. ומאז כל פוסט יוצא כמוך.',
  },
  {
    level: 3, status: 'free', link: 'budget/', preview: 'app',
    title: 'התקציב של הבית',
    meta: 'ערכת התחלה · למי שכבר מכירה את Claude Code',
    text: 'אפליקציה בעברית שקוראת את הקבצים מהבנק ומהאשראי, ממיינת כל הוצאה ומראה כמה נשאר לחיסכון.',
  },
  {
    level: 3, status: 'soon', link: '', preview: 'auto',
    signup: 'https://1e0ae76a.sibforms.com/serve/MUIFANhBsd3t0hoPfkCM1MWYnayOjGM3JPrJkNM79SO62_3O1kUF-Izoc8lUYrpqMazO1JFLd-V55gFEe1D1bCeWW0CioFXLrXbO8ChR3x_SzJp8gVPZGxk60M1vEuB0diiLC6k1gg9ivsqDJAiWogN74mGcJFfC_hEHRiFqZMfqt3jpybGL-m9YFlAah57myYXrwAD-B0QR28vlKQ==',
    title: 'אוטומציות בלי Manychat',
    meta: 'מדריך מלא · למי שכבר מכירה את Claude Code',
    text: 'בונות עם Claude מערכת משלך שעונה לתגובות ולהודעות באינסטגרם, בלי מנוי חודשי ל־Manychat.',
  },
];

/* הציורים הקטנים שמראים איך כל מדריך נראה */
const PREVIEWS = {
  doc: `<div class="pv-doc"><b>מה זה בכלל Claude?</b><i></i><i class="s"></i><div class="box"><span>4 דברים שכדאי שיהיו בכל בקשה</span><ol><li>מי את</li><li>מה את צריכה</li><li>למה</li><li>איך זה צריך להיראות</li></ol></div><i></i><i class="s"></i></div>`,
  phone: `<div class="pv-phone"><div class="scr"><span class="who">שוקו · מיוז</span><p class="u">תזכיר לי ב־19:00 להעלות את הקרוסלה</p><p class="c">✓ קבעתי. אם לא תעני עד 21:00, אזכיר שוב.</p></div></div>`,
  app: `<div class="pv-app"><div class="k"><span><small>נשאר לחיסכון</small>4,368 ₪</span><span><small>נכנס</small>31,120 ₪</span></div><div class="r"><em>סופר</em><b style="--w:82%"></b></div><div class="r"><em>רכב</em><b style="--w:64%"></b></div><div class="r"><em>מסעדות</em><b class="over" style="--w:100%"></b></div></div>`,
  files: `<div class="pv-files"><div class="chips"><span>הקול שלי</span><span>הקהל שלי</span><span>המחירון</span></div><p class="u">תכין לי קרוסלה על השירות החדש</p><p class="c">✓ כתבתי בקול שלך, לקהל שלך</p></div>`,
  auto: `<div class="pv-auto"><p class="cm"><b>@noa</b> כמה זה עולה?</p><span class="arrow">↓ תוך שנייה</span><p class="dm">היי נועה! שלחתי לך את כל הפרטים בהודעה</p></div>`,
};

const TAG = { free: 'חינם', soon: 'בקרוב', paid: '' };

function guideCard(g) {
  const open = g.status !== 'soon' && g.link;
  const tag = TAG[g.status] ? `<span class="tag ${g.status}">${TAG[g.status]}</span>` : '';
  const go = open ? (g.link.startsWith('free/') ? 'לקריאה בחינם' : 'לדף המדריך') : g.status === 'soon' ? 'בקרוב באתר' : 'הדף עולה בקרוב';
  const inner = `<div class="pic">${PREVIEWS[g.preview] || ''}${tag}</div>
    <div class="body"><h3>${g.title}</h3><p class="meta">${g.meta || ''}</p><p>${g.text}</p>
    ${g.status === 'soon' && g.signup
      ? `<div class="card-su"><b>רוצה לדעת ברגע שזה נפתח?</b><div data-signup data-action="${g.signup}" data-button="עדכנו אותי" data-done="נרשמת! אשלח לך מייל ברגע שזה נפתח."></div></div>`
      : `<span class="go">${go}</span>`}</div>`;
  return open
    ? `<a class="card reveal" href="${g.link}">${inner}</a>`
    : `<div class="card ${g.status === 'soon' ? 'soon' : 'wait'} reveal">${inner}</div>`;
}

function renderGuides(el) {
  el.innerHTML = LEVELS.map(l => `
    <div class="level" id="level-${l.n}">
      <div class="lv-head"><span class="lv-n">${l.n}</span><div><h3>${l.title}</h3><p>${l.who}</p></div></div>
      <div class="grid">${GUIDES.filter(g => g.level === l.n).map(guideCard).join('')}</div>
    </div>`).join('');
}
