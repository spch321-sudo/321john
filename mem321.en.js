/* mem321.en.js — 由 assemble_en.py 產生（題庫：bank/321john.json ＋ mem_en_code.js）。請勿手改；要改題庫改 JSON、要改程式改 mem_en_code.js，再重新組裝。 */
const MEM_BOOK = "John", MEM_REF = "John", MEM_ABBR = [], MEM_UNIT = "Chapter", MEM_APP = "321 John Study Notes";
const MEM_BANK = {
  1: { ask: ["To as many as received him, to those who believe in his name, what right did he give?", 12, 12], cloze: ["flesh", "grace", "truth"],
       keys: [["Word", "In the beginning was the Word, and the Word was God; the Word became flesh and lived among us", "1:1–14"], ["Witness", "John testifies about the light and points to Jesus as the Lamb of God", "1:15–34"], ["Come", "Jesus says to the disciples, “Come, and see”; Andrew and Philip each bring someone to him", "1:35–51"]],
       pic: "In the dark of night a lamp lights up a small house; a man stands at the door, pointing inside, and another is just stepping into the light." },
  2: { ask: ["What did Jesus’ mother say to the servants?", 5, 5], cloze: ["says to you", "do it"],
       keys: [["Water pots", "Six stone water pots are filled with water, the water becomes wine, and his glory is revealed", "2:1–11"], ["Temple", "Jesus cleanses the temple; he was speaking of the temple of his body", "2:12–22"], ["Knows", "Jesus knows everyone, and knows what is in man", "2:23–25"]],
       pic: "In a corner of the wedding feast stand six large stone water pots; a servant is drawing a cup of deep red wine from one of them and handing it to the astonished ruler of the feast." },
  3: { ask: ["God so loved the world that he gave what?", 16, 16], cloze: ["increase", "decrease"],
       keys: [["Born", "Unless one is born of water and spirit, he can’t enter into God’s Kingdom; he must be born anew", "3:1–8"], ["Love", "God so loved the world that he gave his one and only Son", "3:9–21"], ["Increase", "John says, “He must increase, but I must decrease”", "3:22–36"]],
       pic: "At night, beside an oil lamp, an old man sits facing Jesus; outside the window the wind stirs the leaves, and far off the sky is slowly growing light." },
  4: { ask: ["God is spirit. How must those who worship him worship?", 24, 24], cloze: ["in spirit", "truth"],
       keys: [["Water", "The living water Jesus gives will become in a person a well of water springing up to eternal life", "4:1–15"], ["Worship", "God is spirit, and those who worship him must worship in spirit and truth", "4:16–26"], ["Believe", "The Samaritans and the nobleman’s whole house all believe because of Jesus’ word", "4:27–54"]],
       pic: "At the well at noon, a woman sets down her water pot and turns to run toward the city; beside the well sits a tired traveller with a smile on his face." },
  5: { ask: ["What does the one have who hears Jesus’ word and believes him who sent him?", 24, 24], cloze: ["sees the Father doing", "does likewise"],
       keys: [["Well", "Jesus asks a man who has been sick thirty-eight years, “Do you want to be made well?” Arise and walk", "5:1–15"], ["Son", "The Son can do nothing of himself, but what he sees the Father doing", "5:16–30"], ["Witness", "John, the Father, Jesus’ works, and the Scriptures all testify about Jesus", "5:31–47"]],
       pic: "Under the porch by the pool, a man who has lain there a long time slowly stands up, leaning on the wall, with his own mat on his shoulder; beside him is an outstretched hand." },
  6: { ask: ["What does Jesus say he is? What will happen to whoever comes to him and believes in him?", 35, 35], cloze: ["bread of life", "not be hungry", "never be thirsty"],
       keys: [["Loaves", "A boy’s five loaves and two fish, after Jesus has given thanks, feed five thousand", "6:1–15"], ["Bread", "I am the bread of life; whoever comes to me will not be hungry", "6:22–59"], ["To whom?", "Many go back, and Peter says, “To whom would we go? You have the words of eternal life”", "6:60–71"]],
       pic: "The grass is covered with people sitting down; a boy holds a few barley loaves and two small fish in both hands and offers them to a pair of outstretched hands." },
  7: { ask: ["On the last day of the feast, what did Jesus stand and cry out?", 37, 37], cloze: ["thirsty", "come to me", "drink"],
       keys: [["Time", "“My time has not yet come”: Jesus acts according to the Father’s time", "7:1–13"], ["Will", "If anyone desires to do God’s will, he will know that this teaching is from God", "7:14–24"], ["Thirst", "If anyone is thirsty, let him come to me and drink; from within him will flow rivers of living water", "7:25–53"]],
       pic: "On the last day of the feast the temple courts are loud with voices; a man stands and cries out, and someone in the crowd lifts up an empty water jar." },
  8: { ask: ["What does Jesus say you will know, and what will it make you?", 32, 32], cloze: ["truth", "free"],
       keys: [["Forgiven", "Jesus says to the woman taken in adultery, “Neither do I condemn you”", "8:1–11"], ["Light", "I am the light of the world; he who follows me will not walk in the darkness", "8:12–30"], ["Free", "You will know the truth, and the truth will make you free", "8:31–59"]],
       pic: "On the ground of the temple court someone stoops and writes with his finger; the stones drop to the ground one by one, and a woman lifts her head to find the morning light before her." },
  9: { ask: ["The man says there is one thing he does know. What is it?", 25, 25], cloze: ["blind", "see"],
       keys: [["Mud", "Jesus anoints the blind man’s eyes with mud and tells him to go and wash in the pool of Siloam", "9:1–12"], ["Witness", "He says, “One thing I do know: that though I was blind, now I see”", "9:13–34"], ["Worship", "Jesus makes himself known to him; he says, “Lord, I believe!” and worships Jesus", "9:35–41"]],
       pic: "A man washes his face at the pool; drops of water fall from his face, he opens his eyes, and for the first time he sees the early morning sky and the people in the distance." },
  10: { ask: ["What does the good shepherd do for the sheep?", 11, 11], cloze: ["good shepherd", "lays down his life"],
       keys: [["Door", "I am the door; if anyone enters in by me, he will be saved", "10:1–9"], ["Shepherd", "I am the good shepherd who lays down his life for the sheep, that they may have life, and have it abundantly", "10:10–21"], ["Sheep", "My sheep hear my voice, and no one will snatch them out of my hand", "10:22–42"]],
       pic: "A sheepfold in the early morning: a shepherd stands at the door, softly calling names, and the sheep walk out of the fold one by one and follow behind him." },
  11: { ask: ["Who does Jesus say is the resurrection and the life?", 25, 25], cloze: ["resurrection", "life", "still live"],
       keys: [["Love", "“Lord, he for whom you have great affection is sick”; Jesus loved Martha, Mary, and Lazarus", "11:1–16"], ["Believe", "Jesus says to Martha, “I am the resurrection and the life. Do you believe this?”", "11:17–27"], ["Come out", "Jesus wept, and then cried with a loud voice, “Lazarus, come out!”", "11:28–44"]],
       pic: "The stone has been taken away from the mouth of a cave, and morning light shines into the tomb; a man wrapped in white cloth is slowly walking out, and someone beside him reaches out to untie the wrappings." },
  12: { ask: ["What does Jesus say happens if a grain of wheat dies?", 24, 24], cloze: ["grain of wheat", "much fruit"],
       keys: [["Ointment", "Mary anoints Jesus’ feet with very precious ointment", "12:1–11"], ["King", "Jesus enters Jerusalem on a young donkey, and the crowd calls him the King of Israel", "12:12–19"], ["Wheat", "Unless a grain of wheat falls into the earth and dies, it remains alone; if it dies, it bears much fruit", "12:20–36"]],
       pic: "A grain of wheat falls into the soil; beside it a tender shoot is growing tall, and the fields in the distance are full of golden ears." },
  13: { ask: ["What has Jesus given his disciples, so that they should do as he has done?", 15, 15], cloze: ["example", "as I have done to you"],
       keys: [["Wash", "Jesus lays aside his outer garments, wraps a towel around his waist, and washes the disciples’ feet", "13:1–11"], ["Example", "I have given you an example, that you should also do as I have done to you", "13:12–17"], ["Love", "A new commandment I give to you: love one another, just as I have loved you", "13:31–38"]],
       pic: "A bronze basin sits on the floor; a pair of hands holds a towel and gently wipes another person’s feet dry, and the lamplight nearby is warm and quiet." },
  14: { ask: ["What does Jesus say no one can do except through him?", 6, 6], cloze: ["way", "truth", "life"],
       keys: [["Home", "In my Father’s house are many homes; I am going to prepare a place for you", "14:1–4"], ["Way", "I am the way, the truth, and the life; he who has seen me has seen the Father", "14:5–14"], ["Spirit", "The Father will give you another Counselor, and I leave peace with you", "14:15–31"]],
       pic: "A straight little path leads up the hill to a large house with its lamps lit and its door half open; beside the path, one person leads another by the hand." },
  15: { ask: ["What happens with the one who remains in Jesus, and Jesus in him?", 5, 5], cloze: ["vine", "branches", "much fruit"],
       keys: [["Vine", "I am the vine, you are the branches; whoever remains in me bears much fruit", "15:1–8"], ["Love", "Love one another, even as I have loved you; I have called you friends", "15:9–17"], ["Witness", "If the world hates you, the Spirit will testify about me, and you will also testify", "15:18–27"]],
       pic: "The trunk of a great vine is thick and strong, and its branches hang with cluster after cluster of ripe grapes; a hand gently holds up the lowest cluster." },
  16: { ask: ["Jesus says that in the world you have trouble, but cheer up. Why?", 33, 33], cloze: ["peace", "trouble", "overcome the world"],
       keys: [["Spirit", "It is to your advantage that I go away; the Spirit of truth will guide you into all truth", "16:1–15"], ["Joy", "Your sorrow will be turned into joy, and no one will take your joy away from you", "16:16–24"], ["Victory", "In the world you have trouble; but cheer up! I have overcome the world", "16:25–33"]],
       pic: "On a sea of wind and rain, a small boat still has its lamp lit; far off a beam of golden light breaks through a gap in the clouds, and the people in the boat look up and smile." },
  17: { ask: ["What does Jesus ask for those who believe in him, so that the world may believe that the Father sent him?", 21, 21], cloze: ["one", "you, Father, are in me", "the world may believe"],
       keys: [["Glory", "Father, the time has come; glorify your Son. To know the true God is eternal life", "17:1–5"], ["Keep", "Keep them from the evil one, and sanctify them in your truth", "17:6–19"], ["One", "That they may all be one, that the world may believe that you sent me", "17:20–26"]],
       pic: "A man lifts his eyes to heaven and prays with open hands; behind him stand a dozen or so people, arms on one another’s shoulders, joined in a circle." },
  18: { ask: ["For what reason does Jesus say he has been born and has come into the world?", 37, 37], cloze: ["testify to the truth", "of the truth", "listens to my voice"],
       keys: [["Garden", "In the garden Jesus says, “I am he,” and they go backward and fall to the ground", "18:1–11"], ["Deny", "In the high priest’s court, Peter denies three times that he is Jesus’ disciple", "18:12–27"], ["Kingdom", "My Kingdom is not of this world; I testify to the truth", "18:28–40"]],
       pic: "A garden at night: torchlight falls on a row of men, the one standing in the middle speaks calmly, and beside him a sword lies fallen on the ground." },
  19: { ask: ["When Jesus had received the vinegar, what did he say?", 30, 30], cloze: ["It is finished", "bowed his head", "gave up his spirit"],
       keys: [["Trial", "Pilate has Jesus flogged, the soldiers put a crown of thorns on him, and Pilate says, “Behold, the man!”", "19:1–16"], ["Cross", "Jesus goes out bearing his cross to the Place of a Skull, where he is crucified", "19:17–27"], ["Finished", "Jesus says, “It is finished,” bows his head, and gives up his spirit", "19:28–42"]],
       pic: "Three crosses stand on a hill, and above the head of the middle one hangs a sign; a faint light comes through a gap in the clouds." },
  20: { ask: ["What does Jesus tell Thomas about those who have not seen, and have believed?", 29, 29], cloze: ["you have seen me", "have not seen", "Blessed"],
       keys: [["Empty", "Early on the first day of the week the stone is taken away, and only the linen cloths are left in the tomb", "20:1–10"], ["Seen", "Mary hears Jesus call her name, and says, “I have seen the Lord”", "20:11–23"], ["Believe", "Thomas says, “My Lord and my God!” These things are written that you may believe", "20:24–31"]],
       pic: "At the mouth of the tomb in the early morning, the stone has been taken away; a woman standing in the light turns around, and another is softly calling her by name." },
  21: { ask: ["Jesus tells Peter that whatever becomes of someone else, what is Peter to do?", 22, 22], cloze: ["what is that to you", "You follow me"],
       keys: [["Net", "Jesus tells the disciples to cast the net on the right side of the boat; it is full of great fish, yet the net isn’t torn", "21:1–14"], ["Love", "Three times Jesus asks Peter, “Do you love me?” and tells him, “Feed my sheep”", "21:15–19"], ["Follow", "Jesus says to Peter, “You follow me”", "21:20–25"]],
       pic: "Early morning by the sea: a fire of coals is burning on the shore, one who stands there hands a piece of hot bread to a man just come ashore, and the net in the boat is full." }
};
const MEM_TIPS = [
  ["Close the book and recall", "Recalling a lesson once with the book closed does more than reading it ten times. It is fine if nothing comes: that moment of straining to remember is the memory taking root."],
  ["Come back after a few days", "We forget fastest in the first day or two after reading. Pull it back just before it slips away and it stays much longer — which is why the reviews come 1, 3, 7, 21 and 60 days apart."],
  ["Less is more", "Take away just one key verse and three keys from each chapter. What you can hold is what you can carry."],
  ["Add a picture", "Words plus a picture give memory one more handle. Call up the picture, and the verse comes back with it."],
  ["Connect it to yourself", "Ask, “What does this have to do with me?” What touches your own life, the heart keeps without being told."],
  ["Tell one person", "You have really understood something when you can tell it to someone else. And the one doing the telling remembers it best."],
  ["Thirty seconds before sleep", "Run the key verse through your mind as you go to bed; while you sleep, your brain files it away for you."]
];

