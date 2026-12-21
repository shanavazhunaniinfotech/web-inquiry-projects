/* AI Chief of Staff — interactive demo (sample data only, no real accounts) */
(function () {
  "use strict";

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, reduce ? Math.min(ms, 120) : ms); }); };

  /* ---------- chat helpers ---------- */
  function scrollDown(el) { el.scrollTop = el.scrollHeight; }

  function bubble(chat, who, html, time) {
    var d = document.createElement("div");
    d.className = "msg msg--" + who;
    d.innerHTML = html + "<time>" + (time || "07:02") + "</time>";
    chat.appendChild(d);
    scrollDown(chat);
    return d;
  }

  function voiceBubble(chat, dur, time) {
    var bars = "";
    var h = [6, 12, 18, 10, 22, 14, 8, 16, 20, 12, 6, 14, 18, 10, 8, 16, 22, 12, 8, 14, 10, 6];
    for (var i = 0; i < h.length; i++) bars += '<i style="height:' + h[i] + 'px"></i>';
    return bubble(chat, "me",
      '<div class="voice"><span class="voice__play"></span><span class="voice__wave">' + bars + "</span><small>" + dur + "</small></div>",
      time);
  }

  async function typing(chat, status, ms) {
    var t = document.createElement("div");
    t.className = "typing";
    t.innerHTML = "<i></i><i></i><i></i>";
    chat.appendChild(t);
    scrollDown(chat);
    if (status) status.textContent = "typing…";
    await wait(ms);
    t.remove();
    if (status) status.textContent = "online";
  }

  /* ---------- hero autoplay ---------- */
  var heroChat = document.getElementById("heroChat");
  var heroStatus = document.getElementById("heroStatus");

  async function heroLoop() {
    while (true) {
      heroChat.innerHTML = "";
      await wait(700);
      await typing(heroChat, heroStatus, 1200);
      bubble(heroChat, "bot",
        '<span class="h">☀️ Morning brief · Tue 22 Dec</span>' +
        "<b>3 meetings</b>, first at 09:30 (IC call, Project Baobab).<br>" +
        "<b>2 urgent emails</b>: SPA redline and Q4 capital call.<br>" +
        "<b>Odoo</b>: 4 approvals waiting on you, oldest 6 days.<br>" +
        "<b>Follow-ups</b>: Amara's deck is 2 days late.", "07:00");
      await wait(2600);
      bubble(heroChat, "bot",
        "I drafted replies to both urgent emails. Nothing is sent yet.", "07:00");
      await wait(2200);
      bubble(heroChat, "me", "Approve both. Push the LP lunch to 13:30.", "07:03");
      await wait(900);
      await typing(heroChat, heroStatus, 1400);
      bubble(heroChat, "bot",
        "✅ 2 replies sent.<br>📅 LP lunch moved to 13:30, invite updated.<br><small style='color:#9AA4B2'>Both logged in your audit trail.</small>", "07:03");
      await wait(6500);
    }
  }
  if (heroChat) heroLoop();

  /* ---------- demo ---------- */
  var chat = document.getElementById("demoChat");
  var status = document.getElementById("demoStatus");
  var trace = document.getElementById("trace");
  var resetBtn = document.getElementById("demoReset");
  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip"));
  if (!chat || !trace) return;

  var run = 0;      // bumps on reset so old runs stop
  var busy = false;

  var WHO = {
    brain: ["CoS", "t--brain"],
    gate: ["GATE", "t--gate"],
    ok: ["DONE", "t--ok"],
    io: ["TG", "t--brain"],
    inbox: ["M365", "t--sub"],
    odoo: ["ODOO", "t--sub"],
    brief: ["BRIEF", "t--sub"],
    follow: ["FOLLOW", "t--sub"]
  };
  var P = {
    r: '<span class="pill pill--green">read-only</span>',
    d: '<span class="pill pill--gold">draft</span>',
    a: '<span class="pill pill--red">needs your approval</span>',
    w: '<span class="pill pill--red">write · approved</span>'
  };

  function addTrace(who, html) {
    var empty = trace.querySelector(".trace__empty");
    if (empty) empty.remove();
    var w = WHO[who] || WHO.brain;
    var li = document.createElement("li");
    li.className = "t " + w[1];
    li.innerHTML = '<span class="t__who">' + w[0] + '</span><span class="t__body">' + html + "</span>";
    trace.appendChild(li);
    trace.scrollTop = trace.scrollHeight;
  }

  /* Scenarios. steps: [who, html, delayMs] */
  var S = {
    brief: {
      me: "Morning brief", time: "07:00",
      steps: [
        ["brain", "<b>Plan:</b> morning brief needs calendar, inbox, Odoo and follow-ups. Running 4 specialists in parallel.", 700],
        ["inbox", "<b>calendar.list_events</b>(today)" + P.r, 600],
        ["inbox", "<b>mail.search</b>(unread, important, 12h)" + P.r, 500],
        ["odoo", "<b>search_approvals</b>(waiting on you)" + P.r, 500],
        ["follow", "<b>tracker.overdue</b>()" + P.r, 500],
        ["brain", "<b>Merge</b> 4 answers into one brief, ranked by your priorities.", 700]
      ],
      reply:
        '<span class="h">☀️ Good morning · Tue 22 Dec</span>' +
        '<span class="h">Today</span>' +
        '<div class="row"><span>IC call · Project Baobab</span><span>09:30 Teams</span></div>' +
        '<div class="row"><span>Lunch with LP</span><span>13:00 Lisbon</span></div>' +
        '<div class="row"><span>Abu Dhabi team sync</span><span>16:00</span></div>' +
        '<span class="h">Urgent mail</span>' +
        "• Counsel: SPA redline, comments by 12:00<br>• CFO: Q4 capital call notice for sign-off" +
        '<span class="h">Odoo</span>4 items waiting on you, oldest <span class="late">6 days</span>' +
        '<span class="h">Follow-ups</span>Amara owes you the Baobab deck, <span class="late">2 days late</span>',
      kb: [{ t: "✉️ Show urgent mail", go: "inbox" }, { t: "📋 Odoo list", go: "odoo" }]
    },

    inbox: {
      me: "Anything urgent in my inbox?", time: "07:04",
      steps: [
        ["brain", "<b>Route</b> → Inbox &amp; Calendar agent.", 600],
        ["inbox", "<b>mail.search</b>(since 18:00 yesterday) → 47 emails" + P.r, 700],
        ["inbox", "<b>Triage:</b> 2 act now · 6 reply today · 21 FYI · 18 ignore", 700],
        ["inbox", "<b>mail.create_draft</b> × 2, in your tone" + P.d, 700],
        ["gate", "<b>Stop.</b> Sending is a write. Waiting for you." + P.a, 500]
      ],
      reply:
        "<b>47 new</b> since last night. <b>2 need you now:</b><br>" +
        "1. Counsel: SPA redline, comments by 12:00<br>2. CFO: Q4 capital call notice<br><br>" +
        "Draft to counsel:" +
        '<span class="q">Thanks Sofia. I will send my comments by 11:30. Main points: the warranty cap at 20% and the long-stop date. Can we hold 15 minutes at 12:15 if needed?</span>',
      kb: [{ t: "✅ Approve & send", a: "send" }, { t: "✏️ Edit", a: "edit" }, { t: "❌ Discard", a: "discard" }],
      actions: {
        send: {
          steps: [
            ["gate", "<b>Approved</b> by you on Telegram, 07:05.", 400],
            ["inbox", "<b>mail.send_draft</b>(to: Sofia)" + P.w, 600],
            ["ok", "Sent. Written to the audit log in your cloud.", 400]
          ],
          reply: "✅ Sent to Sofia. Draft 2 (CFO) is still waiting for you in Outlook drafts."
        },
        edit: { steps: [["brain", "Waiting for your edit instructions.", 300]], reply: "Sure. Tell me what to change, for example “shorter” or “offer 14:00 instead”. Text or voice is fine." },
        discard: { steps: [["ok", "Draft deleted. Nothing was sent.", 300]], reply: "Discarded. Nothing was sent." }
      }
    },

    odoo: {
      me: "What's waiting on me in Odoo?", time: "07:06",
      steps: [
        ["brain", "<b>Route</b> → Odoo agent.", 600],
        ["odoo", "<b>search_approvals</b>(approver = you, state = to approve)" + P.r, 700],
        ["odoo", "<b>read_tasks</b>(assigned = you, open)" + P.r, 600],
        ["odoo", "<b>Sort</b> by age and by who is blocked.", 500]
      ],
      reply:
        '<span class="h">📋 4 waiting on you</span>' +
        '<div class="row"><span>PO/2026/0412 · €48,200 · IT refresh</span><span class="late">6 days</span></div>' +
        '<div class="row"><span>Expense · Lagos site visit · €3,140</span><span>3 days</span></div>' +
        '<div class="row"><span>Task · Sign off IC memo, Baobab</span><span>due today</span></div>' +
        '<div class="row"><span>Leave request · M. Diallo</span><span>1 day</span></div>' +
        "<br>Finance is blocked on the PO. I can't change records (read-only), but I can remind the owners.",
      kb: [{ t: "🔔 Remind owners", a: "remind" }, { t: "Not now", a: "skip" }],
      actions: {
        remind: {
          steps: [
            ["gate", "<b>Approved</b> by you. 2 reminders." , 400],
            ["inbox", "<b>mail.send</b> × 2 (Finance, PMO)" + P.w, 600],
            ["ok", "Sent and logged.", 300]
          ],
          reply: "🔔 Reminders sent to Finance and the PMO. I'll check again at 14:00."
        },
        skip: { steps: [["ok", "No action.", 300]], reply: "OK. I'll include them in tomorrow's brief." }
      }
    },

    meeting: {
      me: "Book 45 min with the Abu Dhabi team this week", time: "07:08",
      steps: [
        ["brain", "<b>Route</b> → Inbox &amp; Calendar agent.", 600],
        ["inbox", "<b>calendar.get_schedule</b>(you + 4 people, Wed–Fri)" + P.r, 800],
        ["inbox", "<b>Time zones:</b> Lisbon GMT · Abu Dhabi GMT+4. Your focus blocks are protected.", 700],
        ["inbox", "3 slots free for all 5 people.", 400],
        ["gate", "<b>Stop.</b> Sending an invite is a write." + P.a, 400]
      ],
      reply:
        "3 slots that work for all 5:" +
        '<div class="row"><span>Wed 23 · 10:00 Lisbon</span><span>14:00 AD</span></div>' +
        '<div class="row"><span>Thu 24 · 11:30 Lisbon</span><span>15:30 AD</span></div>' +
        '<div class="row"><span>Thu 24 · 14:00 Lisbon</span><span>18:00 AD</span></div>' +
        "Which one should I send?",
      kb: [{ t: "Wed 10:00", a: "book" }, { t: "Thu 11:30", a: "book" }, { t: "Thu 14:00", a: "book" }],
      actions: {
        book: {
          steps: [
            ["gate", "<b>Approved</b> by you.", 400],
            ["inbox", "<b>calendar.create_event</b>(45 min, Teams link, 5 people)" + P.w, 700],
            ["ok", "Invite sent and logged.", 300]
          ],
          reply: "📅 Done. Invite sent to 5 people with a Teams link. I'll add prep notes to your brief that morning."
        }
      }
    },

    voice: {
      voice: "0:14", time: "07:10",
      steps: [
        ["io", "<b>Voice note</b> 0:14 received → speech to text.", 800],
        ["brain", "<b>Heard:</b> “Remind me to call Kwame about Accra after the IC call, and push the LP lunch to 13:30.”", 900],
        ["brain", "<b>Plan:</b> 2 tasks → Follow-up agent + Calendar agent.", 500],
        ["follow", "<b>tracker.add</b>(call Kwame, after 10:15)", 500],
        ["inbox", "<b>calendar.find_event</b>(“Lunch with LP”)" + P.r, 500],
        ["gate", "<b>Stop.</b> Moving a meeting notifies a guest." + P.a, 400]
      ],
      reply:
        "Got it 🎙️<br>1. ✅ Reminder set: call Kwame about Accra at 10:15, after the IC call.<br>" +
        "2. Move <b>Lunch with LP</b> from 13:00 to 13:30 and tell the guest?",
      kb: [{ t: "✅ Approve", a: "move" }, { t: "❌ Leave it", a: "skip" }],
      actions: {
        move: {
          steps: [
            ["gate", "<b>Approved</b> by you.", 400],
            ["inbox", "<b>calendar.update_event</b>(13:30) + note to guest" + P.w, 700],
            ["ok", "Updated and logged.", 300]
          ],
          reply: "📅 Lunch moved to 13:30. Guest notified."
        },
        skip: { steps: [["ok", "No change.", 300]], reply: "OK, lunch stays at 13:00." }
      }
    },

    follow: {
      me: "Who owes me what?", time: "07:12",
      steps: [
        ["brain", "<b>Route</b> → Follow-up agent.", 600],
        ["follow", "<b>tracker.list</b>(open)" + P.r, 600],
        ["follow", "<b>mail.search</b>(sent, promises like “I'll send…”)" + P.r, 700],
        ["follow", "<b>mail.create_draft</b>(chaser to Amara)" + P.d, 600],
        ["gate", "Chaser ready. Waiting for you." + P.a, 400]
      ],
      reply:
        '<span class="h">Owed to you</span>' +
        '<div class="row"><span>Amara · Baobab deck</span><span class="late">2 days late</span></div>' +
        '<div class="row"><span>Kwame · Accra financials</span><span>due today</span></div>' +
        '<div class="row"><span>Counsel · NDA mark-up</span><span>Thu</span></div>' +
        '<span class="h">You owe</span>' +
        "• IC memo comments to Yusuf (today)<br>• Call back the LP (this week)" +
        '<span class="q">Hi Amara, just checking on the Baobab deck. Could you send it by end of day? Thanks.</span>',
      kb: [{ t: "✅ Send chaser", a: "chase" }, { t: "Not now", a: "skip" }],
      actions: {
        chase: {
          steps: [
            ["gate", "<b>Approved</b> by you.", 400],
            ["inbox", "<b>mail.send_draft</b>(to: Amara)" + P.w, 600],
            ["follow", "<b>tracker.update</b>(chased today, check again tomorrow)", 400],
            ["ok", "Sent and logged.", 300]
          ],
          reply: "✅ Chaser sent to Amara. I'll check tomorrow morning and tell you in the brief."
        },
        skip: { steps: [["ok", "No action.", 300]], reply: "OK. I'll keep tracking it." }
      }
    },

    research: {
      me: "Research Kesho Logistics before Thursday's call", time: "07:14",
      steps: [
        ["brain", "<b>Route</b> → Briefing &amp; Research agent.", 600],
        ["brief", "<b>web_search</b> × 4 (company, founders, news, filings)" + P.r, 900],
        ["brief", "<b>web_fetch</b> × 6 sources, cross-checked", 800],
        ["brief", "<b>Write</b> one-page note with sources.", 600]
      ],
      reply:
        '<span class="h">🔎 Kesho Logistics · one-pager</span>' +
        "• Cold-chain logistics, Nairobi + Kampala<br>• Founded 2019, about 180 staff<br>" +
        "• Raised a Series A in 2025<br>• Recent news: new Mombasa warehouse<br>" +
        "• Questions for Thursday: margins per route, fleet ownership, FX exposure<br>" +
        '<span class="src">6 sources attached · sample company for this demo</span>',
      kb: [{ t: "📎 Add to Thursday's prep", a: "save" }],
      actions: {
        save: {
          steps: [["brief", "<b>notes.attach</b>(Thursday 11:30 meeting)", 400], ["ok", "Saved to your memory store.", 300]],
          reply: "📎 Added to Thursday's meeting prep. You'll see it in that morning's brief."
        }
      }
    }
  };

  function setBusy(on, key) {
    busy = on;
    chips.forEach(function (c) {
      c.disabled = on;
      c.classList.toggle("is-on", !!key && c.getAttribute("data-s") === key);
    });
  }

  async function runSteps(steps, id) {
    for (var i = 0; i < steps.length; i++) {
      await wait(steps[i][2] || 500);
      if (id !== run) return false;
      addTrace(steps[i][0], steps[i][1]);
    }
    return true;
  }

  function keyboard(sc, key, id) {
    if (!sc.kb) return;
    var kb = document.createElement("div");
    kb.className = "kb";
    sc.kb.forEach(function (b) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = b.t;
      btn.addEventListener("click", function () {
        if (busy || id !== run) return;
        Array.prototype.forEach.call(kb.querySelectorAll("button"), function (x) { x.disabled = true; });
        btn.classList.add("ok");
        if (b.go) play(b.go);
        else doAction(sc, key, b.a);
      });
      kb.appendChild(btn);
    });
    chat.appendChild(kb);
    scrollDown(chat);
  }

  async function doAction(sc, key, a) {
    var act = sc.actions && sc.actions[a];
    if (!act) return;
    var id = run;
    setBusy(true, key);
    var ok = await runSteps(act.steps, id);
    if (!ok) return;
    await typing(chat, status, 700);
    if (id !== run) return;
    bubble(chat, "bot", act.reply, sc.time);
    setBusy(false);
  }

  async function play(key) {
    var sc = S[key];
    if (!sc || busy) return;
    var id = run;
    setBusy(true, key);
    var sys = chat.querySelector(".sys");
    if (sys) sys.remove();
    if (trace.children.length && !trace.querySelector(".trace__empty")) addTrace("io", "<b>New message</b>");

    if (sc.voice) voiceBubble(chat, sc.voice, sc.time);
    else bubble(chat, "me", sc.me, sc.time);
    if (status) status.textContent = "thinking…";

    var ok = await runSteps(sc.steps, id);
    if (!ok) return;
    await typing(chat, status, 700);
    if (id !== run) return;
    bubble(chat, "bot", sc.reply, sc.time);
    keyboard(sc, key, id);
    setBusy(false);
  }

  chips.forEach(function (c) {
    c.addEventListener("click", function () { play(c.getAttribute("data-s")); });
  });

  if (resetBtn) resetBtn.addEventListener("click", function () {
    run++;
    busy = false;
    chat.innerHTML = '<div class="sys">Pick a message below to start ↓</div>';
    trace.innerHTML = '<li class="trace__empty">Agent activity will appear here as it runs.</li>';
    if (status) status.textContent = "online";
    setBusy(false);
  });
})();
