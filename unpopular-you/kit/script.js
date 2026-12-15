(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // reveal on scroll
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" }) : null;
  $$("[data-r]").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));

  // before / after slider
  $$(".ba").forEach((ba) => {
    const r = $("input", ba);
    const set = () => ba.style.setProperty("--x", r.value + "%");
    r.addEventListener("input", set); set();
  });

  // product picker for photo preview
  const pick = $("#pick");
  if (pick) {
    const D = {
      serum: { raw: "../images/serum-1.jpg", name: "Rooted Radiance Brightening Serum", pr: "$42", sub: "Targets the look of dark spots while it hydrates." },
      toner: { raw: "../images/toner-1.jpg", name: "Glow Ritual Rice Essence Toner", pr: "$32", sub: "Preps and hydrates for a natural glow.", tag: "As seen in Blissim" },
      cleanser: { raw: "../images/cleanser-1.jpg", name: "Maroon Silk Cleanser", pr: "$30", sub: "Removes the day without disrupting your barrier." },
      moisturizer: { raw: "../images/moisturizer-1.jpg", name: "Soothing Barrier Moisturizer", pr: "$40", sub: "Calms, hydrates and seals in your barrier." },
    };
    let cur = "serum", mode = "styled";
    const render = () => {
      const d = D[cur], styled = `img/${cur}-styled.jpg`, img = mode === "styled" ? styled : d.raw;
      $("#baRaw").src = d.raw; $("#baStyled").src = styled;
      $$("[data-swap]").forEach((i) => (i.src = img));
      $$("[data-name]").forEach((e) => (e.textContent = d.name));
      $$("[data-pr]").forEach((e) => (e.textContent = d.pr));
      $$("[data-sub]").forEach((e) => (e.textContent = d.sub));
      const t = $("#mTag"); t.textContent = d.tag || "Step " + ({ cleanser: "01", toner: "02", serum: "03", moisturizer: "04" })[cur];
    };
    $$("button", pick).forEach((b) => b.addEventListener("click", () => { cur = b.dataset.p; $$("button", pick).forEach((x) => x.setAttribute("aria-pressed", x === b)); render(); }));
    $$("#mode button").forEach((b) => b.addEventListener("click", () => { mode = b.dataset.m; $$("#mode button").forEach((x) => x.setAttribute("aria-pressed", x === b)); render(); }));
    render();
  }

  // launch plan: to-do ticks (saved on this device) + progress ring + bundle choice
  const ring = $("#ring");
  if (ring) {
    const KEY = "uy_launch_todo";
    let saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) {}
    const todos = $$(".todo li");
    const doneFixed = $$(".list:not(.todo) li").length;
    const upd = () => {
      const done = doneFixed + todos.filter((l) => l.classList.contains("done")).length;
      const pct = Math.round(70 + 30 * (done - doneFixed) / todos.length);
      const c = $(".fg", ring), len = 2 * Math.PI * 70;
      c.style.strokeDasharray = len; c.style.strokeDashoffset = len * (1 - pct / 100);
      $("#pct").textContent = pct + "%";
      $("#left").textContent = todos.length - todos.filter((l) => l.classList.contains("done")).length;
    };
    todos.forEach((li) => {
      const k = li.dataset.k; if (saved[k]) li.classList.add("done");
      li.setAttribute("role", "checkbox"); li.tabIndex = 0;
      const tog = () => { li.classList.toggle("done"); saved[k] = li.classList.contains("done"); li.setAttribute("aria-checked", saved[k]); $(".ic", li).textContent = saved[k] ? "✓" : ""; try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {} upd(); };
      li.setAttribute("aria-checked", !!saved[k]); $(".ic", li).textContent = saved[k] ? "✓" : "";
      li.addEventListener("click", tog);
      li.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); tog(); } });
    });
    setTimeout(upd, 300);

    const out = $("#choiceOut");
    $$(".opt").forEach((o) => o.addEventListener("click", () => {
      $$(".opt").forEach((x) => x.setAttribute("aria-pressed", x === o));
      out.innerHTML = `Good choice. Just reply <b>"${o.dataset.v}"</b> on Upwork and I'll update it across the site.`;
    }));
  }
})();
