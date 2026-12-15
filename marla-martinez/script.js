(function () {
  var captions = {
    en: "Felices Fiestas from all of us at Cokeys 🎄🚗 Thank you for driving Puerto Rico with us this year. Landing in San Juan for the holidays? We deliver to SJU airport, your hotel or the cruise port.",
    es: "¡Felices Fiestas de parte de todos en Cokeys! 🎄🚗 Gracias por recorrer Puerto Rico con nosotros este año. ¿Llegas a San Juan para las fiestas? Te entregamos el carro en el aeropuerto SJU, tu hotel o el puerto de cruceros."
  };
  var lang = "en";

  function setLang(l) {
    lang = l;
    document.documentElement.lang = l;
    document.querySelectorAll("[data-" + l + "]").forEach(function (el) {
      el.innerHTML = el.getAttribute("data-" + l);
    });
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-lang") === l);
    });
    var cap = document.getElementById("caption-text");
    if (cap) cap.textContent = captions[l];
    var post = document.getElementById("dl-post");
    var story = document.getElementById("dl-story");
    if (post) post.href = "cards/post-" + l + ".png";
    if (story) story.href = "cards/story-" + l + ".png";
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });

  var copy = document.getElementById("copy");
  if (copy) {
    copy.addEventListener("click", function () {
      var done = function () {
        var old = copy.textContent;
        copy.textContent = lang === "es" ? "¡Copiado!" : "Copied!";
        setTimeout(function () { copy.textContent = old; }, 1600);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(captions[lang]).then(done, done);
      else done();
    });
  }

  // ?render=post|story&lang=en|es shows only the card (used to make the download images)
  var q = new URLSearchParams(location.search);
  if (q.get("lang")) setLang(q.get("lang"));
  if (q.get("render")) {
    document.body.classList.add("render");
    if (q.get("render") === "story") document.body.classList.add("story");
  }
})();
