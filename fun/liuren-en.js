/* ============================================================
   Liu Ren (小六壬) — English cultural dataset
   Keeps Chinese terms + pinyin so Western readers feel the origin.
   Structure mirrors the Chinese GONG / CATS in liuren.html.
   ============================================================ */
(function (global) {
  'use strict';

  /* 六宫 Six Palaces */
  var GONG = [
    {
      name: 'Da\'an · Great Peace', ji: true,
      wx: '木', wxEn: 'Wood', pos: 'East', god: 'Azure Dragon', zhi: 'Yin / Mao',
      num: '1, 5, 7', ying: 'Within ten days to half a month — hold your ground',
      brief: 'All is steady — guard, don\'t charge',
      verse: 'When the body is still, Wood and the Azure Dragon rule; affairs answer to 1, 5, 7. The verse says: Great Peace makes all things flourish; seek wealth to the southwest (Kun); lost things are not far; the home stays safe; the traveler has not yet set out; the sick are out of danger; the general returns to his fields — ponder this carefully.',
      mean: 'Da\'an means stillness and safety. The situation is stable, the foundation firm, and things go smoothly when you follow the natural order. This is a time to guard rather than charge, to steady rather than rush. Like a spring seed — seemingly still, yet rooting and gathering strength underground. Its fortune lies in "stability", not in "gain": not a windfall, but a life without turbulence.',
      dao: 'Laozi said: "Attain the utmost emptiness, keep firmly to stillness." The Da\'an palace teaches you to guard the calm within. No forcing, no anxiety. Act in harmony with the way, content with your place — blessing comes of itself. "Through non-action, nothing is left undone." This stillness is the most powerful motion.',
      advice: 'Push current matters as planned — no need to overreach. Good for consolidating gains, tending relationships, and strengthening foundations. Partnerships prove reliable. In finance, prefer conservative management over speculation. Remember: guard, don\'t charge — to move now is to accomplish nothing.',
      encourage: 'The ground beneath you is firmer than you think. Walk each step with ease — good things arrive in their own time. 🌿'
    },
    {
      name: 'Liulian · Lingering', ji: false,
      wx: '水', wxEn: 'Water', pos: 'North (four corners)', god: 'Dark Warrior', zhi: 'Chen / Xu / Chou / Wei',
      num: '2, 8, 10', ying: 'Delayed — no fixed date can be set',
      brief: 'Matters drag and tangle',
      verse: 'When the soldier has not returned, Water and the Dark Warrior rule; affairs answer to 2, 8, 10. The verse says: Lingering makes success hard; your aim stays unclear; official matters should be slowed; the traveler has not come back; lost things lie to the south; urge them urgently and you succeed. Beware quarrels; people are merely ordinary.',
      mean: 'Liulian means delay and attachment. Matters drag, tangle, and hang unresolved — like water meeting an obstacle, winding its way forward. Hurry is useless; the more you push, the slower it goes. Wait patiently for conditions to ripen, or look back for what you neglected. Remember: the "delay" of Liulian is not "never" — a turn will come, only not in haste.',
      dao: 'The Daodejing says: "He who stands on tiptoe does not stand firm; he who strides too far does not walk far." Liulian reminds you: slowing down is also a kind of progress. Still water runs deep — give time a little time, and the truth surfaces on its own.',
      advice: 'Progress is slow — avoid forcing it. Good for reviewing, supplying missing conditions, and waiting for the moment. Watch for misunderstandings and sharp words; hold back a third of what you want to say. Avoid large financial commitments — observe first. Don\'t read "delay" as "failure"; patience is the key to this reading.',
      encourage: 'A pause is not a stop — it is waiting for a better hour. Hold steady; the turn comes on the far side of patience. 💧'
    },
    {
      name: 'Suxi · Swift Joy', ji: true,
      wx: '火', wxEn: 'Fire', pos: 'South', god: 'Vermilion Bird', zhi: 'Si / Wu',
      num: '3, 6, 9', ying: 'News within 3, 6 or 9 days',
      brief: 'Joy at the door — the time is ripe',
      verse: 'When the man arrives, Fire and the Vermilion Bird rule; affairs answer to 3, 6, 9. The verse says: Swift Joy brings happiness; seek wealth to the south; lost things at Shen, Wei or Wu; find them from someone on the road; official matters gain blessing; the sick suffer no harm; fields, flocks and harvests are auspicious; the traveler sends word.',
      mean: 'Suxi means swift and joyful. News comes quickly, the moment is ripe, joy is at the door — like fire rising, unstoppable. Decide fast and act fast; seize the opening before you, for hesitation loses it. Yet the fire of Swift Joy burns fierce but fades fast — it wins quickly and passes quickly, so use it for time-sensitive matters.',
      dao: 'The Book of Changes says: "The noble one acts the moment he sees the opening — he does not wait a whole day." Suxi tells you: when opportunity knocks, don\'t over-analyze — take the first step. When the fire is hot enough, it is time to add wood.',
      advice: 'The timing favors you — act quickly and take the initiative. Good for advancing talks, voicing your case, and seizing chances. Good news may come. Money may come in, but take profit when it appears — live by the word "swift".',
      encourage: 'The wind has risen — hoist the sail! Your momentum is right now. Grab it; good things are already on their way. 🔥'
    },
    {
      name: 'Chikou · Red Mouth', ji: false,
      wx: '金', wxEn: 'Metal', pos: 'West', god: 'White Tiger', zhi: 'Shen / You',
      num: '4, 7, 10', ying: 'Within 4 or 7 days — or a quarrel',
      brief: 'Beware sharp words — avoid conflict',
      verse: 'When official matters turn grim, Metal and the White Tiger rule; affairs answer to 4, 7, 10. The verse says: Red Mouth means quarrels — guard against lawsuits; seek lost things at once; the traveler is alarmed; chickens and dogs act strange; the sick are toward the west; beware curses and slander, and fear contagion.',
      mean: 'Chikou means contention and caution — arguments, misunderstandings, and the need for great care. Like metal\'s edge, it cuts others and cuts yourself. Guard your words and steps; avoid the clash of egos. Read Red Mouth with measure: say "beware sharp words", not "lawsuit is certain" — the weight depends on the question.',
      dao: 'Laozi said: "The highest good is like water — water benefits all things and does not contend." Too much edge invites a break; too hasty a word invites trouble. Chikou teaches softness overcoming hardness — stepping back is not losing; it saves your strength for what truly matters.',
      advice: 'Watch words and deeds — avoid argument and conflict. In important talks, listen more, speak less; put things in writing. Avoid signing high-risk deals. Control spending and guard against sudden loss. Take extra care when traveling — avoid bumps and disputes.',
      encourage: 'Guard your tongue, and you guard your blessing. Turn this restraint into strength for next time. Gold still shines — no need to prove it this instant. 🛡️'
    },
    {
      name: 'Xiaoji · Lesser Fortune', ji: true,
      wx: '木', wxEn: 'Wood', pos: 'Southeast', god: 'Six Harmonies', zhi: 'Hai / Zi',
      num: '1, 5, 7', ying: 'Answer within days — even the same day',
      brief: 'Harmony and help — a benefactor appears',
      verse: 'When the man comes rejoicing, Wood and the Six Harmonies rule; affairs answer to 1, 5, 7. The verse says: Lesser Fortune is most auspicious; good talk on the road; a woman brings news; lost things lie to the southwest; the traveler arrives at once; trade is strong; all things harmonize; the sick pray to heaven.',
      mean: 'Xiaoji means harmony and union — cooperation, a helping hand, matters turning favorable. Like wood growing, life comes of following nature. Its fortune lies in "harmony", not "speed": the most complete of the six palaces, suited to reconciliation, completion, and outcomes where both sides come through well.',
      dao: '"Blend the light, join the dust — shine without dazzling." Lesser Fortune prizes the harmony in all things: with others, with events, with yourself. Daoism says "the highest virtue is not conscious of virtue" — the quiet helper often appears just when you are not showing off.',
      advice: 'Good for cooperation, communication, and asking favors. Fit for negotiation, coordination, and finding support. Signs of good news or a benefactor. Finances improve steadily — favor stable returns. Hold the word "harmony" and all things become negotiable.',
      encourage: 'Helpers are often at your side; kindness always echoes back. Stay gentle and sincere — your good relations are your greatest asset. 🍀'
    },
    {
      name: 'Kongwang · Emptiness', ji: false,
      wx: '土', wxEn: 'Earth', pos: 'Center', god: 'Hook Chen', zhi: 'Si / Hai',
      num: '3, 6, 9', ying: 'No set time — nothing yet in place',
      brief: 'Matters come to naught — watch and wait',
      verse: 'When news grows rare, Earth and Hook Chen rule; affairs answer to 3, 6, 9. The verse says: Emptiness makes affairs short-lived; women act strange; seeking wealth brings no gain; the traveler meets trouble; lost things cannot be found; official matters bring sentence; the sick meet dark spirits — pray for relief and safety.',
      mean: 'Kongwang means emptiness and stopping — conditions are not ripe, news is unclear, matters fall through or prove futile. Like earth\'s heavy stillness, nothing has sprung yet. But Emptiness has a second layer — "a false alarm": things look frightening, yet often end as much ado about nothing. Remember: don\'t declare "it\'s over" — check whether the month and day palaces offer a lucky backstop.',
      dao: '"The greatest square has no corners; the greatest vessel is finished last." Emptiness is no ending — it signals your time has not come. Rather than exhaust yourself on unripe matters, return to yourself and gather strength. Empty and open, you make room for new possibility.',
      advice: 'No result yet — avoid adding investment. Good for pausing, reflecting, and changing direction. Avoid major decisions. In finance, conservatism wins — holding what you have is already a gain. If month and day are auspicious: "empty now, but it can be made up later".',
      encourage: 'What looks like emptiness is making room for something better. Emptying is how you refill — hope is always here. 🌱'
    }
  ];

  /* 分类解读 Category readings — 6 categories × 6 palaces */
  var CATS = [
    { key: 'Career', re: /work|career|job|promotion|interview|boss|manager|colleague|position|resign|transfer|project|report|interview/i,
      map: [
        'Da\'an: Your work foundation is solid — advance the current project at its own pace; now is not the time to jump ship or push aggressively. Holding your gains is the win.',
        'Liulian: Work drags and repeats; projects stall. Don\'t rush — supply missing conditions and smooth relations first. Beware office gossip.',
        'Suxi: Career chances come fast — step up and speak up; interviews and talks favor you. Good news may come; seize the opening.',
        'Chikou: Guard against workplace quarrels — listen more, speak less, keep important exchanges in writing. Don\'t clash with colleagues or bosses; beware of two-faced people who scheme behind your back.',
        'Xiaoji: Good for cooperation and asking favors; teamwork flows, a benefactor appears. Fit for coordination and gathering resources — harmony breeds gain.',
        'Kongwang: This matter has no result yet — don\'t force it or add investment. Build your skills first; act when conditions ripen.'
      ]},
    { key: 'Wealth', re: /money|wealth|invest|business|trade|deal|contract|income|lottery|stock|finance|borrow|lend|profit|return/i,
      map: [
        'Da\'an: Your treasury is secure — favor conservative management and holding; avoid speculation. Slow is steady.',
        'Liulian: Money returns slowly; watch investments and avoid large commitments. Guard against late payment.',
        'Suxi: Money comes in — seeking wealth favors you, but take profit when it appears; quick in, quick out, no greed.',
        'Chikou: Guard against sudden loss; control spending; avoid high-risk contracts; beware disputes over money.',
        'Xiaoji: Finances improve; wealth through cooperation; steady progress — fit for stable returns and monetizing contacts.',
        'Kongwang: Wealth is hard to gain; investment may come to naught. Hold what you have; pause investing and lending.'
      ]},
    { key: 'Love', re: /love|relationship|romance|marry|marriage|partner|breakup|get back|dating|proposal|crush|like someone/i,
      map: [
        'Da\'an: Love is stable — nurture it naturally, avoid upheaval. Steadiness is blessing.',
        'Liulian: Love tangles and repeats; the heart can\'t decide. Don\'t force a showdown — give each other time.',
        'Suxi: Love advances; confessing and talking favor you; good news comes soon. Be a little bolder.',
        'Chikou: Guard against lovers\' quarrels — hold back a third of what you want to say; listen more, avoid impulsive words.',
        'Xiaoji: Love harmonizes; reconciliation and good news; fit for mending and building understanding.',
        'Kongwang: Love stalls or falls through — don\'t force it; care for yourself first; let it come naturally.'
      ]},
    { key: 'Study', re: /exam|study|learn|certificate|qualification|grade|thesis|read|graduate|test|revision/i,
      map: [
        'Da\'an: Study foundation is solid — follow the plan; steady, steady work wins. Avoid fits and starts.',
        'Liulian: Study drags and distracts; progress is slow. Reset the rhythm and patch the gaps.',
        'Suxi: Study breaks through; efficiency rises; good for a final sprint. Ride the momentum.',
        'Chikou: Guard against distraction and self-doubt; stop overthinking; work through problems methodically.',
        'Xiaoji: A helper guides your study; the method works — good for asking, exchanging, and filling gaps.',
        'Kongwang: You can\'t focus now — reset first; pause the assault and shore up the basics.'
      ]},
    { key: 'Health', re: /health|illness|sick|body|surgery|checkup|symptom|unwell|recover|medical|exam/i,
      map: [
        'Da\'an: The body is steady — keep regular habits; no serious issue. Rest easy.',
        'Liulian: Illness repeats — recuperate patiently with follow-ups; don\'t rush recovery.',
        'Suxi: Health improves; recovery is quick — favor active treatment and exercise. Good news may come.',
        'Chikou: Mind small aches and pains; follow the doctor; no random medicine, no delay. Caution is best.',
        'Xiaoji: The body improves — good for recuperation and consulting a doctor; a calm mind aids recovery.',
        'Kongwang: Symptoms are unclear — get checked and confirmed first; don\'t guess; see a doctor promptly.'
      ]},
    { key: 'Travel', re: /travel|trip|business trip|move house|journey|drive|flight|car|out|commute/i,
      map: [
        'Da\'an: Travel is safe and smooth — go as planned; no changes needed.',
        'Liulian: Schedules delay and repeat — allow extra time; guard against last-minute changes.',
        'Suxi: Travel goes well — smooth sailing; good for a spontaneous trip; a fine experience.',
        'Chikou: Watch safety and quarrels while traveling; follow the rules; avoid bumps and disputes.',
        'Xiaoji: Travel brings companions and help — smooth going; good to go together.',
        'Kongwang: Plans may change or cancel — consider rescheduling; arrange carefully.'
      ]}
  ];

  var DEFAULT_MAP = [
    'Da\'an: All is steady — things go smoothly in their own order; guard, don\'t charge.',
    'Liulian: Matters drag and repeat — wait patiently and supply the missing conditions.',
    'Suxi: Timing favors you — act quickly; good news is coming.',
    'Chikou: Watch words and deeds — guard against quarrels; avoid sharp edges.',
    'Xiaoji: Harmony and success — a benefactor appears; advance gently.',
    'Kongwang: Conditions are unripe — pause and watch; don\'t force it.'
  ];

  function detectCat(q) {
    for (var i = 0; i < CATS.length; i++) if (CATS[i].re.test(q)) return CATS[i];
    return { key: 'General', map: DEFAULT_MAP };
  }

  function comboJudgement(mi, di, hi) {
    var arr = [mi, di, hi], j = arr.map(function (i) { return GONG[i].ji; });
    var nj = j.filter(Boolean).length;
    if (nj === 3) return { txt: 'All three auspicious · Heaven, Earth and Humanity flow together — the matter goes smoothly; proceed with confidence.', good: true };
    if (nj === 2) return { txt: 'Two auspicious, one adverse · Good overall with one detail to watch — the trend is favorable, guard that one link.', good: true };
    if (nj === 1) return { txt: 'One auspicious, two adverse · Everything rests on ' + GONG[arr[j.indexOf(true)]].name + ' — hold fast to this favorable condition, or the matter will fail.', good: false };
    return { txt: 'All three adverse · Timing and conditions are not right — better to stay still and wait for change.', good: false };
  }

  function wuxingChain(mi, di, hi) {
    var sheng = { '木': '火', '火': '土', '土': '金', '金': '水', '水': '木' };
    var ke = { '木': '土', '土': '水', '水': '火', '火': '金', '金': '木' };
    var en = { '木': 'Wood', '火': 'Fire', '土': 'Earth', '金': 'Metal', '水': 'Water' };
    var relZh = { '生': 'generates', '克': 'restrains', '比和': 'harmonizes', '无': 'is unlinked to' };
    var a = GONG[mi].wx, b = GONG[di].wx, c = GONG[hi].wx;
    var rel = function (x, y) { return sheng[x] === y ? '生' : ke[x] === y ? '克' : x === y ? '比和' : '无'; };
    var r1 = rel(a, b), r2 = rel(b, c);
    var p1 = r1 === '生' ? 'the cause fuels the process — a favorable start' : r1 === '克' ? 'cause and process restrain each other — resistance at the start' : r1 === '比和' ? 'same energy throughout — a steady situation' : 'cause and process loosely linked';
    var p2 = r2 === '生' ? 'the process nourishes the outcome — smoother as it goes' : r2 === '克' ? 'the process restrains the outcome — twists near the end' : r2 === '比和' ? 'process and outcome share energy — a steady ending' : 'outcome and process loosely linked';
    return 'Month palace ' + en[a] + ' ' + relZh[r1] + ' Day palace ' + en[b] + ' — ' + p1 + '; Day palace ' + en[b] + ' ' + relZh[r2] + ' Hour palace ' + en[c] + ' — ' + p2 + '.';
  }

  var SHICHEN_EN = ['Zi', 'Chou', 'Yin', 'Mao', 'Chen', 'Si', 'Wu', 'Wei', 'Shen', 'You', 'Xu', 'Hai'];

  global.LIUREN_EN = {
    GONG: GONG, CATS: CATS, DEFAULT_MAP: DEFAULT_MAP,
    detectCat: detectCat, comboJudgement: comboJudgement, wuxingChain: wuxingChain,
    SHICHEN: SHICHEN_EN
  };
})(window);
