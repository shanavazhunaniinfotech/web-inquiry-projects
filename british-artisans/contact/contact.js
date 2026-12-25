/* British Artisans: Contact page. Shared code is in ../core.js
   Preview only: the forms check the answers and show a thank you, but nothing is sent yet */
(() => {
  "use strict";
  const { $, $$, ROOT, syncHearts, runNotes } = window.BA;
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
  const thank = (box, name) => { $(".who", box).textContent = `${name}.`; box.hidden = false; box.focus({ preventScroll: true }); };

  // The postcard gets a postmark, then says thank you
  const card = $("#postcard"), sent = $(".pcard__done", card);
  setup(card, "name", (name) => {
    card.classList.add("is-posted");
    setTimeout(() => { card.classList.add("is-sent"); thank(sent, name); }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1100);
  });
  $("[data-again]").addEventListener("click", () => { card.reset(); sent.hidden = true; card.classList.remove("is-posted", "is-sent"); card.elements.msg.focus(); });

  const feature = $("#feature"), thanks = $(".cform__done");
  setup(feature, "person", (name) => { feature.hidden = true; thank(thanks, name); thanks.scrollIntoView({ block: "center" }); });

  /* =================== ORDERS: go to the right maker =================== */
  const maker = $("#cMaker"), sync = () => ($("#cGo").href = maker.value);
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
    ["Heading", "Clear words that people search for, and an honest promise: we read every message."],
    ["Postcard form", "Only four things to fill in, so more people finish it. The postcard look fits a gift site and is easy to remember."],
    ["Orders", "People may ask about orders here, but the makers handle them. This sends people to the right maker and saves the client a lot of emails."],
    ["Get featured", "The form from the brief for British brands. It shows what the site looks for first, so the client gets better requests.", ["The form asks for the brand, website, product type and town, so the client can check it quickly."]]
  ]);
})();
