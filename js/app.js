/* ===== хелпери ===== */
const $ = (s) => document.querySelector(s);
const T = (t, c = "") => `<span class="tag ${c}">${t}</span>`;
const P = (h, i = 0, c = "") =>
  `<div class="pop ${c}" style="--i:${i}">${h}</div>`;
const C = (h, c = "") => `<div class="card ${c}">${h}</div>`;
const sm = (t) => `<div class="small">${t}</div>`;
const tp = (t, c = "") => `<div class="top pop">${T(t, c)}</div>`;
const ST = (k, h) => `<div class="st" data-s="${k}">${h}</div>`;
const ANS = (l, a) => ST(1, C(`${sm(l)}<h2 class="q">${a}</h2>`, "ans"));
const rn = (n, cls, name, lc, shk) =>
  P(`<div class="num ${cls} ${shk ? "shk" : ""}"><span>${n}</span></div>`, 0) +
  P(`<div class="lab" style="background:${lc}">РАУНД ${n}</div>`, 2) +
  P(`<span class="tag n" style="font-size:3vmin">${name}</span>`, 3);
const R = (n, cls, name, lc, note, shk) => ({
  auto: 1,
  snd: "questions",
  note,
  h: rn(n, cls, name, lc, shk),
});
const K_HELP =
  "<br><b>Табло:</b> 1 / 2 — +1 дівчатам / хлопцям, Shift+1 / Shift+2 — мінус. <b>Z</b> — скасувати останню дію на слайді (де є).";

/* ===== рахунок + SFX ===== */
const sc = [0, 0];
function score(i, d, silent = false) {
  const before = sc[i];
  sc[i] = Math.max(0, sc[i] + d);
  const real = sc[i] - before; // фактична зміна (рахунок не опускається нижче 0)
  if (!real) return 0;
  const p = $("#p" + i);
  $("#v" + i).textContent = sc[i];
  p.classList.remove("pu");
  void p.offsetWidth;
  p.classList.add("pu");
  const f = document.createElement("i");
  f.className = "fl";
  f.textContent = (real > 0 ? "+" : "") + real;
  f.style.color = real > 0 ? "#16A34A" : "#EF4444";
  p.appendChild(f);
  setTimeout(() => f.remove(), 1400);
  if (!silent) {
    real > 0 ? sfxWin() : sfxLose();
  }
  if (S[cur] && S[cur].fin) finalTxt();
  return real;
}
function finalTxt() {
  const [a, b] = sc;
  $("#wn").textContent =
    a > b
      ? "ПЕРЕМОГЛИ ДІВЧАТА! 👧"
      : b > a
      ? "ПЕРЕМОГЛИ ХЛОПЦІ! 👦"
      : "НІЧИЯ! 🤝";
  $("#ws").textContent = `👧 ${a} : ${b} 👦`;
}
function shake() {
  const s = $("#stage");
  s.classList.remove("shake");
  void s.offsetWidth;
  s.classList.add("shake");
}
function flash() {
  const f = $("#flash");
  f.classList.remove("go");
  void f.offsetWidth;
  f.classList.add("go");
}

/* ===== СЛАЙДИ ===== */
const S = [];
S.push({
  dark: 1,
  fx: "burst",
  snd: "intro",
  note: "→ щоб почати. H — підказки, M — звук, F — повний екран." + K_HELP,
  h: `<div class="hero">
 ${P(
   C(`<div class="who"><div class="em">👧</div>${T("ДІВЧАТА")}</div>`, "p"),
   1
 )}
 <div class="stack">${P(
   `<span class="tag n">✨ ВЕЛИКА ШКІЛЬНА ГРА ✨</span>`,
   0
 )}${P(
    `<div class="blk a"><span class="glitch" data-t="ХТО">ХТО</span></div>`,
    2
  )}${P(
    `<div class="blk c"><span class="glitch" data-t="ЗВЕРХУ">ЗВЕРХУ</span></div>`,
    3
  )}${P(`<div class="qm">?</div>`, 4)}</div>
 ${P(
   C(`<div class="who p2"><div class="em">👦</div>${T("ХЛОПЦІ", "b")}</div>`),
   1
 )}
</div>${P(
    `<span class="tag n" style="font-size:2.4vmin">⚡ ШКІЛЬНИЙ БАТЛ • 7 РАУНДІВ ДРАЙВУ ⚡</span>`,
    5
  )}<div class="hint pop" style="--i:6">натисни → щоб почати</div>`,
});

