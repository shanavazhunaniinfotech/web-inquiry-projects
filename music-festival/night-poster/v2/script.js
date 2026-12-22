LH.init({
  id: 'night-poster', v: 2, table: 'columns',
  t: {
    head: a => `<article class="hl s-${a.stage}"><picture><source media="(min-width:821px)" srcset="${a.wide}"><img src="${a.img}" alt="${a.name} on stage" draggable="false"${a.id === 'velvet' ? ' fetchpriority="high"' : ' loading="lazy"'}></picture><div class="hl-b"><div class="wrap"><h3>${a.name}</h3><p class="hl-m"><span class="tag">${a.stageName}</span><span>${a.genre}</span><span>${LH.when(a)}</span></p>${LH.addBtn(a, 1)}</div></div></article>`,
    line: a => `<button type="button" class="rw s-${a.stage}" data-add="${a.id}" data-name="${a.name}"><time>${LH.clock(a.s)}</time><span class="mm"><b>${a.name}</b><small>${a.genre}</small></span><span class="tag">${a.stageName}</span><i>${LH.icon.plus}${LH.icon.check}</i></button>`
  }
});
