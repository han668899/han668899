# Reddit — r/PWA (or r/webdev)

## Title

```
Built a zero-dependency bilingual PWA — network-first HTML, cache-first assets, auto language detect, installable on iOS/Android/HarmonyOS
```

Alt title:
```
Show PWA: a cultural app that works fully offline, with custom i18n and Web Audio sound effects
```

## Body

```
Hey r/PWA — sharing a small project that was a good excuse to exercise a few PWA
patterns. It's a cultural/divination app (Xiaoliu Ren), but the interesting part
for this sub is how it's built.

**Live:** https://han668899.github.io/han668899/fun/
**Repo:** https://github.com/han668899/han668899

### Stack
- Vanilla HTML/CSS/JS — zero dependencies, no framework, no build step
- **Service Worker**: network-first for HTML (so updates land immediately), cache-first for static assets, with a versioned cache + auto-refresh on new activation
- **i18n**: custom dictionary (~140 keys), browser-language auto-detect (`navigator.language`), localStorage persistence, one-tap toggle, re-renders dynamic data on language change
- **Lunar conversion**: 1900–2100 data table computed client-side
- **Audio**: Web Audio API synthesizes all SFX at runtime — zero audio files
- **Icons**: hand-drawn with PIL; includes a maskable variant
- **FX**: inline SVG + CSS animations only
- Deployed on GitHub Pages (project site, so URL has the repo-name suffix)

### The gotchas I hit
1. **Cache-first HTML locked users on old versions** — switched HTML to network-first, bumped cache version, added a NEW_VERSION message + auto reload. Big lesson.
2. **GitHub Pages 404 at the user-site URL** — the repo happened to be served as a project site, so the correct URL is `/username/repo/`, not `/username/`. Check the Pages `html_url` field, not `has_pages`.
3. **iOS/Edge in-app browsers can't install PWAs** — added UA detection with per-browser install hints + a "copy link" button to open in a system browser.
4. **beforeinstallprompt only fires in Chromium** — the fallback path matters more than the native prompt.

Everything runs client-side; nothing is collected or sent.

Happy to answer questions about any of the above, especially the SW update strategy
and i18n re-render approach — I'm sure there are cleaner ways to do both.
```

## Tips

- **Flair**: "Show PWA" / "Project" / "Discussion" depending on the sub.
- This crowd wants **technical detail** — the stack and gotchas ARE the post. Keep the "divination" part to one line.
- Add a screenshot of the home screen if you can (helps a lot).
- r/webdev is broader; if posting there, lead with "zero-dependency PWA with custom i18n" and drop the SW deep-dive a bit.
