<div align="center">

# Xiaoliu Ren · Daoist Divination
### 小六壬 · 道系中登

**An interactive window into Chinese Daoist culture — cast a fortune by finger counting, vent at a "villain", and unwind. Installable on your phone, fully bilingual, 100% free.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-▶%20Try%20it-1f6feb?style=for-the-badge)](https://han668899.github.io/han668899/fun/)
[![License: MIT](https://img.shields.io/badge/License-MIT-d6aa53?style=for-the-badge)](LICENSE)
[![Platform](https://img.shields.io/badge/Platform-iOS%20%2F%20Android%20%2F%20HarmonyOS-7fd6a3?style=for-the-badge)](https://han668899.github.io/han668899/fun/)

> Pure front-end · Offline-ready · No data collected · **Bilingual (English / 中文)**

</div>

---

## 🌏 Why this exists

Chinese divination is thousands of years old, but most of it is locked behind language. This app is a small, playful attempt to open one door.

**Xiaoliu Ren (小六壬)** — also known as *Zhuge Maqian* (诸葛马前课, "Zhuge's Horse-Front Lesson") or *Li Chunfeng's Six-Ren Timely Lesson* (李淳风六壬时课) — is a traditional Daoist finger-counting method for reading the fortune of a matter: will it succeed, fail, come quickly, or drag on. Legend attributes it to the Han chancellor **Zhuge Liang**, who used it to make quick decisions on campaign; the Tang scholar **Li Chunfeng** codified it, and the Ming compendium ***Yuxia Ji* (玉匣记)** recorded it.

Nothing here is mysticism for its own sake. It is a compact piece of living culture — built on the **Three Talents (Heaven, Earth, Humanity)**, the **Five Phases (Wood, Fire, Earth, Metal, Water)** and their generating / restraining cycles, and six "palaces" mapped onto the fingers. We kept the **Chinese terms and pinyin** alongside the English so you can see, hear and feel the original.

Explore it, enjoy it, and if it sparks a little curiosity about Chinese culture, that's the whole point.

---

## 📖 Quick Start

**Three steps, no tech skills needed.**

| Step | What to do |
| --- | --- |
| **1. Open** | Open the live link below in your phone browser |
| **2. Install** | Menu → "Add to Home Screen" — runs full-screen, works offline, like a real App |
| **3. Language** | Tap `EN` / `中文` at the top-right to switch instantly |

🔗 **Live demo**: <https://han668899.github.io/han668899/fun/>

> **iPhone**: open in **Safari** → Share → Add to Home Screen. **Android / HarmonyOS**: system browser menu → Add to Home Screen. **Edge / WeChat / QQ** in-app browsers can't install — tap the "Copy link" button on the home page and open it in your system browser.

---

## ✨ Features

### ☯️ Finger Divination · 道门掐指
Authentic Xiaoliu Ren — read the success, fortune and timing of any matter.

- **Gregorian → lunar conversion** — pick a date and time; lunar date and the twelve double-hours are computed automatically (1900–2100)
- **Three Talents reading** — Month palace (cause), Day palace (process), Hour palace (outcome) interpreted together
- **Five Phases + six palaces** — Da'an, Liulian, Suxi, Chikou, Xiaoji, Kongwang, with pinyin and English
- **Six topic categories** — career, wealth, love, study, health, travel
- **Documented lineage** — sourced to the Ming *Yuxia Ji*; the six palaces, their elements, directions and verse are all explained

### 😤 Vent on the "Xiaoren" · 踩小人
Write a name, let it out — earn merit and coins.

> **Cultural note**: A **xiǎorén (小人)** is not simply a "villain". In Chinese culture it means a **petty, two-faced person of low character who schemes against you behind your back** — the opposite of a **jūnzǐ (君子)**, the noble person. The app explains this in-screen so the meaning isn't lost in translation.

- **Needle** — tap anywhere to stab
- **Whack** — pop-up villains, knock them down
- **Stomp** — a leather shoe, one stomp per KO
- **Combo** — crit effects every 10 hits
- **Local stats** — merit and coins accumulate on your device, starting from zero

### 🫧 Chill Corner · 解压小站
Bubble wrap, wooden fish, breathing guide, squishy ball — four calming toys.

---

## 🛠 Tech Stack

| Layer | Implementation |
| --- | --- |
| Frontend | Vanilla HTML / CSS / JavaScript, zero dependencies |
| i18n | Custom dictionary + browser-language auto-detect + one-tap toggle |
| Icons | Hand-drawn Daoist talisman (taiji, eight trigrams, cinnabar seal) via PIL |
| Audio | Web Audio API synthesized at runtime — no audio files |
| FX | Inline SVG + CSS animations |
| Lunar | 1900–2100 conversion table |
| Offline | Service Worker (network-first pages, cache-first assets) |
| Deploy | GitHub Pages |

## 📁 Structure

```
.
├── fun/
│   ├── index.html          # home (bilingual)
│   ├── liuren.html         # finger divination
│   ├── liuren-en.js        # English palace dataset
│   ├── pinch.html          # vent at the villain
│   ├── i18n.js             # bilingual i18n engine
│   ├── manifest.json       # PWA config
│   ├── sw.js               # offline cache
│   ├── icons/              # Daoist icons
│   └── assets/             # palm image
└── relax/index.html        # chill corner
```

---

## ⚠️ Disclaimer

Xiaoliu Ren is a traditional folk art; this project is for **entertainment and cultural experience only**. **Do not use it as a basis for medical, legal or financial decisions.**

---

<details>
<summary>🇨🇳 中文说明（点击展开）</summary>

**小六壬 · 道系中登** —— 一个能装到手机桌面的道系解压应用：掐指断吉凶，踩小人出气，中英双语，完全免费。

- **道门掐指**：正统小六壬（诸葛马前课 / 李淳风六壬时课），阳历自动转农历，三才合论 + 五行生克 + 六宫断语，六类精断（事业/财运/感情/学业/健康/出行）。
- **踩小人**：针扎、砸地鼠、脚踩，连击暴击，功德金钱本地累积。
- **解压小站**：泡泡纸、木鱼、呼吸引导、捏捏球。

**在线地址**：<https://han668899.github.io/han668899/fun/>
iPhone 用 Safari 打开 → 分享 → 添加到主屏幕；安卓/鸿蒙用系统浏览器菜单 → 添加到桌面。

小六壬为传统民俗文化，仅供娱乐与文化体验，请勿作为医疗、法律、财务等重大决策依据。

</details>

## License

[MIT](LICENSE) © 2026 han668899

---

<div align="center">

If this opened a small window onto Chinese culture, a **Star** ⭐ is the best thanks.

</div>
