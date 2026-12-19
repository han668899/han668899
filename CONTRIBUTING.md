# Contributing

Thanks for taking an interest in **Xiaoliu Ren · Daoist Divination** (小六壬 · 道系中登).

This is a small, personal, zero-dependency project. Contributions are welcome —
but please keep them proportionate: small fixes and improvements are much more
likely to be merged than large rewrites.

## Ways to help (no code needed)

- **Report a bug** — open an issue with what you expected, what happened, your browser/device, and a screenshot if possible.
- **Improve a translation** — if any English or Chinese wording reads awkwardly, tell me the exact string and a better version. Cultural accuracy matters more than fluent-but-lossy phrasing.
- **Test on a device I can't reach** — iOS Safari, HarmonyOS browser, Firefox Mobile, older Android. PWA install behaviour varies a lot.
- **Share it** — if it sparks curiosity about Chinese culture, a Star ⭐ or a post is genuinely appreciated.

## Code contributions

### Ground rules

- **Vanilla HTML / CSS / JS only.** No frameworks, no npm, no build step. This is intentional.
- **Everything runs client-side.** Don't add analytics, trackers, remote fonts, or any network calls that collect data.
- **Keep it bilingual.** Any new UI string must be added to `fun/i18n.js` in **both** `zh` and `en` dictionaries.
- **Respect the cultural source.** Don't "improve" the divination algorithm by making it random or by replacing the classical palaces. If you spot a genuine error in the lineage or the Five Phases mapping, open an issue first — discuss before changing.

### Setup

```bash
git clone https://github.com/han668899/han668899.git
cd han668899
python -m http.server 8000
# open http://localhost:8000/fun/
```

A local server is required — the Service Worker and PWA manifest won't work from `file://`.

### Before opening a PR

1. `node --check` on any JS you touched (or extract inline `<script>` blocks and check them).
2. Verify the page in both languages (`EN` / `中文` toggle).
3. If you changed `sw.js`, bump the `CACHE` version — otherwise returning users stay on the old build.
4. If you added a cached asset, add it to the `ASSETS` list in `sw.js`.
5. Test a hard reload and an offline reload.

### Commit style

Short imperative subject line, e.g. `fix: correct lunar leap-month edge case`.

## Disclaimer

This project is for **entertainment and cultural experience only**. It is not a
tool for medical, legal, financial or other major decisions. Contributions that
change it into a "real" prediction service won't be merged.

## License

By contributing, you agree that your contribution is licensed under the [MIT License](LICENSE).
