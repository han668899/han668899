# Show HN — Xiaoliu Ren

## Title (paste into the title field)

```
Show HN: Xiaoliu Ren – a free offline PWA that turns 1,300-year-old Chinese finger divination into an app
```

Alt title (shorter, if you prefer):

```
Show HN: A bilingual, offline PWA for Xiaoliu Ren – Chinese Daoist finger divination
```

## Post body (paste as-is)

```
Hi HN,

I built a small offline PWA around **Xiaoliu Ren (小六壬)**, a traditional Chinese
finger-counting divination method, and made it bilingual (English / 中文) so people
who don't read Chinese can actually understand what it's doing.

**Live demo:** https://han668899.github.io/han668899/fun/
**Source:** https://github.com/han668899/han668899 (MIT)

### What it does

You enter a question and a date/time. The app converts the Gregorian date to the
Chinese lunar calendar, then "counts" the lunar month, day and double-hour across
six palaces mapped onto the fingers (Da'an, Liulian, Suxi, Chikou, Xiaoji, Kongwang).
The three resulting palaces are read together with the Five Phases (Wu Xing)
generation/restraint cycle, plus a reading tailored to the topic you asked about
(career, wealth, love, study, health, travel).

There's also a "vent at the xiaoren" mini-game — a xiaoren (小人) is a petty,
two-faced person who schemes against you behind your back, the opposite of a
junzi (君子). Since most English translations just say "villain" and lose the
meaning, the app includes a short in-screen cultural note. And a chill corner
with bubble wrap / wooden fish / breathing / squishy ball.

### Why I built it

Chinese divination is thousands of years old but almost all of it is locked
behind the language. I wanted to make one small, honest window into it — keep the
Chinese terms and pinyin next to the English, explain the actual lineage
(Zhuge Liang → Li Chunfeng → the Ming *Yuxia Ji*), and be upfront that it's folk
culture for entertainment, not a life-decision tool.

### How it's built

- Vanilla HTML/CSS/JS, zero dependencies, no framework, no build step
- Custom i18n dictionary (~140 keys) + browser-language auto-detect + one-tap toggle
- Service Worker: network-first for HTML, cache-first for assets → installable and works offline
- Lunar conversion via a 1900–2100 data table
- Web Audio API synthesizes all sound effects at runtime (no audio files)
- Icons hand-drawn with PIL (taiji, eight trigrams, cinnabar seal)
- Deployed on GitHub Pages

Everything runs client-side; no data is collected or sent anywhere.

### Feedback welcome

Especially curious about two things:
1. Is the English rendering of the cultural terms (pinyin + translation) clear
   without being clunky? Native English speakers, tell me if anything reads awkward.
2. Anything broken on iOS Safari / Android / HarmonyOS PWA install — I can only test
   on a subset of devices.

Thanks for reading. Happy to answer questions.
```

## Timing & tips

- **Post 8–10am US Eastern on a weekday** (HN's most active window). Avoid weekends.
- **Title matters more than body** — don't use clickbait; HN punishes it. The one above is factual.
- **Stay in the thread for the first 2 hours** and reply to every comment. HN ranks by early engagement.
- If it doesn't take off, don't re-post — wait a week and improve based on feedback first.
- If someone flags "divination = pseudoscience", stay gracious: the app explicitly labels itself entertainment and you're sharing culture, not claiming efficacy. Don't argue.