/* 321 Bible Study Notes · Keep it in your heart (mem321.en.js — English edition of mem321.js)
   通用程式：不含題庫、不寫死書卷名。上方開頭由 assemble_en.py 產生：
     MEM_BOOK（書名）、MEM_REF（引用經節時的書名，例：Psalm）、MEM_ABBR（金句出處裡出現的書名簡稱）、
     MEM_UNIT（Chapter／Psalm）、MEM_APP（App 名稱）、MEM_BANK（題庫）、MEM_TIPS（七個要訣）。
   進度存在 S.mem（cards／ch／streak），資料結構與卡片代號（n.v n.r n.k n.w n.qN）和中文版 mem321.js 相同。
   與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak、D。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* after the Nth good answer, come back in this many days */
const MEM_MAX = 12;                         /* cards per day — about three minutes */
const MEM_U = String(MEM_UNIT).toLowerCase();

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memPl(n, one, many){ return n + ' ' + (n === 1 ? one : many); }
function memRef(n){   /* "Phil 1:21" / "Ps 1:2--3" → "Philippians 1:21" / "Psalm 1:2–3" */
  let r = String(meta(n).mv.r).replace(/(\d+)--(\d+)/g, function(m, a, b){ return a === b ? a : a + '\u2013' + b; }).trim();
  const ab = [MEM_BOOK].concat(MEM_ABBR || []).sort((a, b) => b.length - a.length);
  for (let i = 0; i < ab.length; i++){ if (r.indexOf(ab[i] + ' ') === 0){ r = MEM_REF + r.slice(ab[i].length); break; } }
  return r;
}
function memAskRef(n){ const k = MEM_BANK[n].ask; return MEM_REF + ' ' + n + ':' + k[1] + (k[2] > k[1] ? '\u2013' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(' '); }   /* the answer is the Bible text itself, never a paraphrase */
function memAskHtml(n){ return `<p style="margin:0">\u201C${esc(memAskTxt(n))}\u201D</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){   /* recall questions come from PHP_ASSESS when the page has an English one; otherwise there are simply none */
  try { const q = (typeof PHP_ASSESS !== 'undefined' && PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; return q.map(x => (x && !/[\u3400-\u9fff]/.test(String(x.q))) ? x : null); } catch(e){ return []; }
}
function memBlank(n){   /* each cloze phrase → a private-use placeholder, so a later phrase can never match inside an earlier one */
  let t = meta(n).mv.t;
  (MEM_BANK[n].cloze || []).forEach((w, i) => { const k = t.indexOf(w); if (k >= 0) t = t.slice(0, k) + String.fromCharCode(0xE000 + i) + t.slice(k + w.length); });
  return t;
}
function memGap(w){ const g = String(w).replace(/[^\s]/g, '_'); return g.length < 3 ? '___' : g; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = i < 0 ? '' : ref.slice(0, i), cv = ref.slice(i + 1), cz = MEM_BANK[n].cloze || [];   /* the reference is part of what we memorise: it is blanked too */
  return esc(memBlank(n)).replace(/[\uE000-\uE00F]/g, c => { const w = esc(cz[c.charCodeAt(0) - 0xE000]); return open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${memGap(w)}</span>`; })
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">__:__</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }
function memWho(n){ const b = MEM_BANK[n]; return (b && b.who) ? `<p class="muted sm mem-who" style="margin:14px 0 6px">These are the words of ${esc(b.who)}, not God\u2019s own words \u2014 we memorise them to practise the verse itself.</p>` : ''; }

