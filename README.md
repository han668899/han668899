<div align="center">

# 小六壬 · 道系中登
### Xiaoliu Ren · Daoist Divination

**一个能装到手机桌面的道系解压应用 —— 掐指断吉凶，踩小人出气，完全免费。**
**A Daoist stress-relief app for your home screen — finger-cast your fortune, vent at a villain. 100% free.**

[![在线试玩 / Live Demo](https://img.shields.io/badge/在线试玩-Live%20Demo-1f6feb?style=for-the-badge)](https://han668899.github.io/han668899/fun/)
[![License: MIT](https://img.shields.io/badge/License-MIT-d6aa53?style=for-the-badge)](LICENSE)
[![Platform](https://img.shields.io/badge/平台-iOS%20%2F%20Android%20%2F%20HarmonyOS-7fd6a3?style=for-the-badge)](https://han668899.github.io/han668899/fun/)

> 纯前端 · 可离线 · 不收集数据 · 中英双语
> Pure front-end · Offline-ready · No data collected · **Bilingual (中文 / English)**

</div>

---

## 📖 使用教程 / Quick Start

**三步上手，无需任何基础。三步，no tech skills needed.**

| 步骤 / Step | 中文 | English |
| --- | --- | --- |
| **1. 打开** | 手机浏览器打开下方在线地址 | Open the live link below in your phone browser |
| **2. 安装** | 菜单 →「添加到主屏幕」，像 App 一样全屏使用、支持离线 | Menu → "Add to Home Screen" to use it full-screen & offline |
| **3. 切换语言** | 右上角点 `EN` / `中文` 一键切换 | Tap `EN` / `中文` at the top-right to switch language |

🔗 **在线地址 / Live**: <https://han668899.github.io/han668899/fun/>

> **iPhone** 用 **Safari** 打开 → 底部「分享」→「添加到主屏幕」。**安卓/鸿蒙**用系统浏览器菜单 →「添加到桌面」。**Edge / 微信 / QQ** 内置浏览器不支持安装，请用首页的「复制地址」按钮换系统浏览器打开。
> **iPhone**: open in **Safari** → Share → Add to Home Screen. **Android/HarmonyOS**: system browser menu → Add to Home Screen. **Edge / WeChat / QQ** can't install — use the "Copy link" button on the home page and open in your system browser.

---

## ✨ 功能 / Features

### ☯️ 道门掐指 · 吉凶断 / Finger Divination
正统小六壬（诸葛马前课 / 李淳风六壬时课），断一事之成败吉凶。
Authentic Xiaoliu Ren (Zhuge's Maqian Lesson / Li Chunfeng's Six-Ren Lesson) — read the fortune of any matter.

- **阳历自动转农历** — 输入日期时间，自动换算农历与十二时辰 / Gregorian → lunar date & hour converted automatically
- **三才合论** — 月宫（起因）、日宫（过程）、时宫（结果）逐层推演 / Month (cause), Day (process), Hour (outcome) read together
- **五行生克 + 六宫断语** — 大安、留连、速喜、赤口、小吉、空亡 / Five Phases & six palaces, with pinyin and English
- **六类精断** — 事业 / 财运 / 感情 / 学业 / 健康 / 出行 / Six categories: career, wealth, love, study, health, travel
- **源流考据** — 附《玉匣记》出处，正统有据 / Documented lineage from the Ming *Yuxia Ji*

### 😤 踩小人 / Vent at the Villain
把名字写上去，狠狠出气，功德金钱双丰收。Write a name, let it out — earn merit & coins.

- **针扎 / Needle** — 点哪扎哪 / tap anywhere to stab
- **砸地鼠 / Whack** — 小人随机冒头，一锤子下去 / pop-up villains, whack them down
- **脚踩 / Stomp** — 皮鞋踩扁 / leather shoe stomp
- **连击系统 / Combo** — 每 10 连击触发暴击特效 / crit effects every 10 hits
- **数据本地保存** — 功德金钱各自累积，初始全为 0 / stats saved locally, start at 0

### 🫧 解压小站 / Chill Corner
泡泡纸、木鱼、呼吸引导、捏捏球。Bubble wrap, wooden fish, breathing, squishy ball.

---

## 🌏 关于小六壬 / About Xiaoliu Ren

> **中文**：小六壬又称「诸葛马前课」「李淳风六壬时课」，相传出自汉丞相诸葛亮，为行军途中掐指速断之术；唐李淳风整理成文，明代《玉匣记》收录，是道门正统占法之一。以农历月、日、时三数落宫，合天地人三才，参五行生克，断一事之成败、吉凶、迟速。

> **English**: Xiaoliu Ren — also called "Zhuge's Horse-Front Lesson" or "Li Chunfeng's Six-Ren Timely Lesson" — is said to originate from the Han chancellor Zhuge Liang as a quick finger-counting divination used on campaigns. The Tang scholar Li Chunfeng codified it, and the Ming compilation *Yuxia Ji* recorded it. It casts the lunar month, day and hour onto six palaces, uniting the Three Talents (Heaven, Earth, Humanity) and weighing the Five Phases to judge an affair's success, fortune and timing. It is an authentic Daoist method — presented here with pinyin and English so anyone can explore Chinese culture.

---

## 🛠 技术栈 / Tech Stack

| 层面 / Layer | 实现 / Implementation |
| --- | --- |
| 前端 / Frontend | 原生 HTML / CSS / JavaScript，零依赖 / Vanilla, zero dependencies |
| 双语 / i18n | 自研字典 + 语言自动检测 + 一键切换 / Custom dictionary + auto-detect + toggle |
| 图标 / Icons | PIL 手绘道系符箓（太极八卦 + 朱砂印）/ Hand-drawn Daoist talisman |
| 音效 / Audio | Web Audio API 实时合成，零音频文件 / Synthesized at runtime |
| 特效 / FX | 内联 SVG + CSS 动画 / Inline SVG + CSS animations |
| 农历 / Lunar | 1900–2100 年换算表 / 1900–2100 conversion table |
| 离线 / Offline | Service Worker（页面网络优先，资源缓存优先）/ SW, network-first pages |
| 部署 / Deploy | GitHub Pages |

## 📁 目录结构 / Structure

```
.
├── fun/
│   ├── index.html          # 首页 / Home (bilingual)
│   ├── liuren.html         # 道门掐指 / Finger divination
│   ├── liuren-en.js        # 六宫英译数据 / English palace dataset
│   ├── pinch.html          # 踩小人 / Vent at the villain
│   ├── i18n.js             # 双语引擎 / i18n engine
│   ├── manifest.json       # PWA 配置 / PWA config
│   ├── sw.js               # 离线缓存 / Offline cache
│   ├── icons/              # 道系图标 / Daoist icons
│   └── assets/             # 手掌底图 / Palm image
└── relax/index.html        # 解压小站 / Chill corner
```

## ⚠️ 免责声明 / Disclaimer

小六壬为传统民俗文化，本项目仅供娱乐与文化体验。**请勿作为医疗、法律、财务等重大决策依据。**
Xiaoliu Ren is a traditional folk art; this project is for entertainment and cultural experience only. **Do not use it as a basis for medical, legal or financial decisions.**

## License

[MIT](LICENSE) © 2026 han668899

---

<div align="center">

如果这个项目让你笑了一下，点个 **Star** ⭐ 就是最好的鼓励
If this made you smile, a **Star** ⭐ is the best thanks

</div>
