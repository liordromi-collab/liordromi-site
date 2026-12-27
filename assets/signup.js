/* טופס הרשמה לעדכונים (Brevo, הרשימה "Your first list").
   כל מקום בעמוד עם data-signup הופך לטופס. data-signup="dark" לרקע כתום.
   data-action="..." שולח לטופס Brevo אחר (רשימה נפרדת לכל עמוד). */
(function () {
  const ACTION = 'https://1e0ae76a.sibforms.com/serve/MUIFALeSWKMNwMl_ZfY-BOv-A1rawi0T0eZsXbnUcbpdMrF9HC6ajZ4sGNsxubXnXLRtO9JsDK1k9hVhoXSkPscUXaQFjxnu4axn2I_eJ2W29DErjGTSWhlzQU7hO9l5rwg62S4896yvv_Dewf4GN851AxMT1AZGpveAjYZkKL7HxuzuLOR0pZe_wfCoDNW3CuZoJWYxflDQXHoqqg==';
  const css = `
.su{display:flex;flex-direction:column;gap:10px;width:100%;max-width:520px;margin:0 auto}
.su-row{display:flex;gap:10px;flex-wrap:wrap}
.su input[type=email]{flex:1 1 240px;min-height:56px;border-radius:999px;border:2px solid rgba(20,20,19,.18);background:#FFFFFF;padding:0 22px;font:500 17px "IBM Plex Sans Hebrew",sans-serif;color:#141413;direction:ltr;text-align:right}
.su input[type=email]:focus{outline:none;border-color:#141413}
.su button{flex:0 0 auto;min-height:56px;padding:0 28px;border:0;border-radius:999px;background:#141413;color:#FAF9F5;font:700 17px "IBM Plex Sans Hebrew",sans-serif;cursor:pointer;transition:transform .2s}
.su button:hover{transform:translateY(-2px)}
.su button[disabled]{opacity:.6;cursor:default;transform:none}
.su-hp{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);opacity:0;white-space:nowrap}
.su-msg{min-height:24px;margin:0;font-size:16px;font-weight:700}
.su-msg.ok{color:#1B5E3A}.su-msg.err{color:#7A1E16}
.su-note{margin:0;font-size:14px;color:rgba(20,20,19,.7)}
.su-done{display:flex;align-items:center;justify-content:center;gap:12px;background:#EEF7F1;color:#1B5E3A;border-radius:20px;padding:18px 22px;font-size:18px;font-weight:700}
.su-done i{width:34px;height:34px;border-radius:99px;background:#24804E;color:#FFF;display:grid;place-items:center;font-style:normal;flex:none}`;
  const st = document.createElement('style'); st.textContent = css; document.head.append(st);
  document.querySelectorAll('[data-signup]').forEach((box, n) => {
    const id = 'su-email-' + n;
    box.innerHTML = `<form class="su" novalidate>
      <div class="su-row">
        <label for="${id}" class="su-hp">כתובת המייל שלך</label>
        <input type="email" id="${id}" name="EMAIL" autocomplete="email" placeholder="המייל שלך" aria-describedby="${id}-msg" required>
        <input type="text" name="email_address_check" value="" class="su-hp" tabindex="-1" aria-hidden="true">
        <button type="submit">${box.dataset.button || 'עדכנו אותי'}</button>
      </div>
      <p class="su-msg" id="${id}-msg" role="status" aria-live="polite"></p>
      <p class="su-note">רק מייל כשיש משהו חדש. אפשר להסיר את עצמך בכל רגע.</p>
    </form>`;
    const f = box.querySelector('form'), msg = f.querySelector('.su-msg'), btn = f.querySelector('button'), em = f.querySelector('input[type=email]');
    f.addEventListener('submit', async e => {
      e.preventDefault();
      msg.className = 'su-msg'; msg.textContent = '';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.value.trim())) { msg.className = 'su-msg err'; msg.textContent = 'נראה שחסר משהו בכתובת המייל. אפשר לבדוק שוב?'; em.focus(); return; }
      btn.disabled = true; btn.textContent = 'שולחת…';
      const action = box.dataset.action || ACTION;
      const data = new FormData(f); data.set('EMAIL', em.value.trim()); data.append('locale', 'he'); data.append('html_type', 'simple');
      const done = () => { box.innerHTML = `<div class="su-done" role="status"><i>✓</i>${box.dataset.done || 'נרשמת! אשלח לך מייל כשיש משהו חדש.'}</div>`; };
      const fail = () => {
        btn.disabled = false; btn.textContent = box.dataset.button || 'עדכנו אותי';
        msg.className = 'su-msg err'; msg.textContent = 'משהו לא עבד בשליחה. אפשר לנסות שוב בעוד רגע.';
      };
      try {
        const r = await fetch(action + '?isAjax=1', { method: 'POST', body: data });
        let j = {}; try { j = await r.json(); } catch (e) {}
        if (r.ok && j.success !== false) done();
        else if (j.errors && j.errors.EMAIL) { btn.disabled = false; btn.textContent = box.dataset.button || 'עדכנו אותי'; msg.className = 'su-msg err'; msg.textContent = 'נראה שחסר משהו בכתובת המייל. אפשר לבדוק שוב?'; }
        else fail();
      } catch (err) {
        /* דרך שנייה: שליחה רגילה של טופס לתוך מסגרת נסתרת */
        try {
          const name = 'su-frame-' + n + '-' + Date.now();
          const fr = document.createElement('iframe'); fr.name = name; fr.hidden = true; fr.setAttribute('aria-hidden', 'true');
          const pf = document.createElement('form'); pf.method = 'POST'; pf.action = action; pf.target = name; pf.hidden = true;
          for (const [k, v] of data.entries()) { const i = document.createElement('input'); i.type = 'hidden'; i.name = k; i.value = v; pf.append(i); }
          let settled = false;
          const t = setTimeout(() => { if (!settled) { settled = true; fail(); } }, 8000);
          fr.addEventListener('load', () => { if (!settled) { settled = true; clearTimeout(t); done(); } });
          document.body.append(fr, pf);
          pf.submit();
        } catch (e2) { fail(); }
      }
    });
  });
})();
