/* ============================================================
   i18n 双语引擎 —— 小六壬·道系中登 / Xiaoliu Ren · Daoist Divination
   默认语言：中文用户=中文，其他=英文；localStorage 记忆；?lang= 覆盖
   ============================================================ */
(function (global) {
  'use strict';

  var DICT = {
    zh: {
      /* 通用 */
      'lang.toggle': 'EN',
      'lang.name': 'English',
      'app.name': '小六壬 · 道系中登',
      'app.short': '道系中登',
      'footer': '传统民俗文化，仅供娱乐与文化体验<br>解压为主 · 娱乐为辅 · 请勿作为重大决策依据 · 心宽则路广',

      /* 首页 */
      'home.seal': '壬',
      'home.title1': '小六壬 · ',
      'home.title2': '道系中登',
      'home.sub': '道门掐指断吉凶 · 踩小人出气 · 静心解压 · 全部免费',
      'home.install.btn': '📲 安装到手机桌面（像 App 一样用）',
      'home.install.hint': '点上方按钮，或浏览器菜单里选「添加到主屏幕」',
      'home.install.copy': '🔗 复制地址，换浏览器打开',
      'home.liuren.t': '道门掐指断吉凶',
      'home.liuren.tag': '正统',
      'home.liuren.d': '诸葛马前课 · 李淳风六壬时课，掐指测算成败好坏',
      'home.pinch.t': '踩小人',
      'home.pinch.tag': '免费',
      'home.pinch.d': '写下名字，针扎 / 砸地鼠 / 脚踩，功德金钱双丰收',
      'home.relax.t': '解压小站',
      'home.relax.d': '泡泡纸、木鱼、呼吸引导、捏捏球，四款静心玩法',
      'home.installed': '安装成功，去桌面找它吧 ⚡',
      'home.cancelled': '已取消安装',
      'home.copied': '地址已复制，粘贴到系统浏览器打开即可',
      'home.copyFail': '请长按地址栏手动复制',
      'home.newver': '已更新到新版本，正在刷新…',
      'home.tip.weixin': '微信内置浏览器装不了。<br>点右上「···」→「在浏览器打开」，再装到桌面',
      'home.tip.qq': 'QQ 内置浏览器装不了。<br>点右上「···」→「用浏览器打开」，再装到桌面',
      'home.tip.edge': 'Edge 手机端没有「添加到桌面」。请用系统浏览器打开本页再安装（下方一键复制地址）',
      'home.tip.ios': '用 <b>Safari</b> 打开本页 → 底部「分享」→「添加到主屏幕」',
      'home.tip.harmony': '点浏览器菜单 →「添加到桌面」；若没有，请用华为浏览器打开',
      'home.tip.default': '点浏览器菜单 →「添加到主屏幕 / 安装应用」',

      /* 踩小人 */
      'pinch.title1': '踩',
      'pinch.title2': '小人',
      'pinch.title3': ' · 出气筒',
      'pinch.sub': '把名字写上去，狠狠出气 · 功德金钱双丰收',
      'pinch.culture': '<b>何为「小人」？</b> 不是简单的「坏人」，而是<span class="cn-term">人品差、心胸狭隘、爱背后算计害你</span>的人——「君子」的反面。把这类人的名字写上去，狠狠出一口气。',
      'pinch.name.ph': '输入小人名字（职场/生活都行）',
      'pinch.name.val': '小人',
      'pinch.set': '确定',
      'pinch.mode0': '🪡 针扎',
      'pinch.mode1': '🔨 砸地鼠',
      'pinch.mode2': '👞 脚踩',
      'pinch.merit': '功德',
      'pinch.money': '金钱 ¥',
      'pinch.hits': '暴击',
      'pinch.tip0': '在小人身上点一下 = 扎一针（点哪扎哪）',
      'pinch.tip1': '点冒出来的小人，一锤子砸下去！',
      'pinch.tip2': '点小人 = 皮鞋狠踩，踩一次死一次',
      'pinch.merit.up': '功德 +1',
      'pinch.combo': '连环暴击！',
      'pinch.ouch': '哎哟！',
      'pinch.stomp': '踩死 +1 💀',

      /* 安装引导（beforeinstallprompt 后） */
      'home.install.ready': '安装后可从桌面直接打开，支持离线使用',

      /* 小六壬 */
      'lr.title': '道门掐指 · 吉凶断',
      'lr.sub': '诸葛马前课 · 李淳风六壬时课 · 正统道门测算之术',
      'lr.cred.t': '◆ 源流正统 · 有据可考',
      'lr.cred.p1': '<b>小六壬</b>，又称「诸葛马前课」「李淳风六壬时课」，相传出自汉丞相诸葛亮，为行军途中掐指速断之术；唐李淳风整理成文，明代《玉匣记》收录，是<b>道门正统占法</b>之一，与「大六壬」同源，属六壬体系中最简实用的分支。',
      'lr.cred.p2': '其术以农历月、日、时三数落宫，合<b>天、地、人三才</b>，参<b>五行生克</b>，断一事之成败、吉凶、迟速。六宫——大安、留连、速喜、赤口、小吉、空亡，环环相扣，自有章法，非江湖旁门可比。',
      'lr.cred.seal': '道法自然 · 心诚则灵',
      'lr.mode.time': '按时间起课',
      'lr.mode.num': '随心报数',
      'lr.q.label': '所问之事（写得越具体，解读越准）',
      'lr.q.ph1': '如：这个月去谈合作能成吗？',
      'lr.q.val1': '这个月去谈合作能顺利吗',
      'lr.date': '阳历日期',
      'lr.time': '时辰（几点）',
      'lr.lunar': '选择日期后，系统自动换算为农历与对应时辰',
      'lr.q.ph2': '如：这事能不能成？',
      'lr.q.val2': '这次面试能通过吗',
      'lr.numhint': '随心默想三数（月1–12、日1–30、时1–12），如报 4、12、9',
      'lr.num.ph.m': '月',
      'lr.num.ph.d': '日',
      'lr.num.ph.h': '时',
      'lr.calc': '起课 · 掐指断吉凶',
      'lr.calc.ing': '起课中 · 掐指推演…',
      'lr.calc.again': '再起一课 · 另断吉凶',
      'lr.step.rest': '静候起课',
      'lr.alt.hand': '左手掌六宫图',
      'lr.result.good': '吉卦 · 顺势可为',
      'lr.result.bad': '非吉 · 宜慎行',
      'lr.three.m': '月宫 · 起因',
      'lr.three.d': '日宫 · 过程',
      'lr.three.h': '时宫 · 结果',
      'lr.three.main': '主断',
      'lr.sec.analysis': '◆ 就你所问 · 具体分析',
      'lr.sec.mean': '◆ 卦象解读',
      'lr.sec.ying': '◆ 应期与方位',
      'lr.sec.dao': '◆ 道家建议',
      'lr.sec.advice': '◆ 实用建议',
      'lr.combo': '三才合论：',
      'lr.chip.wx': '五行',
      'lr.chip.pos': '方位',
      'lr.chip.god': '六神',
      'lr.chip.zhi': '地支',
      'lr.chip.num': '应数',
      'lr.chip.gz': '时辰',
      'lr.ying.p1': '应期：',
      'lr.ying.p2': '。方位取',
      'lr.ying.p3': '，消息或人应从该方向来（方位为辅助参考，不必拘泥字面）。起课农历：',
      'lr.ying.p4': '月',
      'lr.ying.p5': '日',
      'lr.ying.p6': '时。',
      'lr.alert.date': '请选择有效的阳历日期',
      'lr.lunar.none': '请选择阳历日期',
      'lr.lunar.range': '日期超出换算范围（1900–2100）',
      'lr.lunar.out': '对应农历：',
      'lr.lunar.auto': '（系统已自动换算）',
      'lr.foot': '小六壬为传统民俗文化，结果仅供娱乐与文化体验<br>请勿作为医疗、法律、财务等重大决策依据 · 心宽则路广',
      'lr.dot0': '大安', 'lr.dot1': '留连', 'lr.dot2': '速喜',
      'lr.dot3': '赤口', 'lr.dot4': '小吉', 'lr.dot5': '空亡',
      'lr.count.m': '数月',
      'lr.count.d': '数日',
      'lr.count.h': '数时',
      'lr.land': '落宫',
      'lr.cat.general': '综合',
      'lr.three.allgood': '三宫皆吉 · 天地人三才顺畅，此事整体顺遂，可放心推进。',
      'lr.three.two': '两吉一凶 · 大处吉、小处防，主体向好，但有一个环节需留意规避。',
      'lr.three.one': '一吉两凶 · 全靠',
      'lr.three.one2': '一宫托底，务必守住这个有利条件，否则事难成。',
      'lr.three.none': '三宫皆凶 · 时机与条件俱不到位，宁可按兵不动，静待其变。',
      'lr.wx.sheng': '生', 'lr.wx.ke': '克', 'lr.wx.bi': '比和', 'lr.wx.no': '无',
      'lr.wx.a': '月宫', 'lr.wx.b': '日宫', 'lr.wx.c': '时宫',
      'lr.wx.s1': '起因助推过程，开局有利',
      'lr.wx.k1': '起因与过程相克，开局有阻力',
      'lr.wx.b1': '前后同气，态势平稳',
      'lr.wx.n1': '前后关联不紧',
      'lr.wx.s2': '过程滋养结果，越走越顺',
      'lr.wx.k2': '过程克制结果，结局易生波折',
      'lr.wx.b2': '过程与结果同气，结局平稳',
      'lr.wx.n2': '结果与过程关联不紧',
      'lr.q.prefix': '就你问的「',
      'lr.q.mid': '」（',
      'lr.q.suffix': '类）：'
    },

    en: {
      /* Common */
      'lang.toggle': '中文',
      'lang.name': 'Chinese',
      'app.name': 'Xiaoliu Ren · Daoist Divination',
      'app.short': 'Daoist Divination',
      'footer': 'A traditional folk art, for entertainment & cultural experience only<br>Relax first, fun second · Not for major decisions · A relaxed mind opens the road',

      /* Home */
      'home.seal': '壬',
      'home.title1': 'Xiaoliu Ren · ',
      'home.title2': 'Daoist Divination',
      'home.sub': 'Daoist finger divination · Vent on the villain · Unwind · All free',
      'home.install.btn': '📲 Install to Home Screen (use like an App)',
      'home.install.hint': 'Tap the button above, or use your browser menu → "Add to Home Screen"',
      'home.install.copy': '🔗 Copy link, open in system browser',
      'home.liuren.t': 'Daoist Finger Divination',
      'home.liuren.tag': 'Authentic',
      'home.liuren.d': 'Zhuge Maqian · Li Chunfeng Liu Ren — finger counting to read outcomes',
      'home.pinch.t': 'Vent on the Villain',
      'home.pinch.tag': 'Free',
      'home.pinch.d': 'Vent on a xiaoren — the two-faced person who wrongs you: needle / whack / stomp',
      'home.relax.t': 'Chill Corner',
      'home.relax.d': 'Bubble wrap, wooden fish, breathing, squishy ball — 4 calming toys',
      'home.installed': 'Installed! Find it on your home screen ⚡',
      'home.cancelled': 'Installation cancelled',
      'home.copied': 'Link copied — paste into your system browser to install',
      'home.copyFail': 'Please long-press the address bar to copy manually',
      'home.newver': 'Updated to the latest version, refreshing…',
      'home.tip.weixin': 'WeChat\'s built-in browser can\'t install apps.<br>Tap "···" top-right → "Open in Browser", then install.',
      'home.tip.qq': 'QQ\'s built-in browser can\'t install apps.<br>Tap "···" top-right → "Open in Browser", then install.',
      'home.tip.edge': 'Edge mobile has no "Add to Home Screen". Open this page in your system browser to install (copy the link below).',
      'home.tip.ios': 'Open this page in <b>Safari</b> → tap "Share" → "Add to Home Screen"',
      'home.tip.harmony': 'Browser menu → "Add to Home Screen"; if absent, open in Huawei Browser',
      'home.tip.default': 'Browser menu → "Add to Home Screen / Install App"',

      /* Vent on the Villain */
      'pinch.title1': 'Vent on the ',
      'pinch.title2': 'Villain',
      'pinch.title3': '',
      'pinch.sub': 'Write a name, let it out · Earn merit & coins',
      'pinch.culture': '<b>What is a "xiaoren" (小人)?</b> Not just a "villain" — in Chinese culture it means a <span class="cn-term">petty, two-faced person of low character who schemes against you behind your back</span> — the opposite of a <b>jūnzǐ</b> (君子), the noble person. Write their name and let it all out.',
      'pinch.name.ph': 'Enter a name (work or life)',
      'pinch.name.val': 'Villain',
      'pinch.set': 'Set',
      'pinch.mode0': '🪡 Needle',
      'pinch.mode1': '🔨 Whack',
      'pinch.mode2': '👞 Stomp',
      'pinch.merit': 'Merit',
      'pinch.money': 'Coins ¥',
      'pinch.hits': 'Crits',
      'pinch.tip0': 'Tap the villain to stab — needle goes where you tap',
      'pinch.tip1': 'Tap the popping villains — whack them down!',
      'pinch.tip2': 'Tap the villain to stomp — one stomp, one KO',
      'pinch.merit.up': 'Merit +1',
      'pinch.combo': 'Crit streak!',
      'pinch.ouch': 'Ouch!',
      'pinch.stomp': 'KO +1 💀',

      'home.install.ready': 'Install to open from your home screen, works offline too',

      /* Liu Ren */
      'lr.title': 'Daoist Finger Divination · Fortunes',
      'lr.sub': 'Zhuge Maqian · Li Chunfeng Liu Ren · An authentic Daoist method',
      'lr.cred.t': '◆ Authentic Lineage · Documented Origin',
      'lr.cred.p1': '<b>Xiaoliu Ren</b>, also called "Zhuge\'s Horse-Front Lesson" or "Li Chunfeng\'s Six-Ren Timely Lesson", is said to originate from the Han chancellor Zhuge Liang as a quick finger-counting method used on campaigns. Li Chunfeng of the Tang codified it, and the Ming compilation <b>Yuxia Ji</b> recorded it. It is an <b>authentic Daoist divination method</b>, sharing roots with the greater Liu Ren — the simplest and most practical branch of the system.',
      'lr.cred.p2': 'It casts the lunar month, day and hour onto the six palaces, uniting the <b>Three Talents (Heaven, Earth, Humanity)</b> and weighing the <b>Five Phases\' generation and restraint</b> to judge an affair\'s success, fortune and timing. The six palaces — Da\'an, Liulian, Suxi, Chikou, Xiaoji and Kongwang — interlock by a strict method, far from mere folk fortune-telling.',
      'lr.cred.seal': 'Dao follows nature · Sincerity brings the answer',
      'lr.mode.time': 'Cast by Time',
      'lr.mode.num': 'Cast by Numbers',
      'lr.q.label': 'Your question (the more specific, the more accurate)',
      'lr.q.ph1': 'e.g. Will my business talk this month succeed?',
      'lr.q.val1': 'Will my business talk this month go well?',
      'lr.date': 'Gregorian date',
      'lr.time': 'Hour (what time)',
      'lr.lunar': 'Pick a date — the lunar date and hour are converted automatically',
      'lr.q.ph2': 'e.g. Will this work out?',
      'lr.q.val2': 'Will I pass this interview?',
      'lr.numhint': 'Quietly think of three numbers (month 1–12, day 1–30, hour 1–12), e.g. 4, 12, 9',
      'lr.num.ph.m': 'Month',
      'lr.num.ph.d': 'Day',
      'lr.num.ph.h': 'Hour',
      'lr.calc': 'Cast · Read the Fortune',
      'lr.calc.ing': 'Casting · counting on the fingers…',
      'lr.calc.again': 'Cast again · Another reading',
      'lr.step.rest': 'Awaiting the cast',
      'lr.alt.hand': 'Left palm with the six palaces',
      'lr.result.good': 'Auspicious · Favorable to act',
      'lr.result.bad': 'Inauspicious · Proceed with care',
      'lr.three.m': 'Month · Cause',
      'lr.three.d': 'Day · Process',
      'lr.three.h': 'Hour · Outcome',
      'lr.three.main': 'Main verdict',
      'lr.sec.analysis': '◆ For Your Question · Specific Reading',
      'lr.sec.mean': '◆ Reading the Palace',
      'lr.sec.ying': '◆ Timing & Direction',
      'lr.sec.dao': '◆ Daoist Counsel',
      'lr.sec.advice': '◆ Practical Advice',
      'lr.combo': 'Three Talents: ',
      'lr.chip.wx': 'Phase',
      'lr.chip.pos': 'Direction',
      'lr.chip.god': 'Six Spirits',
      'lr.chip.zhi': 'Earthly Branch',
      'lr.chip.num': 'Fate Nos.',
      'lr.chip.gz': 'Hour',
      'lr.ying.p1': 'Timing: ',
      'lr.ying.p2': '. Direction: ',
      'lr.ying.p3': ' — news or a person may come from that way (an auxiliary hint, not literal). Cast on the lunar date: ',
      'lr.ying.p4': 'm',
      'lr.ying.p5': 'd',
      'lr.ying.p6': 'h.',
      'lr.alert.date': 'Please choose a valid Gregorian date',
      'lr.lunar.none': 'Please choose a Gregorian date',
      'lr.lunar.range': 'Date out of range (1900–2100)',
      'lr.lunar.out': 'Lunar date: ',
      'lr.lunar.auto': ' (converted automatically)',
      'lr.foot': 'Xiaoliu Ren is a traditional folk art; results are for entertainment & cultural experience only<br>Not for medical, legal or financial decisions · A relaxed mind opens the road',
      'lr.dot0': "Da'an", 'lr.dot1': 'Liulian', 'lr.dot2': 'Suxi',
      'lr.dot3': 'Chikou', 'lr.dot4': 'Xiaoji', 'lr.dot5': 'Kongwang',
      'lr.count.m': 'Month',
      'lr.count.d': 'Day',
      'lr.count.h': 'Hour',
      'lr.land': 'Landed',
      'lr.cat.general': 'General',
      'lr.three.allgood': 'All three auspicious · Heaven, Earth and Humanity flow together — the matter goes smoothly; proceed with confidence.',
      'lr.three.two': 'Two auspicious, one adverse · Good overall with one detail to watch — the trend is favorable, guard that one link.',
      'lr.three.one': 'One auspicious, two adverse · Everything rests on ',
      'lr.three.one2': ' — hold fast to this favorable condition, or the matter will fail.',
      'lr.three.none': 'All three adverse · Timing and conditions are not right — better to stay still and wait for change.',
      'lr.wx.sheng': 'generates', 'lr.wx.ke': 'restrains', 'lr.wx.bi': 'harmonizes', 'lr.wx.no': 'unlinked',
      'lr.wx.a': 'Month', 'lr.wx.b': 'Day', 'lr.wx.c': 'Hour',
      'lr.wx.s1': 'the cause fuels the process — a favorable start',
      'lr.wx.k1': 'cause and process restrain each other — resistance at the start',
      'lr.wx.b1': 'same energy throughout — a steady situation',
      'lr.wx.n1': 'cause and process loosely linked',
      'lr.wx.s2': 'the process nourishes the outcome — smoother as it goes',
      'lr.wx.k2': 'the process restrains the outcome — twists near the end',
      'lr.wx.b2': 'process and outcome share energy — a steady ending',
      'lr.wx.n2': 'outcome and process loosely linked',
      'lr.q.prefix': 'Regarding "',
      'lr.q.mid': '" (',
      'lr.q.suffix': '): '
    }
  };

  /* ---------- 语言检测 ---------- */
  function detect() {
    var p = new URLSearchParams(location.search).get('lang');
    if (p) return p.toLowerCase().indexOf('zh') === 0 ? 'zh' : (p.toLowerCase().indexOf('en') === 0 ? 'en' : null) || 'en';
    try {
      var s = localStorage.getItem('dds_lang');
      if (s === 'zh' || s === 'en') return s;
    } catch (e) {}
    // 浏览器语言：中文用户中文，其余英文
    return (navigator.language || 'en').toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en';
  }

  var lang = detect();
  var listeners = [];

  function t(key) {
    var d = DICT[lang] || DICT.en;
    return (key in d) ? d[key] : (key in DICT.zh ? DICT.zh[key] : key);
  }

  /* 应用所有 data-i18n 节点 */
  function apply(root) {
    root = root || document;
    var nodes = root.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i], key = el.getAttribute('data-i18n'), v = t(key);
      if (el.hasAttribute('data-i18n-html')) el.innerHTML = v;
      else el.textContent = v;
    }
    var phs = root.querySelectorAll('[data-i18n-ph]');
    for (var j = 0; j < phs.length; j++) phs[j].setAttribute('placeholder', t(phs[j].getAttribute('data-i18n-ph')));
    var vals = root.querySelectorAll('[data-i18n-val]');
    for (var k = 0; k < vals.length; k++) vals[k].value = t(vals[k].getAttribute('data-i18n-val'));
    var alts = root.querySelectorAll('[data-i18n-alt]');
    for (var a = 0; a < alts.length; a++) alts[a].setAttribute('alt', t(alts[a].getAttribute('data-i18n-alt')));
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  }

  function setLang(l) {
    lang = (l === 'zh' || l === 'en') ? l : 'en';
    try { localStorage.setItem('dds_lang', lang); } catch (e) {}
    apply();
    updateButtons();
    listeners.forEach(function (fn) { try { fn(lang); } catch (e) {} });
  }

  function toggle() { setLang(lang === 'zh' ? 'en' : 'zh'); }

  function updateButtons() {
    var bs = document.querySelectorAll('[data-lang-toggle]');
    for (var i = 0; i < bs.length; i++) bs[i].textContent = t('lang.toggle');
  }

  function bindToggles() {
    var bs = document.querySelectorAll('[data-lang-toggle]');
    for (var i = 0; i < bs.length; i++) {
      if (bs[i]._bound) continue;
      bs[i]._bound = true;
      bs[i].addEventListener('click', toggle);
    }
    updateButtons();
  }

  function onChange(fn) { listeners.push(fn); }

  /* 页面加载完自动应用 */
  function init() {
    apply();
    bindToggles();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  global.I18N = {
    get lang() { return lang; },
    t: t,
    apply: apply,
    setLang: setLang,
    toggle: toggle,
    onChange: onChange,
    init: init,
    dict: DICT
  };
})(window);
