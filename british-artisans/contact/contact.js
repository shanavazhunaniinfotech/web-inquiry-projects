/* British Artisans: Contact page. Shared code is in ../core.js
   Preview only: the forms check the answers and show a thank you, but nothing is sent yet */
(() => {
  "use strict";
  const { $, $$, U, MAKERS, ROOT, brandUrl, syncHearts, runNotes } = window.BA;
  syncHearts();

  /* =================== FORMS =================== */
  const RULE = {
    email: (v) => /^\S+@\S+\.\S{2,}$/.test(v), mail: (v) => /^\S+@\S+\.\S{2,}$/.test(v),
    site: (v) => /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(v)
  };
  const good = (el) => { if (el.type === "checkbox") return el.checked; const v = el.value.trim(); return !!v && (!RULE[el.name] || RULE[el.name](v)); };
  const mark = (el) => { const bad = !good(el); el.classList.toggle("is-invalid", bad); el.setAttribute("aria-invalid", bad); document.getElementById(el.getAttribute("aria-describedby")).hidden = !bad; return bad; };

  const setup = (form, nameField, done) => {
    const fields = $$("[required]", form);
    fields.forEach((el) => el.addEventListener(el.matches("select,[type=checkbox]") ? "change" : "input", () => el.classList.contains("is-invalid") && mark(el)));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const bad = fields.filter(mark);
      if (bad.length) { bad[0].focus(); return; }
      done(form.elements[nameField].value.trim().split(/\s+/)[0]);
    });
  };
  // Swap a form for its thank you message
  const thank = (form) => (name) => {
    const box = form.nextElementSibling;
    $(".who", box).textContent = `${name}.`; box.style.minHeight = `${Math.min(form.offsetHeight, 620)}px`;
    form.hidden = true; box.hidden = false; box.focus({ preventScroll: true }); box.scrollIntoView({ block: "center" });
  };
  const message = $("#message"), feature = $("#feature");
  setup(message, "name", thank(message)); setup(feature, "person", thank(feature));
  $("[data-again]").addEventListener("click", () => { message.reset(); message.hidden = false; message.nextElementSibling.hidden = true; message.elements.name.focus(); });

  // Live preview of the brand card while people type
  const PIC = { "Home and interiors": "1610701596061-2ecf227e85b2", "Food and drink": "1473973266408-ed4e27abdd47", "Style and accessories": "1617038220319-276d3cfab638", "Wellbeing and grooming": "1608571423902-eed4a5ad8108" };
  const f = feature.elements;
  f.brand.addEventListener("input", () => ($("#pvName").textContent = f.brand.value.trim() || "Your brand"));
  f.town.addEventListener("input", () => ($("#pvTown").textContent = f.town.value.trim() || "your town"));
  f.make.addEventListener("change", () => ($("#pvImg").src = U(PIC[f.make.value] || "1611021061285-16c871740efa", 900)));

  /* =================== ORDERS: go to the right maker =================== */
  const maker = $("#cMaker");
  const sync = () => {
    const m = MAKERS[maker.value];
    $("#cGo").href = brandUrl(maker.value); $("#cGo").textContent = `Go to ${m.name}`;
    $("#cPic").src = U(m.img, 800); $("#cLogo b").textContent = m.name; $("#cLogo small").textContent = `Est. ${m.est}`;
  };
  maker.addEventListener("change", sync); sync();

  /* =================== SEO =================== */
  const abs = (u) => new URL(u, location.href).href, url = abs("./"), home = abs(ROOT);
  $('link[rel="canonical"]').href = url; $('meta[property="og:url"]').content = url;
  $("#ld").textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": [
    { "@type": "ContactPage", name: document.title.split(" | ")[0], description: $('meta[name="description"]').content, url, inLanguage: "en-GB", mainEntity: { "@id": home + "#organization" } },
    { "@type": "Organization", "@id": home + "#organization", name: "British Artisans", url: home, areaServed: "GB", contactPoint: [{ "@type": "ContactPoint", contactType: "customer support", url, availableLanguage: "English" }] },
    { "@type": "BreadcrumbList", itemListElement: $$("#crumbs li").map((li, i) => ({ "@type": "ListItem", position: i + 1, name: li.textContent, item: $("a", li)?.href || url })) }
  ] });

  runNotes([
    ["Heading", "Clear words that people search for. Two links send people with an order or a brand to the right place."],
    ["Message form", "The form is right at the top, with only three things to fill in. The topic buttons help the client sort the messages."],
    ["Get help faster", "Makers handle the orders, so this sends people to the right one and saves the client a lot of emails."],
    ["Get featured", "The form from the brief for British brands. People see their own brand card while they type, which makes them want to finish.", ["The form asks for the brand, website, product type and town, so the client can check it quickly."]]
  ]);
})();
