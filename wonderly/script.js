/* Paste the Loom share link here once it's recorded, e.g.
   https://www.loom.com/share/abc123  — the page embeds it and the chapters jump to timestamps. */
const LOOM_URL = "";

(function () {
  // ---------- Loom player + chapters ----------
  const player = document.getElementById("player");
  const chapters = [...document.querySelectorAll("#chapters li")];
  const loomId = (LOOM_URL.match(/loom\.com\/(?:share|embed)\/([a-z0-9]+)/i) || [])[1];

  function loadLoom(t) {
    if (!loomId) return false;
    const src = "https://www.loom.com/embed/" + loomId + "?hide_owner=true&hide_share=true&hide_title=true" + (t ? "&t=" + t : "") + (t !== undefined ? "&autoplay=1" : "");
    player.innerHTML = '<iframe src="' + src + '" title="Liza async interview for Wonderly" allow="autoplay; fullscreen" allowfullscreen></iframe>';
    return true;
  }
  if (loomId) loadLoom();

  chapters.forEach((li) => {
    li.tabIndex = 0;
    li.setAttribute("role", "button");
    const go = () => {
      chapters.forEach((c) => c.classList.remove("is-on"));
      li.classList.add("is-on");
      if (!loadLoom(+li.dataset.t)) {
        const ph = document.getElementById("playerPlaceholder");
        if (ph) ph.querySelector(".iv__ph-s").textContent = "Chapter " + li.querySelector(".t").textContent + ": " + li.querySelector("strong").textContent;
      }
    };
    li.addEventListener("click", go);
    li.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
  });

  // ---------- generic tabs ----------
  function tabs(btnSel, panelSel, onChange) {
    const btns = [...document.querySelectorAll(btnSel)];
    const panels = [...document.querySelectorAll(panelSel)];
    btns.forEach((b, i) => {
      b.addEventListener("click", () => {
        btns.forEach((x) => x.setAttribute("aria-selected", "false"));
        panels.forEach((p) => p.classList.remove("is-on"));
        b.setAttribute("aria-selected", "true");
        panels[i].classList.add("is-on");
        onChange && onChange(i, btns.length);
      });
      b.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        const n = btns[(i + (e.key === "ArrowRight" ? 1 : btns.length - 1)) % btns.length];
        n.focus(); n.click();
      });
    });
  }
  const bar = document.getElementById("flowBar");
  tabs(".flow__steps button", ".flow__panel", (i, n) => { bar.style.width = ((i + 1) / n) * 100 + "%"; });
  tabs(".tk__tabs button", ".tk__pane");
  tabs(".au__tabs button", ".au__panel");

  // auto-advance the process steps until someone interacts
  let auto = setInterval(() => {
    const btns = [...document.querySelectorAll(".flow__steps button")];
    const cur = btns.findIndex((b) => b.getAttribute("aria-selected") === "true");
    btns[(cur + 1) % btns.length].click();
  }, 5200);
  document.querySelector(".flow").addEventListener("pointerdown", () => clearInterval(auto), { once: true });
  document.querySelector(".flow").addEventListener("focusin", () => clearInterval(auto), { once: true });

  // ---------- reveal on scroll ----------
  const els = document.querySelectorAll(".sec__head, .iv, .flow, .sla, .tk__body, .au, .hrs, .tkf, .terms, .sign");
  els.forEach((e) => e.classList.add("rv"));
  const io = new IntersectionObserver((ents) => {
    ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  els.forEach((e) => io.observe(e));
  const tk = document.querySelector(".tk");
  new IntersectionObserver((ents, o) => { if (ents[0].isIntersecting) { tk.classList.add("in"); o.disconnect(); } }, { threshold: 0.3 }).observe(tk);

  // ---------- active nav link ----------
  const links = [...document.querySelectorAll(".nav__links a")];
  const secs = links.map((a) => document.querySelector(a.getAttribute("href")));
  addEventListener("scroll", () => {
    const y = scrollY + 140;
    let idx = -1;
    secs.forEach((s, i) => { if (s && s.offsetTop <= y) idx = i; });
    links.forEach((a, i) => a.classList.toggle("is-active", i === idx));
  }, { passive: true });

  // ---------- Eastern Time "now" marker ----------
  function etNow() {
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "2-digit", hour12: false }).formatToParts(new Date());
    const h = +parts.find((p) => p.type === "hour").value % 24;
    const m = +parts.find((p) => p.type === "minute").value;
    const pct = ((h + m / 60) / 24) * 100;
    document.querySelectorAll(".hrs__track").forEach((t) => {
      let l = t.querySelector(".hrs__now-line");
      if (!l) { l = document.createElement("span"); l.className = "hrs__now-line"; t.appendChild(l); }
      l.style.left = pct + "%";
    });
    const label = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "2-digit" }).format(new Date());
    const on = h >= 6 && h < 21;
    document.getElementById("etNow").innerHTML = "It's <b>" + label + " ET</b> right now: " + (on ? "I'm on call." : "outside my core hours, but urgent tickets still get picked up.");
  }
  etNow();
  setInterval(etNow, 60000);

  // ---------- ticket text builder ----------
  const form = document.getElementById("ticketForm");
  const out = document.getElementById("ticketOut");
  const txt = document.getElementById("ticketText");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    ["store", "task"].forEach((n) => {
      const f = form.elements[n];
      const bad = !f.value.trim();
      f.classList.toggle("is-err", bad);
      if (bad) ok = false;
    });
    if (!ok) return;
    const d = Object.fromEntries(new FormData(form));
    txt.textContent =
      "Hi Liza, here's a trial ticket:\n\n" +
      "Store: " + d.store.trim() + "\n" +
      "Type: " + d.type + "\n" +
      "Task: " + d.task.trim() + "\n" +
      "Access: " + d.access + "\n\n" +
      "Please work on a preview theme, capped at 2 hours.";
    out.hidden = false;
  });
  document.getElementById("copyTicket").addEventListener("click", async (e) => {
    try { await navigator.clipboard.writeText(txt.textContent); e.target.textContent = "Copied ✓"; }
    catch (_) { e.target.textContent = "Select the text above to copy"; }
    setTimeout(() => (e.target.textContent = "Copy for Upwork"), 2200);
  });
})();