S.push({
  note: "Коротко поясни правила." + K_HELP,
  h:
    tp("ПРАВИЛА ШКІЛЬНОГО БАТЛУ", "n") +
    `<div class="row">
 ${P(
   C(
     `<div style="font-size:7vmin">🏆</div><h2 class="q bl">7 РАУНДІВ</h2><p class="hint">Сім динамічних випробувань поспіль.</p>`
   ),
   0
 )}
 ${P(
   C(
     `<div style="font-size:7vmin">⭐</div><h2 class="q pk">БАЛИ ЗА ПЕРЕМОГУ</h2><p class="hint">Кожен виграний раунд приносить очки.</p>`,
     "p"
   ),
   1
 )}
 ${P(
   C(
     `<div style="font-size:7vmin">🎰</div><h2 class="q bl">ФІНАЛ — ВА-БАНК</h2><p class="hint">У фіналі можна поставити свої бали!</p>`
   ),
   2
 )}</div>`,
});
/* --- Раунд 1: Емодзі-шифр (Фразеологізми) --- */
S.push(
  R(
    1,
    'pk2',
    'ЕМОДЗІ-ШИФР: ФРАЗЕОЛОГІЗМИ',
    'var(--blue)',
    'Команди по черзі розшифровують фразеологізми. Раунд з 7 ребусів.' + K_HELP,
    1
  )
);
EM.forEach(([e, a, d], i) =>
  S.push({
    note: `<b>Фразеологізм:</b> ${a} (${d})<br>→ відкриває відповідь.` + K_HELP,
    h:
      tp(`РАУНД 1: ФРАЗЕОЛОГІЗМИ · ${i + 1}/${EM.length}`, 'b') +
      `<div class="emr">${e
        .map(
          (x, j) =>
            `<span class="pop" style="--i:${j}"><i style="animation-delay:${
              -j * 0.5
            }s">${x}</i></span>`
        )
        .join('')}</div>` +
      ST(1, C(`${sm('Фразеологізм')}<h2 class="q">${a}</h2><p class="hint">${d}</p>`, 'ans')),
  })
);

/* --- Раунд 2: Закінчи фразу вчителя --- */
let twT;
function typeIt(el) {
  clearInterval(twT);
  const t = el.dataset.text;
  el.textContent = '';
  let i = 0;
  twT = setInterval(() => {
    el.textContent = t.slice(0, ++i);
    if (i >= t.length) clearInterval(twT);
  }, 45);
}
S.push(
  R(
    2,
    'bl2',
    'ЗАКІНЧИ ФРАЗУ ВЧИТЕЛЯ',
    'var(--pink)',
    'Команди придумують продовження фрази. Найсмішніше — бал.' + K_HELP
  )
);
PH.forEach(([p, a], i) =>
  S.push({
    note: `<b>Оригінал:</b> ${a}<br>→ показує оригінал. Смішніша команда отримує бал.` + K_HELP,
    enter(s) {
      typeIt(s.el.querySelector('.tw'));
    },
    leave() {
      clearInterval(twT);
    },
    h:
      tp(`РАУНД 2: ФРАЗА ВЧИТЕЛЯ · ${i + 1}/${PH.length}`, 'n') +
      P(C(`${sm('Закінчи фразу')}<h2 class="q tw" data-text="${p}"></h2>`), 0) +
      ANS('Оригінал', a),
  })
);
/* --- Раунд 3: Музика навпаки --- */
S.push(
  R(
    3,
    "pk2",
    "МУЗИКА НАВПАКИ",
    "var(--blue)",
    "Трек грає в реверсі. Команди вгадують пісню." + K_HELP
  )
);
TR.forEach((t, i) =>
  S.push({
    note:
      `<b>Трек:</b> ${t.t}<br>→ вмикає трек як слід і показує відповідь. Бал — 1 / 2.` +
      K_HELP,
    enter(s) {
      playBuf(t.k, { rev: 1, loop: 1 });
      s.el.querySelector(".vinyl").classList.remove("fwdp");
    },
    onStep(k, s) {
      if (k >= 1) {
        playBuf(t.k, {});
        s.el.querySelector(".vinyl").classList.add("fwdp");
        boom();
      }
    },
    h:
      tp(`РАУНД 3: МУЗИКА НАВПАКИ · ${i + 1}/${TR.length}`, "") +
      P(`<div class="vinyl"><b>🎵</b></div>`, 0) +
      P(T("🎧 ТРЕК ГРАЄ НАВПАКИ", "r"), 1) +
      ST(
        1,
        C(
          `${sm("Це був трек")}<h2 class="q">${t.t}</h2><p class="hint">${
            t.a
          }</p>`,
          "ans"
        )
      ),
  })
);

/* --- Раунд 4: Бліц-дуель: 5 секунд --- */
let bzInt = null,
  bzLeft = 50,
  bzDone = false;
function stopBz() {
  clearInterval(bzInt);
  bzInt = null;
}
function bzAward(s, teamIdx, winTeam) {
  if (bzDone) return;
  bzDone = true;
  stopBz();
  const target = winTeam === teamIdx ? teamIdx : 1 - teamIdx;
  const a = score(target, 1);
  s._bz = { target, a };
  const st = s.el.querySelector(".bz-st");
  st.innerHTML =
    winTeam === teamIdx
      ? `✅ ВСТИГЛИ! +1 бал ${teamIdx === 0 ? "👧 Дівчатам" : "👦 Хлопцям"}`
      : `💥 ЧАС ВИЙШОВ! +1 бал ${target === 0 ? "👧 Дівчатам" : "👦 Хлопцям"}`;
  st.style.background = winTeam === teamIdx ? "var(--green)" : "var(--red)";
}
S.push(
  R(
    4,
    "bl2",
    "БЛІЦ-ДУЕЛЬ: 5 СЕКУНД",
    "var(--pink)",
    "Жорсткий таймер 5 секунд! Не встиг назвати 3 варіанти — бал суперникам." +
      K_HELP,
    1
  )
);
BLITZ.forEach((b, i) => {
  const who =
    b.team === 0 ? "👧 ВІДПОВІДАЮТЬ ДІВЧАТА" : "👦 ВІДПОВІДАЮТЬ ХЛОПЦІ";
  const tagCls = b.team === 0 ? "" : "b";
  S.push({
    note:
      `<b>Пробіл / Enter</b> — старт 5 секунд!<br><b>Y</b> — встигли (+1 ${
        b.team === 0 ? "дівчатам" : "хлопцям"
      }), <b>N</b> — не встигли (+1 суперникам).` + K_HELP,
    k: {
      KeyY: (s) => bzAward(s, b.team, b.team),
      KeyN: (s) => bzAward(s, b.team, 1 - b.team),
    },
    enter(s) {
      stopBz();
      bzLeft = 50;
      bzDone = false;
      const num = s.el.querySelector(".blitz-num"),
        fill = s.el.querySelector(".blitz-fill"),
        st = s.el.querySelector(".bz-st");
      num.textContent = "5.0";
      num.classList.remove("urg");
      fill.style.width = "100%";
      st.textContent = "Натисни ПРОБІЛ для старту 5 сек!";
      st.style.background = "var(--navy)";
    },
    leave() {
      stopBz();
    },
    undo(s) {
      if (!bzDone || !s._bz) return;
      score(s._bz.target, -s._bz.a, true);
      s._bz = null;
      s.enter(s);
    },
    act(s) {
      if (bzInt || bzDone) return;
      const num = s.el.querySelector(".blitz-num"),
        fill = s.el.querySelector(".blitz-fill"),
        st = s.el.querySelector(".bz-st");
      st.textContent = "🔥 ЧАС ПІШОВ! НАЗИВАЙ 3 РЕЧІ!";
      tick(2);
      bzInt = setInterval(() => {
        bzLeft--;
        const sec = (bzLeft / 10).toFixed(1);
        num.textContent = sec;
        fill.style.width = bzLeft * 2 + "%";
        if (bzLeft <= 20) num.classList.add("urg");
        if (bzLeft % 5 === 0 && bzLeft > 0) tick(bzLeft <= 20 ? 2 : 0);
        if (bzLeft <= 0) {
          stopBz();
          shake();
          flash();
          alarm();
          st.textContent =
            "⏰ СТОП! ЧАС ВИЙШОВ! (Натисни N щоб віддати бал суперникам)";
          st.style.background = "var(--red)";
        }
      }, 100);
    },
    h:
      tp(`РАУНД 4: 5 СЕКУНД · ${i + 1}/${BLITZ.length}`, "n") +
      P(T(who, tagCls), 0) +
      P(C(`<h2 class="q">${b.q}</h2>`, b.team === 0 ? "p" : ""), 1) +
      P(
        `<div class="blitz-box"><div class="blitz-num">5.0</div><div class="blitz-bar"><div class="blitz-fill"></div></div><span class="tag n bz-st" style="font-size:2.4vmin">Натисни ПРОБІЛ для старту 5 сек!</span></div>`,
        2
      ),
  });
});

/* --- Раунд 5: Хто я? (90 секунд) --- */
const WHO_AM_I = [
  {
    team: 0,
    name: "ВЕНЗДЕЙ АДДАМС",
    src: "images/wed.webp",
    emoji: "🖤",
    hint: "Школярка з косичками, любить чорний колір та похмурі загадки",
  },
  {
    team: 1,
    name: "ШРЕК",
    src: "images/shrek.png",
    emoji: "🟢",
    hint: "Зелений велетень із болота, найкращий друг Віслюка",
  },
];

let whoDone = false;
function whoAward(s, teamIdx, ok) {
  if (whoDone) return;
  whoDone = true;
  clearInterval(tInt);
  tInt = null;
  const st = s.el.querySelector(".who-st");
  if (ok) {
    const a = score(teamIdx, 1);
    s._who = { teamIdx, a };
    boom(2);
    st.innerHTML = `✅ ВГАДАЛИ! +1 бал ${teamIdx === 0 ? "👧 Дівчатам" : "👦 Хлопцям"}`;
    st.style.background = "var(--green)";
  } else {
    s._who = null;
    shake();
    flash();
    alarm();
    st.innerHTML = "⏰ НЕ ВГАДАЛИ! 0 балів";
    st.style.background = "var(--red)";
  }
}

S.push(
  R(
    5,
    "pk2",
    "ХТО Я?",
    "var(--blue)",
    "Один гравець виходить спиною до екрана і за 90 секунд вгадує свого персонажа питаннями «Так / Ні»." +
      K_HELP,
    1
  )
);

WHO_AM_I.forEach((w, i) => {
  const who = w.team === 0 ? "👧 ВГАДУЮТЬ ДІВЧАТА" : "👦 ВГАДУЮТЬ ХЛОПЦІ";
  const tagCls = w.team === 0 ? "" : "b";
  S.push({
    t: 90,
    note:
      `<b>Персонаж:</b> ${w.name} (${w.hint})<br>1. Гравець стає спиною до екрана → натисни <b>→</b> або <b>Enter</b>, щоб відкрити фото.<br>2. <b>Пробіл</b> — старт таймера 90 сек.<br>3. <b>Y</b> — вгадав (+1 бал), <b>N</b> — не вгадав, <b>Z</b> — скасувати.` +
      K_HELP,
    k: {
      KeyY: (s) => whoAward(s, w.team, true),
      KeyN: (s) => whoAward(s, w.team, false),
    },
    enter(s) {
      whoDone = false;
      s._who = null;
      const card = s.el.querySelector(".who-card");
      card.classList.remove("open");
      const st = s.el.querySelector(".who-st");
      st.textContent = "Учень спиною до екрана? Натисни → щоб відкрити фото!";
      st.style.background = "var(--navy)";
    },
    onStep(k, s) {
      const card = s.el.querySelector(".who-card");
      const st = s.el.querySelector(".who-st");
      if (k >= 1) {
        card.classList.add("open");
        if (!whoDone) {
          st.textContent = "🎙️ Задавай питання «Так / Ні»! (Пробіл — таймер 90 с)";
        }
      } else {
        card.classList.remove("open");
      }
    },
    undo(s) {
      if (!whoDone) return;
      if (s._who) score(s._who.teamIdx, -s._who.a, true);
      whoDone = false;
      s._who = null;
      const st = s.el.querySelector(".who-st");
      st.textContent = "🎙️ Задавай питання «Так / Ні»! (Пробіл — таймер 90 с)";
      st.style.background = "var(--navy)";
    },
    h:
      tp(`РАУНД 5: ХТО Я? · ${i + 1}/${WHO_AM_I.length}`, "b") +
      P(T(who, tagCls), 0) +
      P(
        `<div class="who-card ${tagCls}">
          <div class="who-shield">
            <div style="font-size:9vmin">🙈</div>
            <span>УЧЕНЬ СПИНОЮ ДО ЕКРАНА?<br>НАТИСНИ <b>→</b> ЩОБ ВІДКРИТИ</span>
          </div>
          <img src="${w.src}" alt="${w.name}" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'">
          <div class="who-fallback" style="display:none">${w.emoji}</div>
          <div class="who-name">${w.name}</div>
        </div>`,
        1
      ) +
      `<div class="st" data-s="1"></div>` +
      P(
        `<span class="tag n who-st" style="font-size:2.3vmin">Учень спиною до екрана? Натисни → щоб відкрити фото!</span>`,
        2
      ),
  });
});
/* --- Раунд 6: Заморозь! (з міксом треків) --- */
const fz = { st: "idle", raf: 0, h: [], trk: 0 };
const fzTracks = ["song1", "song2", "song3", "intro"];
function eqDraw(cv, frozen, t = 0) {
  cv.width = 1000;
  cv.height = 340;
  const x = cv.getContext("2d"),
    d = new Uint8Array(64);
  if (an && !frozen) an.getByteFrequencyData(d);
  for (let i = 0; i < 40; i++) {
    let v = frozen
      ? fz.h[i]
      : fz.st === "dance"
      ? (d[i + 2] || 0) / 255
      : 0.12 + 0.08 * Math.sin(t / 300 + i);
    fz.h[i] = v;
    const h = Math.max(8, v * 330);
    x.fillStyle = frozen ? "#D8F3FF" : i % 2 ? "#E879F9" : "#38BDF8";
    x.fillRect(i * 25 + 2, 340 - h, 20, h);
  }
}
function fzLoop(s) {
  if (fz.st !== "stop")
    eqDraw(s.el.querySelector("canvas"), 0, performance.now());
  fz.raf = requestAnimationFrame(() => fzLoop(s));
}
const fzStat = (s, t) => (s.el.querySelector(".fzs").textContent = t);
S.push(
  R(
    6,
    "bl2",
    "ЗАМОРОЗЬ!",
    "var(--pink)",
    "Усі танцюють, поки грає музика. Тільки-но СТОП — завмирають." + K_HELP
  )
);
S.push({
  note:
    "<b>Пробіл / Enter:</b> музика → СТОП → музика (треки чергуються!). Хто ворухнувся — вибуває. Бал команді, де лишилось більше гравців: 1 / 2." +
    K_HELP,
  enter(s) {
    fz.st = "idle";
    fz.trk = 0;
    s.el.classList.remove("frozen");
    fzStat(s, "Танцюй, поки грає музика. Щойно СТОП — завмри!");
    fzLoop(s);
  },
  leave() {
    cancelAnimationFrame(fz.raf);
  },
  act(s) {
    const cv = s.el.querySelector("canvas");
    if (fz.st === "dance") {
      fz.st = "stop";
      stopBuf();
      eqDraw(cv, 1);
      s.el.classList.add("frozen");
      shake();
      flash();
      boom();
      beep(180, 0.5);
      fzStat(s, "❄️ СТОП! ЗАМРИ! ❄️");
    } else {
      fz.st = "dance";
      s.el.classList.remove("frozen");
      const tk = fzTracks[fz.trk % fzTracks.length];
      fz.trk++;
      playBuf(tk, { loop: 1 });
      fzStat(s, "💃 ТАНЦЮЄМО! 🕺");
    }
  },
  h:
    tp("РАУНД 6: ЗАМОРОЗЬ!", "n") +
    P('<h1 class="word">ТАНЦЮЙ!</h1>', 0) +
    P('<div class="eqw"><canvas></canvas></div>', 1) +
    P(C('<h2 class="q fzs"></h2>'), 2) +
    '<div class="frost"></div>',
});
/* --- Раунд 7 (Фінал): Ва-банк · ставки → колесо → влучи у % --- */
const TEAM = [
  { n: "Дівчата", e: "👧", cls: "p", acc: "pk", tag: "" },
  { n: "Хлопці", e: "👦", cls: "b", acc: "bl", tag: "b" },
];
let bets = [1, 1],
  mults = [1, 1],
  shields = [0, 0],
  spun = [0, 0],
  wrot = [0, 0],
  spinning = 0,
  hideBets = false;
const maxBet = (i) => Math.max(3, Math.floor(sc[i] * FIN.cap));
const ptsWord = (n) => {
  const a = Math.abs(n),
    m10 = a % 10,
    m100 = a % 100;
  if (m10 === 1 && m100 !== 11) return "бал";
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return "бали";
  return "балів";
};
const rb = () => {
  [0, 1].forEach((i) => {
    $("#b" + i).textContent = bets[i];
    $("#bm" + i).textContent = "макс. ставка: " + maxBet(i);
  });
};
const bet = (i, d) => {
  bets[i] = Math.max(1, Math.min(maxBet(i), bets[i] + d));
  rb();
};
const setHide = (v) => {
  hideBets = v;
  const r = $("#bet-row");
  if (r) r.classList.toggle("hidden-bet", v);
};
const toggleHide = () => setHide(!hideBets);
const NOFOCUS = 'tabindex="-1" onmousedown="event.preventDefault()"';
const BB = (i, d, t, c = "") =>
  `<button class="bb ${c}" ${NOFOCUS} onclick="bet(${i},${d})">${t}</button>`;
const bcard = (i, who, cls) =>
  P(
    C(
      `<div class="small">${who} ставлять</div><div class="bctl">${BB(i, -1, "−")}<div class="bn" id="b${i}">1</div>${BB(i, 1, "+")}</div>${BB(i, 99, "МАКС 🔥", "all")}<div class="hint" id="bm${i}"></div>`,
      cls + " bet"
    ),
    i + 1
  );

function drawWheel(cv) {
  const x = cv.getContext("2d"),
    n = WS.length,
    a = 360 / n;
  WS.forEach((w, i) => {
    const a0 = ((i * a - 90) * Math.PI) / 180,
      a1 = (((i + 1) * a - 90) * Math.PI) / 180;
    x.beginPath();
    x.moveTo(300, 300);
    x.arc(300, 300, 300, a0, a1);
    x.fillStyle = w[2];
    x.fill();
    x.strokeStyle = "#fff";
    x.lineWidth = 6;
    x.stroke();
    x.save();
    x.translate(300, 300);
    x.rotate(((i * a + a / 2) * Math.PI) / 180);
    x.fillStyle = w[3] ? "#fff" : "#0B1736";
    x.font = "900 40px Montserrat,Arial";
    x.textAlign = "center";
    x.fillText(w[0], 0, -205);
    x.restore();
  });
  x.beginPath();
  x.arc(300, 300, 34, 0, 7);
  x.fillStyle = "#0B1736";
  x.fill();
}
function spin(s, t) {
  if (spinning || spun[t]) return;
  spinning = 1;
  const n = WS.length,
    a = 360 / n,
    i = (Math.random() * n) | 0,
    tg = (360 - (i * a + a / 2)) % 360;
  wrot[t] += 360 * 6 + ((tg - (wrot[t] % 360) + 360) % 360);
  s.el.querySelector("canvas").style.transform = `rotate(${wrot[t]}deg)`;
  for (let j = 0; j < 22; j++)
    setTimeout(() => tick(j % 2 ? 0 : 1), j * j * 14 + 150);
  setTimeout(() => {
    spinning = 0;
    spun[t] = 1;
    mults[t] = WS[i][1];
    shields[t] = WS[i][3];
    showWheel(t);
    boom(2);
    shake();
  }, 6300);
}
function showWheel(t) {
  $("#wb" + t).textContent = `Ваша ставка: ${bets[t]} ${ptsWord(bets[t])}`;
  $("#wres" + t).innerHTML = spun[t]
    ? `🔥 Випало: <b>×${mults[t]}</b>${shields[t] ? " + 🛡️ ЩИТ" : ""}`
    : "Крутимо колесо?";
}

/* --- шкала «влучи у %» --- */
const G = { g: 50, done: 0, u: null, tm: 0 };
const TICKS = Array.from(
  { length: 11 },
  (_, i) => `<i style="left:${i * 10}%"><b>${i * 10}</b></i>`
).join("");
const gaugeHTML = (t) =>
  `<div class="gauge gt${t}"><div class="g-pin guess"><span class="g-val">50%</span><em>📍</em></div><div class="g-track"><div class="g-fill"></div><div class="g-near"></div><div class="g-hit"></div></div><div class="g-ticks">${TICKS}</div><div class="g-pin real"><em>🎯</em><span class="g-val">?</span></div></div>`;
function setGuessUI(s) {
  const p = s.el.querySelector(".guess");
  p.style.left = G.g + "%";
  p.querySelector(".g-val").textContent = G.g + "%";
}
function setGuess(s, v) {
  if (G.done) return;
  G.g = Math.max(0, Math.min(100, Math.round(v)));
  setGuessUI(s);
}
function resetQ(s, f, t) {
  clearTimeout(G.tm);
  G.g = 50;
  G.done = 0;
  G.u = null;
  const gau = s.el.querySelector(".gauge"),
    real = gau.querySelector(".real"),
    fill = gau.querySelector(".g-fill");
  gau.classList.remove("rv", "rv0");
  real.style.transition = "none";
  fill.style.transition = "none";
  real.style.left = "0%";
  fill.style.width = "0%";
  void real.offsetWidth;
  real.style.transition = "";
  fill.style.transition = "";
  real.querySelector(".g-val").textContent = "?";
  const lo = Math.max(0, f.ans - FIN.hit),
    hi = Math.min(100, f.ans + FIN.hit),
    nl = Math.max(0, f.ans - FIN.near),
    nh = Math.min(100, f.ans + FIN.near),
    hit = gau.querySelector(".g-hit"),
    near = gau.querySelector(".g-near");
  hit.style.left = lo + "%";
  hit.style.width = hi - lo + "%";
  near.style.left = nl + "%";
  near.style.width = nh - nl + "%";
  setGuessUI(s);
  const r = s.el.querySelector(".sg-res");
  r.style.background = "var(--navy)";
  r.innerHTML = "Поставте прапорець 📍 на свою відповідь!";
  s.el.querySelector(".fi").textContent = `Ставка: ${bets[t]} · Множник: ×${mults[t]}${shields[t] ? " · 🛡️ ЩИТ" : ""}`;
}
function judge(t, diff) {
  if (diff <= FIN.hit) {
    const bull = diff <= FIN.bull;
    return { k: "hit", bull, d: bets[t] * mults[t] + (bull ? FIN.bullBonus : 0) };
  }
  if (diff <= FIN.near) return { k: "near", d: 0 };
  return { k: "miss", d: shields[t] ? 0 : -Math.ceil(bets[t] / 2) };
}
function revealQ(s, f, t) {
  if (G.done) return;
  G.done = 1;
  const gau = s.el.querySelector(".gauge"),
    real = gau.querySelector(".real"),
    fill = gau.querySelector(".g-fill"),
    diff = Math.abs(G.g - f.ans),
    j = judge(t, diff);
  gau.classList.add("rv0");
  real.querySelector(".g-val").textContent = f.ans + "%";
  void real.offsetWidth;
  real.style.left = f.ans + "%";
  fill.style.width = f.ans + "%";
  for (let k = 0; k < 16; k++) setTimeout(() => tick(k % 2 ? 0 : 1), k * k * 8);
  G.tm = setTimeout(() => {
    gau.classList.add("rv");
    const a = score(t, j.d);
    G.u = { t, a };
    const r = s.el.querySelector(".sg-res"),
      fact = `<br><span style="font-size:2vmin;opacity:.9;font-weight:600">${f.fact}</span>`;
    if (j.k === "hit") {
      r.style.background = "var(--green)";
      r.innerHTML = `${j.bull ? "🎯 В ЯБЛУЧКО! Ідеально!" : "🔥 ВЛУЧИЛИ!"} Забираєте <b>+${j.d} ${ptsWord(j.d)}</b>!${fact}`;
      boom(j.bull ? 3 : 2);
    } else if (j.k === "near") {
      r.style.background = "#B45309";
      r.innerHTML = `😮 МАЙЖЕ! Ставка лишається при вас — <b>нічого не втратили</b>.${fact}`;
    } else if (shields[t]) {
      r.style.background = "#0F766E";
      r.innerHTML = `🛡️ ЩИТ ВРЯТУВАВ! Промах, але <b>бали на місці</b>.${fact}`;
      shake();
    } else {
      r.style.background = "var(--red)";
      r.innerHTML = `💥 МИМО! Згоріло <b>${a} ${ptsWord(a)}</b>.${fact}`;
      shake();
      flash();
    }
  }, 1900);
}

S.push(
  R(
    7,
    "pk2",
    "ВА-БАНК: БИТВА ІНТУЇЦІЇ",
    "var(--red)",
    "ФІНАЛ! Ставки → Колесо → Вгадай відсоток!",
    1
  )
);
S.push({
  note: "Коротко поясни фінал. Далі → ставки." + K_HELP,
  h:
    tp("ФІНАЛ: ЯК ЦЕ ПРАЦЮЄ", "r") +
    `<div class="row">${P(
      C(
        `<div style="font-size:7vmin">💰</div><h2 class="q bl">1 · СТАВКА</h2><p class="hint">Оберіть, скільки балів ставите на кін.</p>`
      ),
      0
    )}${P(
      C(
        `<div style="font-size:7vmin">🎡</div><h2 class="q pk">2 · КОЛЕСО</h2><p class="hint">Крутіть множник виграшу або 🛡️ щит.</p>`,
        "p"
      ),
      1
    )}${P(
      C(
        `<div style="font-size:7vmin">🎯</div><h2 class="q bl">3 · ВЛУЧИ У %</h2><p class="hint">Вгадайте відсоток і заберіть суперприз!</p>`
      ),
      2
    )}</div>` +
    P(
      `<span class="tag n" style="font-size:2.2vmin;letter-spacing:0">Навіть якщо не вгадаєте — усі бали не згорять!</span>`,
      4
    ),
});
S.push({
  note:
    "<b>Ставки:</b> кнопки на екрані або A/D (дівчата), J/L (хлопці).<br><b>S</b> — сховати цифри ставок. Далі → колесо дівчат." +
    K_HELP,
  k: {
    KeyA: () => bet(0, -1),
    KeyD: () => bet(0, 1),
    KeyJ: () => bet(1, -1),
    KeyL: () => bet(1, 1),
    KeyS: toggleHide,
  },
  enter() {
    spun = [0, 0];
    mults = [1, 1];
    shields = [0, 0];
    setHide(false);
    bets = bets.map((b, i) => Math.max(1, Math.min(b, maxBet(i))));
    rb();
  },
  h:
    tp("ФІНАЛ: КРОК 1 · СТАВКИ", "r") +
    P(
      C(
        sm("Робіть ваші ставки") +
          `<h2 class="q">🎯 СКІЛЬКИ БАЛІВ СТАВИТЕ НА СВОЮ ІНТУЇЦІЮ?</h2>`
      ),
      0
    ) +
    `<div class="row" id="bet-row" style="width:min(900px,100%)">${bcard(0, "👧 Дівчата", "p")}${bcard(1, "👦 Хлопці", "")}</div>` +
    P(
      `<button class="bb all" ${NOFOCUS} style="background:var(--navy);border-color:var(--pink)" onclick="toggleHide()">🙈 Сховати / показати ставки (S)</button>`,
      3
    ),
});

TEAM.forEach((team, t) => {
  const f = FINAL[t];
  S.push({
    note: `<b>Пробіл / Enter</b> — крутити колесо ${team.n.toLowerCase()}. <b>Z</b> — перекрутити.` + K_HELP,
    enter(s) {
      const cv = s.el.querySelector("canvas");
      if (!cv.dataset.d) {
        drawWheel(cv);
        cv.dataset.d = 1;
      }
      showWheel(t);
    },
    act(s) {
      spin(s, t);
    },
    undo() {
      if (spinning || !spun[t]) return;
      spun[t] = 0;
      mults[t] = 1;
      shields[t] = 0;
      showWheel(t);
    },
    h:
      tp(`ФІНАЛ: КОЛЕСО · ${team.e} ${team.n.toUpperCase()}`, team.tag) +
      P(
        '<div class="wheelw"><div class="ptr">🔻</div><canvas width="600" height="600"></canvas></div>',
        0
      ) +
      P(
        C(`<div class="small" id="wb${t}"></div><h2 class="q" id="wres${t}"></h2>`, team.cls),
        1
      ),
  });
  S.push({
    t: 45,
    gauge: 1,
    note:
      `<b>Відповідь: ${f.ans}%</b> (зараховується ${Math.max(0, f.ans - FIN.hit)}–${Math.min(100, f.ans + FIN.hit)}%).<br>Перетягни 📍 мишкою або <b>A / D</b> (±1), <b>Shift+A / D</b> (±5).<br><b>Пробіл</b> — таймер, <b>Enter</b> — відкрити відповідь, <b>Z</b> — скасувати.` +
      K_HELP,
    k: {
      KeyA: (s, e) => setGuess(s, G.g - (e && e.shiftKey ? 5 : 1)),
      KeyD: (s, e) => setGuess(s, G.g + (e && e.shiftKey ? 5 : 1)),
    },
    enter(s) {
      resetQ(s, f, t);
    },
    reveal(s) {
      revealQ(s, f, t);
    },
    undo(s) {
      if (!G.done) return;
      clearTimeout(G.tm);
      if (G.u) score(G.u.t, -G.u.a, true);
      resetQ(s, f, t);
    },
    h:
      tp(`ФІНАЛ: ПИТАННЯ · ${team.e} ${team.n.toUpperCase()}`, team.tag) +
      P(
        C(
          sm(f.topic) +
            `<h2 class="q" style="font-size:clamp(20px,4.2vmin,50px)">${f.q}</h2>`,
          team.cls
        ),
        0
      ) +
      P(`<span class="tag n fi" style="font-size:2.1vmin;letter-spacing:0"></span>`, 1) +
      P(gaugeHTML(t), 2) +
      P(`<div class="sg-res"></div>`, 3),
  });
});

/* перетягування на шкалі */
let gDrag = 0;
const gFrom = (e) => {
  const s = S[cur],
    g = s && s.gauge && s.el.querySelector(".g-track");
  if (!g) return;
  const r = g.getBoundingClientRect();
  setGuess(s, ((e.clientX - r.left) / r.width) * 100);
};
document.addEventListener("pointerdown", (e) => {
  if (e.target.closest && e.target.closest(".gauge")) {
    gDrag = 1;
    gFrom(e);
  }
});
addEventListener("pointermove", (e) => {
  if (gDrag) gFrom(e);
});
addEventListener("pointerup", () => (gDrag = 0));

S.push({
  dark: 1,
  fx: "rain",
  fin: 1,
  snd: "intro",
  note: "Вручи кубок переможцям! 🏆",
  enter() {
    finalTxt();
  },
  h:
    P(
      '<div style="font-size:16vmin;animation:bob 2s ease-in-out infinite">🏆</div>',
      0
    ) +
    P(
      '<div class="card p" style="padding:3.6vmin 6vmin;background:var(--pink);border-color:#fff"><h1 class="q" id="wn" style="color:var(--navy);font-size:clamp(28px,8vmin,100px)">ПЕРЕМОЖЦІ ГРИ!</h1></div>',
      1
    ) +
    P('<span class="tag n" id="ws" style="font-size:3.4vmin"></span>', 2) +
    P(
      '<span class="tag n" style="font-size:2.6vmin">Дякуємо обом командам за драйвовий батл!</span>',
      3
    ),
});
/* ===== ДВИЖОК ===== */
const stage = $("#stage"),
  bar = $("#bar");
let cur = -1,
  autoT;
const cnt = document.createElement("span");
cnt.id = "cnt";
S.forEach((s, i) => {
  const d = document.createElement("div");
  d.className = "slide";
  d.innerHTML = s.h;
  stage.appendChild(d);
  s.el = d;
  s.step = 0;
  if (s.steps == null)
    s.steps = Math.max(
      0,
      ...[...d.querySelectorAll(".st")].map((e) => +e.dataset.s)
    );
  const dot = document.createElement("i");
  dot.onclick = () => go(i);
  bar.appendChild(dot);
});
bar.appendChild(cnt);
const dots = [...bar.querySelectorAll("i")];
function setStep(s, k) {
  s.step = k;
  s.el
    .querySelectorAll(".st")
    .forEach((e) => e.classList.toggle("shown", +e.dataset.s <= k));
  s.onStep && s.onStep(k, s);
}
function go(n) {
  n = Math.max(0, Math.min(S.length - 1, n));
  if (n === cur) return;
  clearTimeout(autoT);
  if (S[n].auto && n < cur) n = Math.max(0, n - 1);
  if (n === cur) return;
  const dir = n > cur ? "fwd" : "bck",
    old = S[cur],
    seamless = !!(old && old.auto && n === cur + 1);
  if (old) {
    old.leave && old.leave(old);
    old.el.classList.remove("on", "fwd", "bck", "up");
    old.el.classList.add("out");
    old.el.classList.toggle("fly", seamless);
    const e = old.el;
    setTimeout(() => e.classList.remove("out", "fly"), 850);
  }
  const s = S[n];
  cur = n;
  s.el.classList.remove("out");
  void s.el.offsetWidth;
  s.el.classList.add("on", seamless ? "up" : dir);
  document.body.classList.toggle("dark", !!s.dark);
  document.body.classList.toggle("title", n === 0);
  bgDark = !!s.dark;
  dots.forEach((d, i) => {
    d.className = i < n ? "d" : i === n ? "c" : "";
  });
  cnt.textContent = n + 1 + " / " + S.length;
  setupTimer(s.t);
  stopBuf();
  if (!seamless) playSnd(s.snd);
  setStep(s, 0);
  s.enter && s.enter(s);
  if (dir === "bck" && s.steps) setStep(s, s.steps);
  if (s.auto) autoT = setTimeout(() => go(cur + 1), 3000);
  if (s.fx === "burst") setTimeout(() => boom(), 700);
  rain = s.fx === "rain";
  if (rain) boom(3);
  $("#notes").innerHTML = "<b>🎤 Для ведучої</b><br>" + (s.note || "");
  try {
    history.replaceState(null, "", "#s" + (n + 1));
  } catch (e) {}
}
function next() {
  const s = S[cur];
  if (s.step < s.steps) setStep(s, s.step + 1);
  else go(cur + 1);
}
$("#nx").onclick = next;
$("#pv").onclick = () => go(cur - 1);
addEventListener("keydown", (e) => {
  if (e.target.tagName === "INPUT") return;
  const c = e.code,
    s = S[cur];
  if (c === "ArrowRight" || c === "PageDown") {
    e.preventDefault();
    next();
  } else if (c === "ArrowLeft" || c === "PageUp") {
    e.preventDefault();
    go(cur - 1);
  } else if (c === "KeyF") {
    document.fullscreenElement
      ? document.exitFullscreen()
      : document.documentElement.requestFullscreen?.();
  } else if (c === "KeyM") {
    muted = !muted;
    if (muted) {
      stopSnd();
      stopBuf();
    }
  } else if (c === "KeyH") $("#notes").classList.toggle("on");
  else if (c === "Home") go(0);
  else if (c === "End") go(S.length - 1);
  else if (c === "Digit1" || c === "Digit2")
    score(c === "Digit1" ? 0 : 1, e.shiftKey ? -1 : 1);
  else if (c === "Space") {
    e.preventDefault();
    s.act ? s.act(s) : toggleTimer();
  } else if (c === "Enter") {
    e.preventDefault();
    s.reveal ? s.reveal(s) : s.act ? s.act(s) : next();
  } else if (c === "KeyZ") {
    s.undo && s.undo(s);
  } else if (s.k && s.k[c]) s.k[c](s, e);
});
let tx = 0;
addEventListener("touchstart", (e) => (tx = e.touches[0].clientX), {
  passive: true,
});
addEventListener(
  "touchend",
  (e) => {
    if (e.target.closest && e.target.closest(".gauge")) return;
    const d = e.changedTouches[0].clientX - tx;
    if (Math.abs(d) > 60) d < 0 ? next() : go(cur - 1);
  },
  { passive: true }
);

/* ===== ТАЙМЕР ===== */
const tm = $("#timer"),
  tv = $("#tv"),
  pr = tm.querySelector(".pr");
let tTot = 0,
  tLeft = 0,
  tInt = null;
function setupTimer(t) {
  clearInterval(tInt);
  tInt = null;
  tm.classList.remove("low", "show");
  if (!t) return;
  tTot = tLeft = t;
  draw();
  void tm.offsetWidth;
  tm.classList.add("show");
}
function draw() {
  tv.textContent = tLeft;
  pr.style.strokeDashoffset = 264 * (1 - tLeft / tTot);
}
function toggleTimer() {
  if (!tm.classList.contains("show")) return;
  if (tInt) {
    clearInterval(tInt);
    tInt = null;
    return;
  }
  if (tLeft <= 0) {
    tLeft = tTot;
    tm.classList.remove("low");
    draw();
  }
  stopSnd();
  tick(0);
  tInt = setInterval(() => {
    tLeft--;
    draw();
    if (tLeft <= 10) tm.classList.add("low");
    if (tLeft <= 0) {
      clearInterval(tInt);
      tInt = null;
      alarm();
      boom(2);
    } else {
      tick(tLeft <= 10 ? 2 : tLeft % 2);
      if (tLeft <= 10) setTimeout(() => tInt && tick(3), 500);
    }
  }, 1000);
}
tm.onclick = toggleTimer;
tm.onkeydown = (e) => {
  if (e.key === "Enter") toggleTimer();
};

/* ===== ЗВУК + SFX ===== */
let ac,
  an,
  srcN = null,
  tok = 0,
  muted = false,
  pending = false;
const bufs = {};
function ctx() {
  ac = ac || new (window.AudioContext || window.webkitAudioContext)();
  if (ac.state === "suspended") ac.resume();
  return ac;
}
function beep(f, d) {
  if (muted) return;
  try {
    const c = ctx(),
      o = c.createOscillator(),
      g = c.createGain();
    o.frequency.value = f;
    o.type = "square";
    g.gain.value = 0.05;
    o.connect(g);
    g.connect(c.destination);
    o.start();
    o.stop(c.currentTime + d);
  } catch (e) {}
}
function sfxWin() {
  if (muted) return;
  try {
    const c = ctx(),
      t = c.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      const o = c.createOscillator(),
        g = c.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(f, t + i * 0.06);
      g.gain.setValueAtTime(0.18, t + i * 0.06);
      g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.06 + 0.28);
      o.connect(g);
      g.connect(c.destination);
      o.start(t + i * 0.06);
      o.stop(t + i * 0.06 + 0.3);
    });
  } catch (e) {}
}
function sfxLose() {
  if (muted) return;
  try {
    const c = ctx(),
      t = c.currentTime,
      o = c.createOscillator(),
      g = c.createGain();
    o.type = "sawtooth";
    o.frequency.setValueAtTime(220, t);
    o.frequency.linearRampToValueAtTime(110, t + 0.35);
    g.gain.setValueAtTime(0.16, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
    o.connect(g);
    g.connect(c.destination);
    o.start(t);
    o.stop(t + 0.4);
  } catch (e) {}
}
function tick(k) {
  if (muted) return;
  try {
    const c = ctx(),
      t = c.currentTime,
      o = c.createOscillator(),
      g = c.createGain();
    o.type = "square";
    o.frequency.value = [1300, 900, 1800, 1400][k];
    g.gain.setValueAtTime(0.22, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
    o.connect(g);
    g.connect(c.destination);
    o.start(t);
    o.stop(t + 0.08);
    const n = c.createOscillator(),
      h = c.createGain();
    n.type = "sine";
    n.frequency.setValueAtTime(k % 2 ? 220 : 300, t);
    h.gain.setValueAtTime(0.35, t);
    h.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
    n.connect(h);
    h.connect(c.destination);
    n.start(t);
    n.stop(t + 0.13);
  } catch (e) {}
}
function alarm() {
  [0, 0.3, 0.6].forEach((d) => setTimeout(() => beep(220, 0.25), d * 1000));
}
async function getBuf(k, rev) {
  const key = k + (rev ? "r" : "");
  if (bufs[key]) return bufs[key];
  if (!bufs[k]) {
    const b = atob(AUD[k]),
      u = new Uint8Array(b.length);
    for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    bufs[k] = await ctx().decodeAudioData(u.buffer);
  }
  if (!rev) return bufs[k];
  const o = bufs[k],
    r = ctx().createBuffer(o.numberOfChannels, o.length, o.sampleRate);
  for (let c = 0; c < o.numberOfChannels; c++) {
    const d = o.getChannelData(c),
      e = r.getChannelData(c);
    for (let i = 0; i < o.length; i++) e[i] = d[o.length - 1 - i];
  }
  return (bufs[key] = r);
}
async function playBuf(k, { rev = 0, loop = 0 } = {}) {
  stopBuf();
  stopSnd();
  if (muted) return;
  const my = ++tok;
  try {
    const b = await getBuf(k, rev);
    if (my !== tok) return;
    const s = ctx().createBufferSource();
    s.buffer = b;
    s.loop = !!loop;
    an = an || ctx().createAnalyser();
    an.fftSize = 128;
    s.connect(an);
    an.connect(ctx().destination);
    s.start();
    srcN = s;
  } catch (e) {}
}
function stopBuf() {
  tok++;
  try {
    srcN && srcN.stop();
  } catch (e) {}
  srcN = null;
}
const SND = {
  intro: new Audio("data:audio/mpeg;base64," + AUD.intro),
  questions: new Audio("data:audio/mpeg;base64," + AUD.questions),
};
function stopSnd() {
  Object.values(SND).forEach((a) => {
    a.pause();
    a.currentTime = 0;
  });
}
function playSnd(k) {
  stopSnd();
  if (!k || muted) return;
  SND[k]
    .play()
    .then(() => (pending = false))
    .catch(() => {
      pending = k === "intro";
    });
}
["click", "keydown"].forEach((ev) =>
  document.addEventListener(
    ev,
    (e) => {
      if (
        pending &&
        cur === 0 &&
        !(
          ev === "keydown" &&
          (e.code === "KeyM" || e.code === "KeyF" || e.code === "KeyH")
        )
      ) {
        e.stopImmediatePropagation();
        e.preventDefault();
        pending = false;
        playSnd("intro");
        const h = S[0].el.querySelector(".hint");
        if (h) h.textContent = "натисни → щоб почати";
      }
    },
    true
  )
);

/* ===== ФОН: оптимізовані спрайти точок ===== */
const bg = $("#bg"),
  bx = bg.getContext("2d"),
  fx = $("#fx"),
  fc = fx.getContext("2d");
let W,
  H,
  dpr,
  mx = 0.5,
  my = 0.5,
  bgDark = false;
const dotSprites = [0, 1].map((idx) => {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const x = c.getContext("2d"),
    hue = idx ? "232,121,249" : "56,189,248";
  const g = x.createRadialGradient(44, 44, 6, 64, 64, 60);
  g.addColorStop(0, "rgba(255,255,255,.85)");
  g.addColorStop(0.38, `rgba(${hue},.9)`);
  g.addColorStop(1, `rgba(${hue},.75)`);
  x.fillStyle = g;
  x.beginPath();
  x.arc(64, 64, 60, 0, 7);
  x.fill();
  return c;
});
function size() {
  dpr = Math.min(devicePixelRatio || 1, 2);
  W = bg.width = fx.width = innerWidth * dpr;
  H = bg.height = fx.height = innerHeight * dpr;
}
addEventListener("resize", size);
size();
addEventListener("pointermove", (e) => {
  mx = e.clientX / innerWidth;
  my = e.clientY / innerHeight;
});
const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
function drawBg(t) {
  bx.clearRect(0, 0, W, H);
  const gap = Math.max(38, Math.min(W, H) / 12),
    cols = Math.ceil(W / gap) + 1,
    rows = Math.ceil(H / gap) + 1;
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const x = c * gap + (r % 2 ? gap / 2 : 0) - gap / 2,
        y = r * gap * 0.92,
        dist = Math.hypot(x / W - mx, y / H - my);
      const w = Math.sin(t * 0.0016 + c * 0.35 + r * 0.5) * 0.5 + 0.5,
        hover = Math.max(0, 1 - dist * 3.2),
        rad = gap * (0.26 + 0.12 * w + 0.2 * hover);
      bx.globalAlpha = Math.min(
        1,
        (bgDark ? 0.55 : 0.8) * (0.5 + 0.5 * w) + hover * 0.3
      );
      bx.drawImage(dotSprites[(c + r) % 2], x - rad, y - rad, rad * 2, rad * 2);
    }
  bx.globalAlpha = 1;
}

/* ===== КОНФЕТІ ===== */
let ps = [],
  rain = false;
const cols = ["#E879F9", "#38BDF8", "#fff", "#EF4444", "#FDE047"];
function boom(k = 1) {
  const cx = W / 2,
    cy = H * 0.45;
  for (let i = 0; i < 110 * k; i++) {
    const a = Math.random() * 6.28,
      v = (6 + Math.random() * 16) * dpr;
    ps.push({
      x: cx,
      y: cy,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v - 8 * dpr,
      s: (6 + Math.random() * 9) * dpr,
      c: cols[i % 5],
      r: Math.random() * 6,
      vr: (Math.random() - 0.5) * 0.4,
      sh: i % 3,
      life: 1,
    });
  }
}
function drawFx() {
  fc.clearRect(0, 0, W, H);
  if (rain && Math.random() < 0.5)
    ps.push({
      x: Math.random() * W,
      y: -20,
      vx: (Math.random() - 0.5) * 3 * dpr,
      vy: (3 + Math.random() * 4) * dpr,
      s: (7 + Math.random() * 9) * dpr,
      c: cols[(Math.random() * 5) | 0],
      r: 0,
      vr: (Math.random() - 0.5) * 0.3,
      sh: (Math.random() * 3) | 0,
      life: 1,
      rain: 1,
    });
  ps = ps.filter((p) => p.y < H + 40 && p.life > 0);
  for (const p of ps) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.35 * dpr;
    p.vx *= 0.99;
    p.r += p.vr;
    if (!p.rain) p.life -= 0.006;
    fc.save();
    fc.translate(p.x, p.y);
    fc.rotate(p.r);
    fc.globalAlpha = Math.max(0, p.life);
    fc.fillStyle = p.c;
    if (p.sh === 0) fc.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
    else if (p.sh === 1) {
      fc.beginPath();
      fc.arc(0, 0, p.s / 2.4, 0, 7);
      fc.fill();
    } else {
      fc.beginPath();
      fc.moveTo(0, -p.s / 2);
      fc.lineTo(p.s / 2, p.s / 2);
      fc.lineTo(-p.s / 2, p.s / 2);
      fc.fill();
    }
    fc.restore();
  }
}
function loop(t) {
  drawBg(reduce ? 0 : t);
  if (!reduce) drawFx();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

const h0 = parseInt((location.hash || "").replace("#s", ""), 10);
go(h0 > 0 && h0 <= S.length ? h0 - 1 : 0);
setTimeout(() => {
  if (pending && cur === 0) {
    const hh = S[0].el.querySelector(".hint");
    if (hh) hh.textContent = "🔊 натисни будь-що, щоб увімкнути звук";
  }
}, 400);
