/* 4ORTY proposal — gentle reveal animations only; the page is fully readable without JS */
(function () {
  "use strict";
  if (!window.gsap || !window.ScrollTrigger || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.from(".cover > *", { y: 30, autoAlpha: 0, duration: 1.1, stagger: .08, ease: "expo.out" });
  gsap.utils.toArray(".block, .next-step").forEach(function (b) {
    gsap.from(b.children, { y: 34, autoAlpha: 0, duration: 1, stagger: .08, ease: "expo.out", scrollTrigger: { trigger: b, start: "top 82%" } });
  });
  window.addEventListener("beforeprint", function () { gsap.globalTimeline.progress(1); ScrollTrigger.getAll().forEach(function (t) { t.kill(true); }); gsap.set("*", { clearProps: "opacity,visibility,transform" }); });
})();