/* ---------- cards ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => { if (q) a.push('q' + i); }); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = String(id).split('.'), n = +p[0], k = p[1], b = MEM_BANK[n]; if (!b || !k) return null;
  const m = meta(n); if (!m || !m.mv) return null;
  if (k === 'v') return { n, kind:'self', tag:'Key verse', q:`What is the key verse of ${MEM_UNIT} ${n}? Say it from memory, reference included.`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'Reference', q:`\u201C${m.mv.t}\u201D \u2014 which book, chapter and verse is this?`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'Three keys', q:`What are the three keys for ${MEM_UNIT} ${n}, and what does each one stand for?`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${esc(x[0])}</b> \u2014 ${esc(x[1])} <span class="muted sm">(${esc(x[2])})</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'Recall the text', q:b.ask[0] + ' (' + MEM_UNIT + ' ' + n + ')', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'Recall question', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('Added to your review \u2014 it starts tomorrow'); render();
}
function memRate(id, g){   /* g: 2 got it, 1 hazy, 0 forgot.（中文版叫 memGrade；英文頁主程式自己有一個 memGrade(n, ok) 給舊的金句複習用，這裡改名以免蓋掉它） */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- the Memory tab of each chapter ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* a few words blanked → (Show answer) whole verse → (Cover it all again) whole verse covered → (Show answer) … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = 'Show answer'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = 'Cover it all again'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* tap the verse: cover it / bring it back */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + ' ' + memRef(n) + '.', 'Key verse'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `${MEM_REF} ${n} \u2014 ${m.t}\n\u201C${m.mv.t}\u201D (${memRef(n)})\nThree keys: ${b.keys.map(x => x[0] + ' \u2014 ' + x[1]).join('; ')}\n`;
  if (st.rec.trim()) t += `What I received: ${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `Doing it today: when ${st.when.trim() || '___'}, I will ${st.act.trim() || '___'}.\n`;
  t += '\u2014 ' + MEM_APP;
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('Copied \u2014 paste it to the person you want to tell'); return; } catch(e){}
  prompt('Copy the text below', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">Ready \u2014 show the answer</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">1 \u00B7 One verse to take with you</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">Tap the verse to cover it, reference and all, and try to say it from memory. Tap again to bring it back.</p>
    <p class="muted" style="margin:0 0 6px">A few words and the reference are blanked out below. Fill them in silently, then check:</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">Show answer</button><button class="btn" onclick="memSay(${n})">\uD83D\uDD0A Hear the verse</button></div>${memWho(n)}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">2 \u00B7 Three keys</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${esc(x[0])}</b>`).join('<span class="muted"> \u00B7 </span>')}</p>
    <p class="muted" style="margin:0 0 4px">Recall what each one stands for before you open it. Tap an answer to cover it again.</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${esc(x[0])}</b> \u2014 what is it?</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${esc(x[0])}</b> \u2014 ${esc(x[1])} <span class="muted sm">(${esc(x[2])})</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">3 \u00B7 One picture</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">Close your eyes and look at this picture once in your mind.</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">4 \u00B7 Close the book and recall</p><p class="muted" style="margin:0 0 4px">Without looking back at the lesson, say your answer first (out loud is even better), then check. It\u2019s fine if nothing comes.</p>
    <p class="muted sm" style="margin:0 0 4px">Once you have seen an answer, tap it to cover it, think it over and say it; tap again to check yourself.</p>
    ${ask('1. ' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2. In your own words: what is the one most important thing in this ' + MEM_U + '?', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3. What is this ' + MEM_U + ' asking me to do this week?', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">5 \u00B7 God\u2019s word to me</p><p class="muted" style="margin:0 0 8px">What did God say to me in this ${MEM_U}? One sentence is enough.</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="The biggest thing I received from this ${MEM_U} is\u2026">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">6 \u00B7 Do it today</p><p class="muted" style="margin:0 0 8px">Name the time and the place, and it becomes much easier to do.</p>
    <p style="margin:0 0 6px">Today, when</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="e.g. dinner is over; the meeting is about to start" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">I will</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="e.g. say one word of thanks to my wife" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">7 \u00B7 Tell one person</p><p class="muted" style="margin:0 0 10px">Pass the key verse, the three keys and what you received on to your \u201C2\u201D (your spiritual companion) or your home group. Say it once, and you are the one who remembers it best.</p>
    <button class="btn" onclick="memShare(${n})">Share this ${MEM_U}</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">8 \u00B7 Come back to it in a few days</p>`
    + (st.on ? `<p style="margin:0 0 10px">\u2713 This ${MEM_U} is in your review. Cards that fall due appear under \u201CToday\u2019s review\u201D on the home page.</p><button class="btn" onclick="go('today')">Back to home</button>`
             : `<p style="margin:0 0 10px">Add this ${MEM_U} to \u201CToday\u2019s review\u201D: you recall it once tomorrow, then on day 3, day 7, day 21 and two months on \u2014 about three minutes each time.</p><button class="btn pri" onclick="memOn(${n})">Add to daily review</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">Thirty seconds before sleep: tonight, run the key verse through your mind once.</p></div>`;
  h += `<details class="card mem-c"><summary><b>Why does this make it stick? Seven tips</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}. ${esc(t[0])}</b><br><span class="muted">${esc(t[1])}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">Method only loosens the soil and waters it; it is the Holy Spirit who makes the truth take root and bear fruit. \u201CI have hidden your word in my heart, that I might not sin against you.\u201D (Psalm 119:11)</p></details>`;
  return h + '</div>';
}
/* the summary card at the end of the Lesson tab */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  return memWho(n) + `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">Keep it in your heart</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">Tap the verse to cover or show it, reference included</p>
    <p style="margin:0 0 12px">Three keys: ${b.keys.map(x => `<b class="mem-key">${esc(x[0])}</b>`).join(' \u00B7 ')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">Do the memory practice</button>
    <p class="muted sm" style="margin:10px 0 0">Before you go: closing the lesson and recalling it once keeps it longer than reading it again.</p></div>`;
}
/* "Today's review" on the home page */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length, eb = '<p class="eyebrow">Today\u2019s review</p>';
  const last = MEM_BANK[S.last] ? S.last : +Object.keys(MEM_BANK)[0];
  if (!total) return `<div class="card mem-c mem-home">${eb}<p style="margin:0 0 10px">What we read, we soon forget. When you finish a ${MEM_U}, do the practice on its Memory tab and add it to your review \u2014 step by step the truth is stored in your heart.</p><button class="btn" onclick="go('course',${last},'mem')">Memory practice for ${MEM_UNIT} ${last}</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0, skt = sk ? ` ${memPl(sk, 'day', 'days')} in a row.` : '';
  if (due){ const k = Math.min(due, MEM_MAX); return `<div class="card mem-c mem-home">${eb}<p style="margin:0 0 10px"><b class="mem-key">${k}</b> ${k === 1 ? 'card is' : 'cards are'} due today \u2014 about three minutes.${skt}</p><button class="btn pri" onclick="memOpen()">Start the review</button></div>`; }
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home">${eb}<p style="margin:0">${memDoneToday() ? '\u2713 Today\u2019s review is done.' : 'No cards are due today.'}${skt}${nx ? ` Next review: ${dd <= 1 ? 'tomorrow' : 'in ' + dd + ' days'}.` : ''}</p></div>`;
}

