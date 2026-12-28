import { TALKS } from '../../story.js';
const says = document.getElementById('says'), opts = [...document.querySelectorAll('.opts button')], marks = [...document.querySelectorAll('.demo mark')], reply = ['hi', 'haunt', 'long'];
opts.forEach((b, i) => { b.setAttribute('aria-pressed', false); b.onclick = () => { says.textContent = TALKS.fence[reply[i]][0].t; opts.forEach((o, j) => o.setAttribute('aria-pressed', i === j)); marks.forEach((m, j) => m.classList.toggle('on', i === j)); }; });
