import { ENDINGS } from '../story.js';
import { mountMap } from '../mapview.js';
mountMap(document.getElementById('mapview'), { img: '../img/map.jpg' });
const form = document.getElementById('sim'), out = document.getElementById('result');
const show = () => {
  const f = new FormData(form), mum = f.has('mum'), juno = f.has('juno'), photo = f.has('photo'), act = f.get('act');
  if (act === 'both' && !(mum && juno && photo)) {
    const miss = [!mum && 'trust from Mum', !juno && 'trust from Juno', !photo && 'the photo'].filter(Boolean);
    out.innerHTML = `<strong>Locked</strong>You still need ${miss.join(' and ')}. Players see this option greyed out, so they know there is more to find.`; return;
  }
  const e = ENDINGS[act === 'both' ? 'knock' : act === 'go' ? (juno ? 'lake' : 'alone') : mum ? 'porch' : 'alone'];
  out.innerHTML = `<strong>${e.name}</strong>${e.line}`;
};
form.oninput = show; form.onsubmit = e => e.preventDefault(); show();
