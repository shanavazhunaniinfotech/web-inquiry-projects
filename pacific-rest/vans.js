/* Van drawings: side view, facing right. Replaced by real photos when the client sends them. */
(function () {
  var INK = '#12231d', GLASS = '#bfe0ea';
  function wheel(x, y, r) {
    var s = '';
    for (var i = 0; i < 5; i++) { var a = i * 72 * Math.PI / 180; s += '<circle cx="' + (x + Math.cos(a) * r * .33).toFixed(1) + '" cy="' + (y + Math.sin(a) * r * .33).toFixed(1) + '" r="' + r * .09 + '" fill="' + INK + '"/>'; }
    return '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 5) + '" fill="#0c1713"/><g class="wh" style="transform-origin:' + x + 'px ' + y + 'px"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#26302d"/><circle cx="' + x + '" cy="' + y + '" r="' + r * .62 + '" fill="#e9eeec"/>' + s + '<circle cx="' + x + '" cy="' + y + '" r="' + r * .12 + '" fill="#8b9793"/></g>';
  }
  function win(x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="7" fill="' + GLASS + '" stroke="' + INK + '" stroke-width="3"/><path d="M' + (x + w * .2) + ' ' + (y + h - 3) + 'L' + (x + w * .42) + ' ' + (y + 3) + 'h' + w * .16 + 'L' + (x + w * .36) + ' ' + (y + h - 3) + 'z" fill="#fff" opacity=".55"/>'; }
  /* furniture, drawn on the floor line f */
  var F = {
    bed: function (x, f, w, up) { f = up || f; return '<rect x="' + x + '" y="' + (f - 20) + '" width="' + w + '" height="14" rx="5" fill="#fff"/><rect x="' + (x + 24) + '" y="' + (f - 22) + '" width="' + (w - 24) + '" height="16" rx="5" fill="#2f86a6"/><rect x="' + (x + 3) + '" y="' + (f - 29) + '" width="21" height="11" rx="5" fill="#ffe9ad"/><rect x="' + x + '" y="' + (f - 6) + '" width="' + w + '" height="6" fill="#a8744a"/>'; },
    kit: function (x, f) { return '<rect x="' + x + '" y="' + (f - 42) + '" width="46" height="42" fill="#c98f5e"/><rect x="' + (x - 2) + '" y="' + (f - 46) + '" width="50" height="5" fill="#f3f6f4"/><path d="M' + (x + 23) + ' ' + (f - 40) + 'v38M' + (x + 17) + ' ' + (f - 24) + 'v8M' + (x + 29) + ' ' + (f - 24) + 'v8" stroke="#7b5030" stroke-width="2"/><path d="M' + (x + 8) + ' ' + (f - 46) + 'v-12h9v4" fill="none" stroke="#77857f" stroke-width="3"/><rect x="' + (x + 27) + '" y="' + (f - 55) + '" width="15" height="9" rx="2" fill="#c8452f"/>'; },
    wet: function (x, f, t) { return '<rect x="' + x + '" y="' + t + '" width="40" height="' + (f - t) + '" fill="#d7eef2"/><path d="M' + (x + 8) + ' ' + (t + 34) + 'v-22h14v6" fill="none" stroke="#5d7a80" stroke-width="3"/><path d="M' + (x + 17) + ' ' + (t + 24) + 'v10M' + (x + 22) + ' ' + (t + 24) + 'v14M' + (x + 27) + ' ' + (t + 24) + 'v10" stroke="#2f86a6" stroke-width="2" stroke-linecap="round"/><path d="M' + (x + 14) + ' ' + f + 'v-13h-4v-8h22v4q0 7-7 8v9z" fill="#fff" stroke="#9db3b0" stroke-width="1.500"/>'; },
    tab: function (x, f) { return '<path d="M' + x + ' ' + f + 'v-36q0-4 5-4t5 4v18h16v18z" fill="#2f7d5f"/><rect x="' + (x + 30) + '" y="' + (f - 30) + '" width="26" height="4" fill="#a8744a"/><rect x="' + (x + 41) + '" y="' + (f - 28) + '" width="4" height="28" fill="#a8744a"/>'; }
  };
  var T = {
    low: { w: [[92, 164], [320, 164]], r: 21,
      b: function (c) { return '<path d="M30 160V86q0-18 18-18h226q28 0 48 24l24 28q36 5 38 22v18z" fill="' + c + '"/><path d="M30 124h318q34 4 36 20v16H30z" fill="#fff" opacity=".92"/>'; },
      g: win(46, 82, 74, 34) + win(128, 82, 74, 34) + win(210, 82, 50, 34) + '<path d="M270 82h8q18 0 32 18l13 18h-53z" fill="' + GLASS + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>',
      room: [40, 78, 222, 72], fur: function (f) { return F.bed(100, f, 154) + F.kit(48, f); } },
    high: { w: [[92, 164], [320, 164]], r: 21,
      b: function (c) { return '<path d="M40 72V50q0-20 20-20h190q22 0 34 40z" fill="#fff"/><path d="M30 160V86q0-18 18-18h226q28 0 48 24l24 28q36 5 38 22v18z" fill="' + c + '"/><path d="M30 130h326l28 14H30z" fill="#fff" opacity=".9"/>'; },
      g: win(70, 42, 50, 18) + win(46, 82, 74, 38) + win(128, 82, 74, 38) + win(210, 82, 50, 38) + '<path d="M270 82h8q18 0 32 18l15 20h-55z" fill="' + GLASS + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>',
      room: [48, 40, 212, 110], fur: function (f) { return F.bed(128, f, 128) + F.kit(66, f) + F.bed(128, f, 128, 78); } },
    pop: { w: [[96, 160], [314, 160]], r: 27,
      b: function (c) { return '<path d="M52 66L62 24 252 40l6 26z" fill="#e6d3a8"/><path d="M92 58l4-24 60 6v18zM172 58V42l50 4 2 12z" fill="#7d8f86" opacity=".7"/><path d="M50 20q104-6 212 16l-2 9Q150 30 52 30z" fill="#fff"/><path d="M34 148V84q0-18 18-18h218q26 0 44 24l20 24q44 4 46 20v14z" fill="' + c + '"/><path d="M34 128h346v8H34z" fill="#fff" opacity=".85"/><path d="M376 116h12v34h-12z" fill="#26302d"/><path d="M318 118V54" stroke="#26302d" stroke-width="6" stroke-linecap="round"/><rect x="20" y="92" width="14" height="40" rx="7" fill="#26302d"/>'; },
      g: win(52, 80, 66, 34) + win(126, 80, 66, 34) + win(200, 80, 54, 34) + '<path d="M264 80h8q16 0 28 16l13 18h-49z" fill="' + GLASS + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>',
      room: [46, 72, 210, 72], fur: function (f) { return F.tab(118, f) + F.kit(56, f) + F.bed(182, f, 72) + F.bed(74, f, 166, 64); } },
    moto: { w: [[92, 164], [332, 164]], r: 21,
      b: function (c) { return '<path d="M20 158V38q0-14 14-14h284q26 0 30 24l2 18h-52v92z" fill="#fff"/><path d="M20 108h278v26H20z" fill="' + c + '"/><path d="M298 158V66h22q16 0 24 14l20 36q26 4 28 22v20z" fill="' + c + '"/><path d="M20 38q0-14 14-14h284q26 0 30 24l2 18H298v92H20z" fill="none" stroke="#c4d0cb" stroke-width="2"/>'; },
      g: win(40, 52, 66, 38) + win(190, 52, 66, 38) + win(300, 34, 32, 20) + '<path d="M126 44h42v108h-42z" fill="#f3f6f4" stroke="#aab8b2" stroke-width="2"/>' + win(134, 54, 26, 32) + '<path d="M308 78h12q10 0 15 8l17 30h-44z" fill="' + GLASS + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>',
      room: [28, 34, 262, 116], fur: function (f) { return F.wet(34, f, 36) + F.kit(84, f) + F.bed(142, f, 134) + F.bed(142, f, 134, f - 50); } },
    big: { w: [[70, 164], [118, 164], [344, 164]], r: 20,
      b: function (c) { return '<path d="M8 158V28Q8 14 22 14h312q26 0 30 26l3 22h-57v96z" fill="#fff"/><path d="M8 104q150 0 302 20v16Q150 122 8 122z" fill="' + c + '"/><path d="M310 158V62h22q16 0 24 14l18 38q22 4 24 22v22z" fill="' + c + '"/><path d="M8 28Q8 14 22 14h312q26 0 30 26l3 22h-57v96H8z" fill="none" stroke="#c4d0cb" stroke-width="2"/><rect x="60" y="4" width="70" height="10" rx="4" fill="#c4d0cb"/>'; },
      g: win(26, 42, 62, 38) + win(100, 42, 50, 38) + win(212, 42, 78, 38) + win(312, 26, 36, 22) + '<path d="M162 36h40v116h-40z" fill="#f3f6f4" stroke="#aab8b2" stroke-width="2"/>' + win(169, 46, 26, 34) + '<path d="M320 76h12q10 0 15 8l15 32h-42z" fill="' + GLASS + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>',
      room: [16, 24, 288, 126], fur: function (f) { return F.bed(18, f, 96) + F.bed(18, f, 96, f - 50) + F.wet(118, f, 26) + F.kit(166, f) + F.tab(222, f) + '<path d="M284 ' + f + 'v-36q0-4 5-4t5 4v36z" fill="#2f7d5f"/><rect x="304" y="20" width="50" height="38" rx="6" fill="#ffedc4" stroke="#12231d" stroke-width="3"/>' + F.bed(307, f, 44, 56); } }
  };
  window.vanSVG = function (type, colour) {
    var t = T[type], r = t.room, f = r[1] + r[3];
    return '<svg class="van" viewBox="0 0 410 192" aria-hidden="true"><ellipse cx="205" cy="186" rx="190" ry="5" fill="#12231d" opacity=".16"/><g class="bod">' + t.b(colour) +
      '<g class="out">' + t.g + '</g><g class="in"><rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" rx="8" fill="#ffedc4" stroke="' + INK + '" stroke-width="3"/>' + t.fur(f - 2) + '</g>' +
      '<rect x="' + (type === 'big' ? 390 : type === 'pop' ? 366 : 374) + '" y="134" width="8" height="10" rx="3" fill="#ffc629"/></g>' + t.w.map(function (w) { return wheel(w[0], w[1], t.r); }).join('') + '</svg>';
  };
})();
