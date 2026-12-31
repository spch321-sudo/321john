/* 321聖經講義 · 記在心裡（mem321.js，約翰福音）
   把「讀過」變成「記住」：每章一頁記憶練習（一句帶走、三字訣、一幅畫面、闔上回想、對我說話、今天就做、講給一個人），
   再加首頁的「今日複習」——到期的卡片隔 1、3、7、21、60 天各回想一次，答得好間隔拉長，忘了就從頭來。
   資料只存在這支手機（S.mem）。與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak；題目沿用 assess321.js 的 PHP_ASSESS。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* 第幾次答對之後，隔幾天再複習 */
const MEM_MAX = 12;                         /* 一天最多幾張，約三分鐘 */
const MEM_BANK = {
  1: { ask: ["凡接待他、信他名的人，神賜給他們甚麼權柄？",12,12], cloze: ["肉身","恩典","真理"],
       keys: [["道","太初有道，道就是神，道成了肉身住在我們中間","1:1–14"],["證","約翰為光作見證，指著耶穌是神的羔羊","1:15–34"],["來","耶穌對門徒說：你們來看，安得烈、腓力都領人來","1:35–51"]],
       pic: "黑夜裡一盞燈照亮了一間小屋，門口站著一個人，伸手指向屋裡，另一個人正踏進光裡。" },
  2: { ask: ["耶穌的母親對用人說了甚麼？",5,5], cloze: ["告訴你們","你們就做","甚麼"],
       keys: [["缸","六口石缸倒滿了水，水變成了酒，顯出他的榮耀","2:1–11"],["殿","耶穌潔淨聖殿，說的是他自己身體的殿","2:12–22"],["知","耶穌知道萬人，也知道人心裡所存的","2:23–25"]],
       pic: "婚筵的角落擺著六口大石缸，一位用人正從缸裡舀出一杯深紅的酒，遞給驚訝的管筵席的人。" },
  3: { ask: ["神愛世人，甚至將甚麼賜給他們？",16,16], cloze: ["興旺","衰微"],
       keys: [["生","人若不是從水和聖靈生的，就不能進神的國，要重生","3:1–8"],["愛","神愛世人，甚至將他的獨生子賜給他們","3:9–21"],["興","約翰說：他必興旺，我必衰微","3:22–36"]],
       pic: "夜裡一盞油燈旁，一位老者與耶穌對坐；窗外的風吹動樹葉，遠處天色漸漸亮了。" },
  4: { ask: ["神是個靈，拜他的必須怎樣拜他？",24,24], cloze: ["心靈","誠實"],
       keys: [["水","耶穌所賜的活水，要在人裡頭成為泉源，直湧到永生","4:1–15"],["拜","神是個靈，拜他的必須用心靈和誠實拜他","4:16–26"],["信","撒馬利亞人與大臣一家，都因耶穌的話信了","4:27–54"]],
       pic: "正午的井邊，一位婦人放下水罐，轉身向城裡跑去；井旁坐著一位疲倦的旅人，面帶微笑。" },
  5: { ask: ["聽耶穌的話、又信差他來者的，有甚麼？",24,24], cloze: ["看見父所做的","子也照樣做"],
       keys: [["痊","耶穌問病了三十八年的人：你要痊癒嗎？起來走吧","5:1–15"],["子","子憑著自己不能做甚麼，惟有看見父所做的","5:16–30"],["證","約翰、父、耶穌的作為和聖經，都為耶穌作見證","5:31–47"]],
       pic: "池邊的長廊下，一位躺了許久的人扶著牆慢慢站起，肩上扛著自己的褥子，一旁有一隻伸出的手。" },
  6: { ask: ["耶穌說，他就是甚麼？到他這裡來、信他的人會怎樣？",35,35], cloze: ["生命的糧","必定不餓","永遠不渴"],
       keys: [["餅","孩童的五餅二魚，經耶穌祝謝，餵飽了五千人","6:1–15"],["糧","我就是生命的糧，到我這裡來的必定不餓","6:22–59"],["歸","許多人退去，彼得說：你有永生之道，我們還歸從誰","6:60–71"]],
       pic: "草地上坐滿了人，一個孩子雙手捧著幾個大麥餅和兩條小魚，遞向一雙伸出來的手。" },
  7: { ask: ["節期的末日，耶穌站著高聲說了甚麼？",37,37], cloze: ["渴了","到我這裡來","喝"],
       keys: [["時","我的時候還沒有到，耶穌照著父的時候行事","7:1–13"],["志","人若立志遵著神的旨意行，就必曉得這教訓出於神","7:14–24"],["渴","人若渴了，可以到我這裡來喝，從腹中流出活水的江河","7:25–53"]],
       pic: "節期的末日，殿院裡人聲鼎沸，一位站著的人高聲呼喊，人群中有人舉起了空的水瓶。" },
  8: { ask: ["耶穌說，你們必曉得甚麼，這會叫你們得以怎樣？",32,32], cloze: ["真理","自由"],
       keys: [["赦","耶穌對行淫時被拿的婦人說：我也不定你的罪","8:1–11"],["光","我是世界的光，跟從我的，就不在黑暗裡走","8:12–30"],["自","你們必曉得真理，真理必叫你們得以自由","8:31–59"]],
       pic: "殿院的地上有人彎腰用指頭畫字，石頭一塊塊落在地上，一位婦人抬起頭，面前是一道晨光。" },
  9: { ask: ["那人說，有一件事他知道，是甚麼事？",25,25], cloze: ["眼瞎的","能看見了"],
       keys: [["泥","耶穌用泥抹瞎子的眼睛，叫他去西羅亞池子洗","9:1–12"],["證","他說：有一件事我知道，從前眼瞎，如今能看見了","9:13–34"],["拜","耶穌向他顯明自己，他說：主啊，我信！就拜耶穌","9:35–41"]],
       pic: "一個人在池邊洗臉，水珠從臉上滴下，他睜開眼睛，第一次看見清晨的天空和遠處的人。" },
  10: { ask: ["好牧人為羊做甚麼？",11,11], cloze: ["好牧人","為羊捨命"],
       keys: [["門","我就是門，凡從我進來的必然得救","10:1–9"],["牧","我是好牧人，為羊捨命，羊得生命並且得的更豐盛","10:10–21"],["羊","我的羊聽我的聲音，誰也不能從我手裡把他們奪去","10:22–42"]],
       pic: "清晨的羊圈，一位牧人站在門口，輕聲叫著名字，羊群一隻一隻走出圈，跟在他後面。" },
  11: { ask: ["耶穌說，復活在誰，生命也在誰？",25,25], cloze: ["復活在我","生命也在我","必復活"],
       keys: [["愛","主啊，你所愛的人病了，耶穌素來愛馬大、馬利亞和拉撒路","11:1–16"],["信","耶穌對馬大說：復活在我，生命也在我，你信這話嗎","11:17–27"],["出","耶穌哭了，又大聲呼叫：拉撒路出來","11:28–44"]],
       pic: "一座洞口的石頭被挪開，晨光照進墳墓，一個裹著白布的人正慢慢走出來，旁邊有人伸手去解布條。" },
  12: { ask: ["耶穌說，一粒麥子若是死了，會怎麼樣？",24,24], cloze: ["一粒麥子","許多子粒"],
       keys: [["膏","馬利亞用極貴的香膏抹耶穌的腳","12:1–11"],["王","耶穌騎著驢駒進耶路撒冷，眾人稱他為以色列王","12:12–19"],["麥","一粒麥子不落在地裡死了，仍舊是一粒，死了就結出許多子粒","12:20–36"]],
       pic: "一粒麥子落進泥土，旁邊一株嫩芽正在長高，遠處的田野結滿了金黃的穗子。" },
  13: { ask: ["耶穌給門徒作了甚麼，叫他們照著去做？",15,15], cloze: ["榜樣","照著我向你們所做的","去做"],
       keys: [["洗","耶穌脫了衣服，拿手巾束腰，洗門徒的腳","13:1–11"],["榜","我給你們作了榜樣，叫你們照著我向你們所做的去做","13:12–17"],["愛","賜給你們一條新命令：彼此相愛，像我愛你們一樣","13:31–38"]],
       pic: "一個銅盆放在地上，一雙手握著手巾，輕輕擦乾另一個人的腳，旁邊的燈光溫暖而安靜。" },
  14: { ask: ["耶穌說，若不藉著他，沒有人能怎樣？",6,6], cloze: ["道路","真理","生命"],
       keys: [["處","我父的家裡有許多住處，我去為你們預備地方","14:1–4"],["路","我就是道路、真理、生命，人看見了我就是看見了父","14:5–14"],["靈","父另外賜給你們保惠師，並留下平安給你們","14:15–31"]],
       pic: "一條筆直的小路通向山上的一間亮著燈的大房子，門半開著，路旁有一個人牽著另一個人的手。" },
  15: { ask: ["常在耶穌裡面、耶穌也常在他裡面的人，會怎樣？",5,5], cloze: ["葡萄樹","枝子","多結果子"],
       keys: [["樹","我是葡萄樹，你們是枝子，常在我裡面就多結果子","15:1–8"],["愛","你們要彼此相愛，像我愛你們一樣，我稱你們為朋友","15:9–17"],["證","世人若恨你們，聖靈要為我作見證，你們也要作見證","15:18–27"]],
       pic: "一株大葡萄樹的主幹粗壯，枝子垂著一串串成熟的葡萄，一隻手輕輕托住最低的那一串。" },
  16: { ask: ["耶穌說，在世上你們有苦難，但可以放心，因為他怎樣？",33,33], cloze: ["平安","苦難","勝了世界"],
       keys: [["靈","我去是與你們有益的，真理的聖靈要引導你們明白一切","16:1–15"],["喜","你們的憂愁要變為喜樂，這喜樂也沒有人能奪去","16:16–24"],["勝","在世上你們有苦難，但可以放心，我已經勝了世界","16:25–33"]],
       pic: "風雨中的海面上，一艘小船仍亮著燈，遠方雲縫裡透出一道金光，船上的人抬頭微笑。" },
  17: { ask: ["耶穌祈求，使信他的人都怎樣，叫世人可以信父差了他來？",21,21], cloze: ["合而為一","你父在我裡面","世人可以信"],
       keys: [["榮","父啊，時候到了，願你榮耀你的兒子；認識真神就是永生","17:1–5"],["守","求你保守他們脫離那惡者，用真理使他們成聖","17:6–19"],["一","使他們都合而為一，叫世人可以信你差了我來","17:20–26"]],
       pic: "一個人舉目望天，雙手攤開禱告；身後站著十幾個人，手臂彼此搭著肩，連成一圈。" },
  18: { ask: ["耶穌說，他為此而生，也為此來到世間，是為了甚麼？",37,37], cloze: ["給真理作見證","屬真理的人","聽我的話"],
       keys: [["園","耶穌在園子裡，說我就是，他們退後倒在地上","18:1–11"],["認","彼得在大祭司的院子裡，三次不承認是耶穌的門徒","18:12–27"],["國","我的國不屬這世界，我為真理作見證","18:28–40"]],
       pic: "夜裡的園子，火把的光照著一排人，一位站在中間的人平靜地說話，旁邊有一把落在地上的刀。" },
  19: { ask: ["耶穌嘗了那醋，就說了甚麼？",30,30], cloze: ["成了","低下頭","交付神"],
       keys: [["審","彼拉多將耶穌鞭打，兵丁給他戴荊棘冠冕，彼拉多說：你們看這個人","19:1–16"],["架","耶穌背著自己的十字架，到髑髏地被釘在十字架上","19:17–27"],["成","耶穌說：成了！便低下頭，將靈魂交付神","19:28–42"]],
       pic: "山丘上立著三個十字架，中間那一個頭上掛著牌子，天空的雲從縫中透出微光。" },
  20: { ask: ["耶穌對多馬說，那沒有看見就信的人怎樣？",29,29], cloze: ["看見了我才信","沒有看見就信","有福了"],
       keys: [["空","七日的第一日清早，石頭挪開，墳墓裡只剩細麻布","20:1–10"],["見","馬利亞聽見耶穌叫她的名，說：我已經看見了主","20:11–23"],["信","多馬說：我的主！我的神！記這些事要叫你們信","20:24–31"]],
       pic: "清晨的墳墓口，石頭被挪開，一位婦人站在光裡轉身，另一個人正對她輕輕叫著她的名字。" },
  21: { ask: ["耶穌對彼得說，不管別人將來如何，彼得應當怎樣？",22,22], cloze: ["與你何干","你跟從我吧"],
       keys: [["網","耶穌叫門徒把網撒在船的右邊，滿了大魚，網卻沒有破","21:1–14"],["愛","耶穌三次問彼得：你愛我嗎？並說：餵養我的羊","21:15–19"],["隨","耶穌對彼得說：你跟從我吧","21:20–25"]],
       pic: "湖邊的清晨，岸上有炭火在燒，一位站著的人正遞給剛上岸的人一塊熱餅，船上的網滿滿的。" }
};
const MEM_TIPS = [
  ['闔上再想', '讀十遍不如闔上課文想一遍。想不起來也沒關係，「用力想」的那一下，正是記憶在生根。'],
  ['隔幾天再想', '剛讀完的一兩天忘得最快。在快忘未忘的時候拉回來一次，就能記得更久，所以複習要隔 1、3、7、21、60 天。'],
  ['少就是多', '一章只帶走一句金句、三個字。抓得住的，才帶得走。'],
  ['配一幅畫面', '文字加上畫面，記憶就多一個把手。想到那個畫面，經文就跟著回來。'],
  ['連到自己', '問一句「這跟我有甚麼關係」。與自己生命有關的，心會自動留下來。'],
  ['講給一個人', '能講給別人聽，才是真的懂了。講的時候，自己記得最牢。'],
  ['睡前三十秒', '睡前把金句在心裡過一遍，睡著的時候，大腦會替你把它存好。']
];

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memRef(n){ return String(meta(n).mv.r).replace(/(\d+)--(\d+)/g,function(m,a,b){return a===b?a:a+'\u2013'+b;}).replace(/^約/, '約翰福音 '); }
function memAskRef(n){ const k = MEM_BANK[n].ask; return '約翰福音 ' + n + ':' + k[1] + (k[2] > k[1] ? '–' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(''); }   /* 答案直接取經文（和合本），不另外改寫 */
function memAskHtml(n){ return `<p style="margin:0">「${esc(memAskTxt(n))}」</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){ try { return (PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; } catch(e){ return []; } }
function memBlank(n){ let t = meta(n).mv.t; MEM_BANK[n].cloze.forEach(w => { t = t.replace(w, '\u0001' + w + '\u0002'); }); return t; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = ref.slice(0, i), cv = ref.slice(i + 1);   /* 章節也要記：出處一起挖空 */
  return esc(memBlank(n)).replace(/\u0001([^\u0002]*)\u0002/g, (m, w) => open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${'＿'.repeat(Math.max(2, w.length))}</span>`)
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">＿:＿</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }

/* ---------- 卡片 ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => a.push('q' + i)); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = id.split('.'), n = +p[0], k = p[1], b = MEM_BANK[n], m = meta(n);
  if (k === 'v') return { n, kind:'self', tag:'金句', q:`第 ${n} 章的金句怎麼說？連章節一起背出來。`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'章節', q:`「${m.mv.t}」這句話在聖經哪一卷、第幾章第幾節？`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'三字訣', q:`第 ${n} 章的三個字是哪三個？各代表甚麼？`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'經文回想', q:b.ask[0] + '（第 ' + n + ' 章）', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'回想題', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('已加入複習，明天開始'); render();
}
function memGrade(id, g){   /* g：2 記得　1 模糊　0 忘了 */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- 每章的「記憶」分頁 ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* 遮幾個字 →（看答案）整句顯示 →（再全部遮起來）整句遮住 →（看答案）整句顯示 … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = '看答案'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = '再全部遮起來'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* 點金句：整句遮住／恢復 */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + '。' + memRef(n), '本章金句'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `【約翰福音 第 ${n} 章　${m.t}】\n「${m.mv.t}」（${memRef(n)}）\n三個字：${b.keys.map(x => x[0] + '—' + x[1]).join('；')}\n`;
  if (st.rec.trim()) t += `我的領受：${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `今天就做：${st.when.trim() || '＿＿'}的時候，我要${st.act.trim() || '＿＿'}。\n`;
  t += '—— 321約翰福音講義';
  try { if (S.set.sc && typeof toSC === 'function') t = toSC(t); } catch(e){}
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('已複製，貼給你想分享的那一位'); return; } catch(e){}
  prompt('請複製下面的內容', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">想好了，看答案</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">一　一句帶走</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">點一下，金句和章節就一起遮住，試著連章節背出來；再點一下恢復。</p>
    <p class="muted" style="margin:0 0 6px">遮住幾個字和章節，先在心裡補上，再看答案：</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">看答案</button><button class="btn" onclick="memSay(${n})">🔊 聽金句</button></div></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">二　三字訣</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('<span class="muted">、</span>')}</p>
    <p class="muted" style="margin:0 0 4px">先想每個字代表甚麼，再點開。點答案可以再遮住。</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${x[0]}</b>　是甚麼？</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">三　一幅畫面</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">閉上眼睛，把這幅畫面在心裡看一遍。</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">四　闔上回想</p><p class="muted" style="margin:0 0 4px">不翻課文，先說出來（說出聲音更好），再看答案。想不起來也沒關係。</p>
    <p class="muted sm" style="margin:0 0 4px">看過答案後，點一下答案就遮住，默想、說出來；再點一下，對照自己說的對不對。</p>
    ${ask('1　' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2　用自己的話說：這一章最重要的一件事是甚麼？', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3　這一章要我這一週做甚麼？', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">五　對我說話</p><p class="muted" style="margin:0 0 8px">這一章，神對我說了甚麼？寫一句就好。</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="這一章，我最大的領受是……">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">六　今天就做</p><p class="muted" style="margin:0 0 8px">講好時間和地方，就容易做到。</p>
    <p style="margin:0 0 6px">今天</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="例如：晚飯後、開會前" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">的時候，我要</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="例如：向太太說一句感謝" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">七　講給一個人</p><p class="muted" style="margin:0 0 10px">把金句、三個字和你的領受，傳給你的「2」或小家。講過一次，自己記得最牢。</p>
    <button class="btn" onclick="memShare(${n})">分享這一章</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">八　隔幾天再想一次</p>`
    + (st.on ? `<p style="margin:0 0 10px">✓ 這一章已加入複習。到期的卡片會出現在首頁「今日複習」。</p><button class="btn" onclick="go('today')">回首頁</button>`
             : `<p style="margin:0 0 10px">把這一章加入「今日複習」：明天、第 3 天、第 7 天、第 21 天、兩個月後，各回想一次，每次約三分鐘。</p><button class="btn pri" onclick="memOn(${n})">加入每日複習</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">睡前三十秒：今晚睡前，把金句在心裡過一遍。</p></div>`;
  h += `<details class="card mem-c"><summary><b>為甚麼這樣記得住？七個要訣</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}　${t[0]}</b><br><span class="muted">${t[1]}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">方法只是鬆土澆水，叫真理生根結果的是聖靈。「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p></details>`;
  return h + '</div>';
}
/* 講義分頁最後的提要卡 */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n);
  return `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">記在心裡</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">點金句可連章節一起遮住／恢復</p>
    <p style="margin:0 0 12px">三個字：${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('、')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">做這一課的記憶練習</button>
    <p class="muted sm" style="margin:10px 0 0">讀完先別走：闔上課文想一遍，比再讀一遍記得更久。</p></div>`;
}
/* 首頁的「今日複習」 */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length;
  if (!total) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">讀過容易忘。讀完一章，到那一章的「記憶」分頁做一次練習，再加入複習，真理就一步步存在心裡。</p><button class="btn" onclick="go('course',${S.last || 1},'mem')">看第 ${S.last || 1} 章的記憶練習</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0;
  if (due) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">今天有 <b class="mem-key">${Math.min(due, MEM_MAX)}</b> 張卡片到期，約三分鐘。${sk ? `已連續 ${sk} 天。` : ''}</p><button class="btn pri" onclick="memOpen()">開始複習</button></div>`;
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0">${memDoneToday() ? '✓ 今天的複習做完了。' : '今天沒有到期的卡片。'}${sk ? `已連續 ${sk} 天。` : ''}${nx ? `下一次：${dd <= 1 ? '明天' : dd + ' 天後'}。` : ''}</p></div>`;
}

