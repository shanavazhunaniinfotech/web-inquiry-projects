// Story engine: no graphics in here, only rules. The Roblox version (StoryEngine.luau) works the same way.
import { TALKS, SCENES, START } from './story.js';

export function newGame(name) {
  return { name, scene: START, step: 0, trust: { mum: 0, juno: 0, cal: 0 }, flags: {}, clues: [], extrasDone: {}, picks: [], ending: null };
}

export function meets(state, need) {
  return !need || Object.entries(need).every(([k, v]) => (k === 'flag' ? !!state.flags[v] : (state.trust[k] || 0) >= v));
}

export function goal(state) { return SCENES[state.scene].steps[state.step] || null; }

export function peopleIn(state) {
  const s = SCENES[state.scene];
  const out = { ...s.people };
  for (const [flag, spots] of Object.entries(s.moved || {})) if (state.flags[flag]) Object.assign(out, spots);
  return out;
}

// What talk would open if the player used this person or prop right now?
export function talkFor(state, id) {
  const g = goal(state);
  if (g && g.at === id) return { talk: g.talk, main: true };
  const x = SCENES[state.scene].extras[id];
  if (x && !state.extrasDone[state.scene + id]) return { talk: x, main: false };
  return null;
}

// Walks one conversation. next() returns the next thing to show:
// {line}, {choices}, {event}, {ending} or {done}.
export class Conversation {
  constructor(state, id, found) {
    Object.assign(this, { state, id, main: found.main, talk: TALKS[found.talk], label: 'start', i: 0, waiting: null });
  }
  next() {
    if (this.waiting) return { choices: this.waiting };
    const s = this.state;
    for (;;) {
      const n = this.talk[this.label][this.i++];
      if (!n) return this.finish();
      if (n.clue) this.clue(n.clue);
      if (n.if) { this.jump(meets(s, n.if) ? n.go : n.else); continue; }
      if (n.go) { this.jump(n.go); continue; }
      if (n.setflag) { s.flags[n.setflag] = true; continue; }
      if (n.event) return { event: n.event };
      if (n.ending) { s.ending = n.ending; return { ending: n.ending }; }
      if (n.choices) { this.waiting = n.choices.map(c => ({ ...c, open: meets(s, c.need) })); return { choices: this.waiting }; }
      return { line: { w: n.w, t: n.t.replaceAll('{name}', s.name) }, clue: n.clue };
    }
  }
  choose(i) {
    const c = this.waiting && this.waiting[i];
    if (!c || !c.open) return null;
    const s = this.state;
    for (const [k, v] of Object.entries(c.fx || {})) s.trust[k] += v;
    if (c.flag) s.flags[c.flag] = true;
    if (c.clue) this.clue(c.clue);
    s.picks.push(c.t.replaceAll('{name}', s.name));
    this.waiting = null;
    this.jump(c.go);
    return c;
  }
  jump(label) { this.label = label; this.i = 0; }
  clue(id) { if (!this.state.clues.includes(id)) this.state.clues.push(id); }
  finish() {
    const s = this.state;
    let newScene = false;
    if (this.main) {
      s.step++;
      if (!goal(s) && SCENES[s.scene].next) { s.scene = SCENES[s.scene].next; s.step = 0; newScene = true; }
    } else s.extrasDone[s.scene + this.id] = true;
    return { done: true, newScene };
  }
}
