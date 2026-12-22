(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const body = document.body, params = new URLSearchParams(location.search);
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const say = (t) => { $("#live").textContent = t; };

  /* ---------- services ---------- */
  const S = [
    ["brandme", "athlete", "Build your personal brand", "Your story, your photos and your social pages, so people know who you are off the field too.", "lift", ["sponsor", "content"]],
    ["sponsor", "athlete", "Land local sponsorships", "Introductions to West Michigan businesses that fit your values and your schedule.", "counter", ["brandme", "basics"]],
    ["camp", "athlete", "Run a camp and get paid", "Teach younger players what you know. We help you plan it and fill it.", "gym", ["content", "sponsor"]],
    ["content", "athlete", "Create content people like", "Simple video and photo ideas you can make between practice and class.", "football", ["brandme", "camp"]],
    ["basics", "athlete", "Learn the NIL basics", "The rules, the paperwork and the right questions, explained to you and your parents.", "table", ["brandme", "sponsor"]],
    ["partner", "brand", "Partner with a local athlete", "We match you with someone your customers will be happy to see.", "cafe", ["social", "visit"]],
    ["loyal", "brand", "Build community loyalty", "Back a hometown athlete and be the business people talk about for it.", "shop", ["campb", "visit"]],
    ["social", "brand", "Social posts and videos", "Real content from a real athlete, made for your pages and theirs.", "football", ["partner", "visit"]],
    ["visit", "brand", "Athlete visits and events", "An opening day, a meet and greet or a product launch with a face people know.", "counter", ["social", "campb"]],
    ["campb", "brand", "Sponsor a camp", "Put your name behind a youth skills camp led by a local athlete.", "gym", ["loyal", "social"]],
  ].map(([id, path, title, text, img, sug]) => ({ id, path, title, text, img, sug }));
  const by = Object.fromEntries(S.map((s) => [s.id, s]));
  const plan = new Set();
  const cardHtml = (s, i) => `<label class="card card--${i}">${i < 2 ? `<img src="../img/${s.img}.webp" alt="" loading="lazy" width="1200" height="800">` : ""}<input type="checkbox" data-id="${s.id}" aria-label="Add ${s.title} to my game plan"><span class="card__tick"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="plus" d="M12 5v14M5 12h14"/><path class="tick" d="M5 13l5 5L19 7"/></svg></span><span class="card__txt"><h3>${s.title}</h3><p>${s.text}</p><em>Add to game plan</em></span></label>`;
  $("#cardsA").innerHTML = S.filter((s) => s.path === "athlete").map(cardHtml).join("");
  $("#cardsB").innerHTML = S.filter((s) => s.path === "brand").map(cardHtml).join("");

  const current = () => [...plan].map((id) => by[id]).filter((s) => s.path === body.dataset.path);
  function drawPlan() {
    const mine = current(), path = body.dataset.path;
    $$("[data-count]").forEach((e) => (e.textContent = mine.length));
    $$("[data-id]").forEach((c) => { c.checked = plan.has(c.dataset.id); $("em", c.parentNode).textContent = c.checked ? "In your game plan" : "Add to game plan"; });
    $("#planList").innerHTML = mine.map((s) => `<li><img src="../img/${s.img}.webp" alt=""><div><strong>${s.title}</strong><small>${path === "brand" ? "For your brand" : "For the athlete"}</small></div><button type="button" data-drop="${s.id}" aria-label="Remove ${s.title}">&times;</button></li>`).join("");
    $("#planEmpty").hidden = mine.length > 0;
    let sug = [...new Set(mine.flatMap((s) => s.sug))].filter((id) => !plan.has(id));
    if (!mine.length) sug = path === "brand" ? ["partner", "social"] : ["brandme", "sponsor"];
    $("#planMore").hidden = !sug.length;
    $("#planMoreT").textContent = mine.length ? "Goes well with this" : "A good place to start";
    $("#planSug").innerHTML = sug.slice(0, 2).map((id) => `<div class="sug"><img src="../img/${by[id].img}.webp" alt=""><strong>${by[id].title}</strong><button type="button" data-add="${id}" aria-label="Add ${by[id].title}">Add</button></div>`).join("");
    const fp = $("#formPlan"); fp.hidden = !mine.length;
    fp.innerHTML = `<b>Your game plan goes with this message</b>${mine.map((s) => s.title).join(", ")}`;
  }
  function toggle(id, on) {
    on ? plan.add(id) : plan.delete(id); drawPlan();
    say(`${by[id].title} ${on ? "added to" : "removed from"} your game plan`);
    const b = $(".planbtn"); b.classList.remove("bump"); void b.offsetWidth; if (on) b.classList.add("bump");
  }
  document.addEventListener("change", (e) => { if (e.target.dataset.id) toggle(e.target.dataset.id, e.target.checked); });

  /* ---------- one switch for the whole page ---------- */
  function setPath(p) {
    const changed = body.dataset.path !== p;
    body.dataset.path = p;
    $$("button[data-set]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.set === p));
    drawPlan();
    if (changed && window.ScrollTrigger) ScrollTrigger.refresh();
  }

  /* ---------- drawer ---------- */
  const drawer = $("#plan"), veil = $("#veil"); let last;
  function openPlan(from) { last = from; drawer.inert = false; drawer.classList.add("on"); veil.hidden = false; body.style.overflow = "hidden"; $(".x", drawer).focus({ preventScroll: true }); }
  function closePlan(back = true) { if (!drawer.classList.contains("on")) return; drawer.classList.remove("on"); drawer.inert = true; veil.hidden = true; body.style.overflow = ""; if (back && last) last.focus({ preventScroll: true }); }
  veil.addEventListener("click", () => closePlan());
  drawer.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    const f = $$("button,a", drawer).filter((x) => x.offsetParent), a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  });
  const head = $("#head"), burger = $(".burger");
  const menu = (o) => { head.classList.toggle("open", o); burger.setAttribute("aria-expanded", o); };
  burger.addEventListener("click", () => menu(!head.classList.contains("open")));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closePlan(); menu(false); } });

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-set],[data-open-plan],[data-close-plan],[data-drop],[data-add],[data-prefill],.head__nav a"); if (!t) return;
    const d = t.dataset;
    if (d.set) setPath(d.set);
    if (d.prefill) $("[name=msg]").value = d.prefill;
    if ("openPlan" in d) openPlan(t);
    if ("closePlan" in d) closePlan(t.tagName !== "A");
    if (d.drop) { toggle(d.drop, false); $(".x", drawer).focus(); }
    if (d.add) { toggle(d.add, true); $(".x", drawer).focus(); }
    if (t.closest(".head__nav")) menu(false);
  });

  /* ---------- idea builder ---------- */
  const BIZ = [["cafe", "Coffee shop", "cafe"], ["shop", "Local store", "shop"], ["gym", "Gym or studio", "lift"], ["food", "Restaurant", "table"]];
  const SPORT = ["Softball", "Baseball", "Basketball", "Football", "Volleyball", "Soccer"];
  const GOAL = [["door", "More visits"], ["reach", "More followers"], ["town", "Help the community"]];
  const IDEA = {
    cafe: { door: ["The game day order", "Put the athlete's favorite drink on the menu for a month and have them serve the first ones on a Saturday morning."], reach: ["Coffee before practice", "Three short videos of a {s} player's morning, starting at your counter. Post them on both pages."], town: ["A cup for the kids", "For one week, part of each drink goes to youth {s} gear. The athlete helps spread the word."] },
    shop: { door: ["Picked by a player", "A shelf of the athlete's own favorites, with a meet and greet on the day it opens."], reach: ["Try it on camera", "A {s} player tests five things from your store and gives an honest take on each one."], town: ["Gear swap Saturday", "Families bring {s} gear that's too small and take home what fits. You host, the athlete runs it."] },
    gym: { door: ["Train with me", "One open {s} workout led by the athlete. Everyone who comes gets a free trial week."], reach: ["Five moves in 30 seconds", "A short video series of {s} drills filmed on your floor, with your trainers in it."], town: ["Free first rep", "A free beginner {s} session for local kids, coached by an athlete they look up to."] },
    food: { door: ["The after-game plate", "A meal named after the athlete, on the menu through {s} season."], reach: ["Rate my plate", "The athlete tries your top five dishes and ranks them. Your followers vote too."], town: ["Dinner for a cause", "One evening, a share of sales goes to a youth {s} program. The athlete welcomes guests at the door."] },
  };
  const fill = (el, list) => { $(el).innerHTML = list.map(([v, l]) => `<option value="${v}">${l}</option>`).join(""); };
  fill("#sBiz", BIZ.map(([v, l]) => [v, l.toLowerCase()])); fill("#sSport", SPORT.map((x) => [x, x.toLowerCase()])); fill("#sGoal", [["door", "more visits."], ["reach", "more followers."], ["town", "something good done for the community."]]);
  const ruler = document.createElement("span"); ruler.className = "ruler"; $(".mad").append(ruler);
  const fit = () => $$(".mad select").forEach((e) => { ruler.textContent = e.selectedOptions[0].textContent; e.parentNode.style.width = `calc(${Math.ceil(ruler.getBoundingClientRect().width)}px + 1.3em)`; });
  let ideaText = "";
  function drawIdea(anim) {
    const b = BIZ.find((x) => x[0] === $("#sBiz").value), s = $("#sSport").value, [t, d] = IDEA[b[0]][$("#sGoal").value], text = d.replace("{s}", s.toLowerCase());
    ideaText = `I like the idea "${t}" (${b[1]} + ${s}): ${text}`; fit();
    const put = () => { $("#fImg").src = `../img/${b[2]}.webp`; $("#fMix").textContent = `${s} + ${b[1].toLowerCase()}`; $("#fTitle").textContent = t; $("#fText").textContent = text; };
    if (anim && window.gsap && !calm) { gsap.killTweensOf([".result__card > *", "#fImg"]); gsap.timeline().to(".result__card > *", { opacity: 0, y: 10, duration: .14 }).add(put).fromTo("#fImg", { scale: 1.12 }, { scale: 1, duration: .9, ease: "power3.out" }).fromTo(".result__card > *", { opacity: 0, y: 18 }, { opacity: 1, y: 0, stagger: .05, duration: .45, ease: "power3.out" }, "<"); } else put();
  }
  $$(".mad select").forEach((e) => e.addEventListener("change", () => drawIdea(true)));
  $("#fNext").addEventListener("click", () => { const was = $("#fTitle").textContent; do $$(".mad select").forEach((e) => (e.selectedIndex = Math.floor(Math.random() * e.length))); while (IDEA[$("#sBiz").value][$("#sGoal").value][0] === was); drawIdea(true); });
  $("#fSend").addEventListener("click", () => { setPath("brand"); $("[name=msg]").value = ideaText; });
  drawIdea(); document.fonts?.ready.then(fit); addEventListener("resize", fit);

  /* ---------- NIL tabs + quotes ---------- */
  const tabs = $$(".nil__list button"), panes = $$(".stage");
  const tab = (n, f) => { tabs.forEach((t, i) => { t.setAttribute("aria-selected", i === n); t.tabIndex = i === n ? 0 : -1; panes[i].classList.toggle("on", i === n); }); if (f) tabs[n].focus(); };
  tabs.forEach((t, i) => { t.addEventListener("click", () => tab(i)); t.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && tab(i)); t.addEventListener("keydown", (e) => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); tab((i + d + 3) % 3, true); } }); });
  $("#qNext").addEventListener("click", () => { $$("#quotes blockquote").forEach((q) => q.classList.toggle("on")); say($("#quotes .on").textContent); });

  /* ---------- form ---------- */
  const form = $("#form"), done = $("#done");
  const msgs = { sport: "Please choose a sport", level: "Please choose a level", business: "Please add your business name", goal: "Please choose one, or 'Not sure yet'", name: "Please add your name", email: "Please add an email like name@example.com" };
  const clear = (f) => { f.classList.remove("bad"); f.removeAttribute("aria-invalid"); f.removeAttribute("aria-describedby"); $(`#e-${f.name}`)?.remove(); };
  const check = (f) => { clear(f); if (f.checkValidity() && (f.value || "").trim()) return true; f.classList.add("bad"); f.setAttribute("aria-invalid", "true"); f.setAttribute("aria-describedby", `e-${f.name}`); f.insertAdjacentHTML("afterend", `<span class="err" id="e-${f.name}">${msgs[f.name]}</span>`); return false; };
  form.addEventListener("input", (e) => { if (e.target.classList.contains("bad")) check(e.target); });
  form.level.addEventListener("change", () => { $("#minor").hidden = form.level.value !== "High school"; });
  form.addEventListener("submit", (e) => {
    e.preventDefault(); if (form.website.value) return;
    const bad = $$("[required]", form).filter((f) => f.offsetParent).filter((f) => !check(f));
    if (bad.length) { bad[0].focus(); return; }
    $("#doneName").textContent = $("[name=name]", form).value.trim().split(" ")[0];
    $("#doneText").textContent = body.dataset.path === "brand" ? "Your inquiry goes straight to the brand partnerships inbox. We'll come back to you with a few athlete ideas." : "Your message goes straight to the athlete inbox. We'll be in touch to set up a first chat.";
    form.hidden = true; done.hidden = false; done.focus({ preventScroll: true }); done.scrollIntoView({ block: "center" });
    if (window.gsap && !calm) gsap.from(done.children, { y: 16, opacity: 0, stagger: .08, duration: .5 });
  });
  $("#again").addEventListener("click", () => { form.reset(); $("#minor").hidden = true; form.hidden = false; done.hidden = true; });

  /* ---------- header + mobile bar ---------- */
  let inForm = false;
  const onScroll = () => { head.classList.toggle("on", scrollY > 30); $("#bar").classList.toggle("on", scrollY > innerHeight * .9 && !inForm && $(".foot").getBoundingClientRect().top > innerHeight * .6); };
  new IntersectionObserver(([x]) => { inForm = x.isIntersecting; onScroll(); }, { rootMargin: "0px 0px -15% 0px" }).observe($("#contact"));
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- design notes: ?notes=1 ---------- */
  const NOTES = [
    ["Two clear doors", "Athletes and brands want different things, so the first choice on the page is who you are.", "One tap changes the services, steps, questions and form for that visitor. Nobody has to hunt for their part. The headline is your own line from Facebook, and the big flowing lines are the three waves from your logo."],
    ["Quick trust, only true facts", "Parents and business owners look for a reason to trust you in the first few seconds.", "You are new, so we show what is already true: local, all levels, both sides, and a real phone number. When you have results, they go here."],
    ["Explain NIL before selling it", "Many parents and shop owners have heard of NIL but can't explain it.", "Visitors touch each word and see an example change beside it. People who understand something are more likely to ask about it."],
    ["Services they can pick", "Visitors tick what they like and it goes into a side panel called the game plan.", "The panel suggests what goes well together, then attaches the list to the form. A small tick is an easy first yes, and you see what each lead wants before you call."],
    ["A real athlete as proof", "Nevaeh is real, and her words say what brands need to hear.", "This sits right after the services so the promise is followed by proof. The button opens the brand form with her name already filled in. Please confirm she is happy to be on the site."],
    ["Let them imagine the deal", "A business owner's first question is usually 'but what would we actually do?'", "They finish one simple sentence and get an idea for their type of business. The idea can be sent with one click, which makes starting the conversation easy."],
    ["A pause with a feeling", "This is your own message: NIL is for every athlete, not only D1 stars.", "It removes the biggest doubt an athlete has, 'am I good enough for this?', halfway down the page when energy often drops."],
    ["Show the next steps", "People hesitate when they don't know what happens after they press send.", "Four short cards for each side stack up as you scroll, which makes it feel like a clear path. The last athlete step says the family decides, because parents need to read that. Please check these match how you work."],
    ["Faces and a phone number", "People choose people, most of all when it involves their child.", "Real photos and short bios from both of you will make this one of the most important parts of the page. The spaces are ready for them."],
    ["Answer doubts before the form", "The last worries are rules, eligibility, cost and parents.", "Being open about the Michigan high school rules shows you are careful. The questions change for athletes and brands. You should approve all rules wording before launch."],
    ["Two forms, one place", "Athletes and brands each get their own short form, and each can go to its own email address.", "Only the needed fields are asked. If the athlete is in high school, the form asks for a parent's details. On phones, two buttons stay at the bottom so the form is always one tap away."],
    ["An ending people remember", "The dune grass comes from your own posts, and your name rises behind it like the sun over the lake.", "The links, phone number and email are repeated here for anyone who scrolls past the form."],
  ];
  if (params.get("notes") === "1") {
    const box = $("#notes"), secs = $$("[data-note]"); body.classList.add("notes-on"); box.hidden = false; let at = -1, hold = 0;
    const show = (n, go) => {
      if (n === at) return; at = n; const [t, why, more] = NOTES[n];
      box.innerHTML = `<button class="x" type="button" aria-label="Close notes">&times;</button><small>Why this layout, ${n + 1} of ${NOTES.length}</small><h3>${t}</h3><p>${why}</p><p>${more}</p><div class="notes__nav"><button type="button" data-n="${n - 1}" ${n ? "" : "disabled"}>Back</button><button type="button" data-n="${n + 1}" ${n < NOTES.length - 1 ? "" : "disabled"}>Next</button></div>`;
      secs.forEach((s) => s.classList.toggle("lit", +s.dataset.note === n));
      if (go) { hold = Date.now() + 1200; secs[n].scrollIntoView(); }
    };
    box.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (b.classList.contains("x")) { box.hidden = true; body.classList.remove("notes-on"); secs.forEach((s) => s.classList.remove("lit")); removeEventListener("scroll", spy); } else show(+b.dataset.n, true); });
    const spy = () => { if (Date.now() < hold) return; const y = innerHeight * .4; const s = secs.filter((x) => x.getBoundingClientRect().top <= y).pop(); show(s ? +s.dataset.note : 0); };
    addEventListener("scroll", spy, { passive: true }); show(0);
  }

  const start = params.get("for"); setPath(start === "brand" ? "brand" : "athlete");

  /* ---------- motion ---------- */
  if (!window.gsap || calm) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.timeline({ defaults: { ease: "power3.out" } })
    .from(".hero__panel", { scale: .965, opacity: 0, duration: .8 })
    .from("h1 span", { yPercent: 60, opacity: 0, duration: .8, stagger: .1 }, .15)
    .from(".hero__copy p", { y: 20, opacity: 0, duration: .6 }, .5)
    .fromTo(".hero .rib path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, stagger: .12, ease: "power2.inOut" }, .2)
    .from(".hero__man", { x: -190, y: 170, rotate: -16, opacity: 0, duration: 1.15, ease: "back.out(1.15)" }, .55)
    .from(".doors", { y: 60, opacity: 0, duration: .8 }, .95);
  const st = (trigger, start = "top bottom", end = "bottom top") => ({ trigger, start, end, scrub: .5 });
  gsap.to(".hero .rib", { yPercent: -7, ease: "none", scrollTrigger: st(".hero", "top top") });
  gsap.fromTo(".contact .rib path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: .1, ease: "none", scrollTrigger: st(".contact", "top 85%", "top 5%") });
  gsap.fromTo(".band__pic", { clipPath: "inset(9% 6% 9% 6% round 60px)" }, { clipPath: "inset(0% 0% 0% 0% round 36px)", ease: "none", scrollTrigger: st(".band", "top 90%", "top 12%") });
  gsap.fromTo(".band img", { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: st(".band") });
  $$(".cards").forEach((c) => gsap.from(c.children, { opacity: 0, duration: .7, stagger: .08, ease: "power3.out", clearProps: "all", scrollTrigger: { trigger: ".serv", start: "top 45%", once: true } }));
  gsap.from(".spot figure", { yPercent: 14, rotate: -4, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".spot", start: "top 70%", once: true } });
  gsap.fromTo(".foot__scene b", { yPercent: 95 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".foot__scene", start: "top 95%", end: "bottom bottom", scrub: .6 } });
  addEventListener("load", () => ScrollTrigger.refresh());
})();

/* Version switcher: shown at the top and bottom of the page, out of the way while reading */
(() => {
  const v = document.querySelector(".ver"); if (!v) return;
  const f = () => v.classList.toggle("away", scrollY > innerHeight * .5 && scrollY + innerHeight < document.documentElement.scrollHeight - 160);
  addEventListener("scroll", f, { passive: true }); f();
})();