/* ---------- 複習畫面（蓋在最上層） ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('今天沒有到期的卡片'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* 不同章混著複習 */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>今日複習　${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body"><p class="eyebrow">第 ${c.n} 章 · ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* 選項每次換位置，免得只記住「第幾個」 */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">先在心裡（或開口）回答，再看答案。</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">看答案</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>你記得多少？</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">忘了</button><button class="btn" onclick="memAns(1)">模糊</button><button class="btn pri" onclick="memAns(2)">記得</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? '答對了。' : '再記一次：'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">下一張</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memGrade(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* 忘了的，這一輪最後再看一次（不重複計分） */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>今日複習</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">✓</p><p class="mem-ques">今天的複習做完了</p>
    <p>${MEM_ST.all} 張裡記得 ${MEM_ST.ok} 張。${r.streak.n > 1 ? `已連續 ${r.streak.n} 天。` : ''}</p>
    <p class="muted">${left ? `還有 ${left} 張到期，可以明天再做。` : (nx ? `下一次複習：${dd <= 1 ? '明天' : dd + ' 天後'}。` : '')}</p>
    <p class="muted" style="margin:22px 0">「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p>
    <button class="btn pri mem-wide" onclick="memClose()">完成</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.75}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.7;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:2px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:30px;margin:0 0 6px}.mem-key{color:var(--pine);font-size:1.12em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.75}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.6;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.6;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px}`;
  document.head.appendChild(st);
  /* 本檔比主程式晚載入：首頁已經畫過一次，補畫一次讓「今日複習」出現 */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'); if (n) o[id] = by; else delete o[id]; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
