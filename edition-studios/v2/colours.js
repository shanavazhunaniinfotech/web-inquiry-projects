/* Colour options for the client. To remove them: delete colours.js, colours.css and their two lines in each page's head.
   A link with ?colour=1 or ?colour=2 opens the page in that colour. */
(() => {
const OPTIONS = [['Current', '#ffffff'], ['Accent colour 01', '#dccfc4'], ['Accent colour 02', '#d4d6cb']], KEY = 'edition-studios-colour', root = document.documentElement;
const recall = () => { try { return sessionStorage.getItem(KEY); } catch (e) { return null; } };
let now = 0;
function paint(i) { now = OPTIONS[i] ? +i : 0; if (now) root.dataset.colour = now; else delete root.dataset.colour; try { sessionStorage.setItem(KEY, now); } catch (e) {} }
paint(new URLSearchParams(location.search).get('colour') || recall() || 0);

document.addEventListener('DOMContentLoaded', () => {
  const box = document.createElement('div'); box.className = 'cop';
  box.innerHTML = `<button class="cop-tab" type="button" aria-expanded="false" aria-controls="copList" aria-label="Colour options"><i></i><span>Colours</span></button><div class="cop-list" id="copList" role="group" aria-label="Choose a colour">${OPTIONS.map(([n, c], i) => `<button type="button" data-colour="${i}"><i style="background:${c}"></i>${n}</button>`).join('')}</div>`;
  document.body.append(box);
  const tab = box.querySelector('.cop-tab'), all = [...box.querySelectorAll('[data-colour]')];
  const mark = () => all.forEach((b, i) => b.setAttribute('aria-pressed', i === now)), open = on => { box.classList.toggle('on', on); tab.setAttribute('aria-expanded', on); };
  tab.onclick = () => open(!box.classList.contains('on'));
  all.forEach((b, i) => { b.onclick = () => { paint(i); mark(); }; });
  document.addEventListener('click', e => { if (!box.contains(e.target)) open(false); });
  box.addEventListener('keydown', e => { if (e.key === 'Escape') { open(false); tab.focus(); } });
  addEventListener('pageshow', e => { if (e.persisted) { paint(recall() || 0); mark(); } });
  mark();
});
})();