/* ---------- the review screen (an overlay on top of everything) ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('No cards are due today'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* mix the chapters */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>Today\u2019s review \u00A0 ${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">Close</button></div>
    <div class="mem-body"><p class="eyebrow">${MEM_UNIT} ${c.n} \u00B7 ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* shuffle the options so that "the second one" is never the thing remembered */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">Answer in your mind (or out loud) first, then check.</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">Show answer</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>How well did you remember it?</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">Forgot</button><button class="btn" onclick="memAns(1)">Hazy</button><button class="btn pri" onclick="memAns(2)">Got it</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? 'That\u2019s right.' : 'Take it in once more:'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">Next card</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memRate(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* a forgotten card comes round once more at the end of this session (not scored twice) */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>Today\u2019s review</span><button class="btn" onclick="memClose()">Close</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">\u2713</p><p class="mem-ques">Today\u2019s review is done</p>
    <p>You remembered ${MEM_ST.ok} of ${memPl(MEM_ST.all, 'card', 'cards')}.${r.streak.n > 1 ? ` ${r.streak.n} days in a row.` : ''}</p>
    <p class="muted">${left ? `${memPl(left, 'more card is', 'more cards are')} due \u2014 they can wait until tomorrow.` : (nx ? `Next review: ${dd <= 1 ? 'tomorrow' : 'in ' + dd + ' days'}.` : '')}</p>
    <p class="muted" style="margin:22px 0">\u201CI have hidden your word in my heart, that I might not sin against you.\u201D (Psalm 119:11)</p>
    <button class="btn pri mem-wide" onclick="memClose()">Done</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.65;overflow-wrap:break-word}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.55;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:4px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:23px;line-height:1.4;margin:0 0 8px}.mem-key{color:var(--pine);font-size:1.08em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px;white-space:normal;max-width:100%;text-align:left}.mem-top .btn{white-space:nowrap;flex:none}.mem-top span{min-width:0}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.65;overflow-wrap:break-word}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.45;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.5;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px;text-align:center!important}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px;text-align:center!important}`;
  document.head.appendChild(st);
  /* this file loads after the main script: the home page has already been drawn once, so draw it again to let "Today's review" appear */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習。
   英文頁與中文頁的 S 是分開存的、但 eco321.due 用同一個卷代號：英文頁有卡片才寫入；沒有卡片時，只清掉「自己上次寫的」，不去刪中文頁寫的。 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'), mk = 'eco321.due.en.' + id; if (n){ o[id] = by; localStorage.setItem(mk, '1'); } else if (localStorage.getItem(mk)){ delete o[id]; localStorage.removeItem(mk); } else return; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
