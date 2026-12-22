(() => {
  // sky colours through the day: minutes, top, middle, horizon
  const K = [[900, '#ffe08a', '#ffc46b', '#ff9f5a'], [1080, '#ffbf66', '#ff9560', '#ff7d5c'], [1170, '#b8347c', '#ea5a68', '#ff9a4f'], [1230, '#6a2382', '#d63d72', '#ff8a4c'], [1320, '#2b1157', '#5a1f7d', '#a8376f'], [1440, '#150a33', '#24104d', '#3d1a66']];
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(' ')})`; };
  const hero = document.querySelector('.hero');
  addEventListener('lh:now', e => {
    const m = Math.max(900, Math.min(1439, e.detail)), i = K.findIndex((k, n) => m >= k[0] && m < K[n + 1][0]), t = (m - K[i][0]) / (K[i + 1][0] - K[i][0]);
    [1, 2, 3].forEach(n => hero.style.setProperty('--k' + n, mix(K[i][n], K[i + 1][n], t)));
    hero.style.setProperty('--tx', m < 1150 ? '#2a0f3a' : '#fff');
    // the sun touches the water at 8:30 PM, the moon rises opposite
    hero.style.setProperty('--a', (m - 1230) * .2 - 8 + 'deg');
  });
  LH.init({ id: 'sunset-heat', v: 2, table: 'agenda' });
})();
