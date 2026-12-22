LH.init({
  id: 'bold-print', table: 'boards',
  t: { head: a => `<article class="hl"><div class="ph"><img src="${a.img}" alt="" width="640" height="800" loading="lazy" draggable="false"></div><div class="hl-b"><h3>${a.name}</h3><p class="hl-m"><span>${a.stageName}</span><span>${a.genre}</span></p><p class="hl-t">${LH.when(a)}</p>${LH.addBtn(a, 1)}</div></article>` }
});
