# Samuel-David Nayreau — Portfolio

**Live:** https://samuel-david-nayreau.vercel.app

**Repo:** https://github.com/snayreau/Samuel-David-Nayreau-

Vercel is connected to this GitHub repo, so **pushing to `main` deploys
automatically** — no CLI or manual deploy step.

```
git add -A && git commit -m "your message" && git push
```

If a custom domain is added later, update every absolute URL in the `<head>`
of `index.html` — canonical, og:url, og:image, twitter:image, and the JSON-LD
`url`/`image` — then push, or link previews will point at the old address.

A multi-page portfolio with a draggable WebGL globe: brand-colored arcs fly
from Monrovia to the headquarters of every organization Sam has worked with.
Pages: Home, Services, Experience (with role-growth tracks), Ventures, About,
Contact — with smooth page transitions via React Router.

Built with React 19 + Vite + three.js (@react-three/fiber) + react-router-dom.
This project is fully standalone.

**Page transitions:** every destination has its own choreography, mapped in
`TRANSITIONS` at the top of `src/App.jsx` — Home: veil sweep, Services:
staggered shutters, Experience: diagonal sweep, Ventures: iris, About:
split doors, Contact: rising curtain. Each runs 1.4s with the route swap at
620ms; the panel markup is shared and each variant is styled under `.tx-*`
in `styles.css`.

**Logos:** the "Organizations I've worked with" strip shows brand-colored
wordmarks by default. Drop official logo files at `public/logos/<slug>.png`
(slugs: odc, tedx, shapers, aiesec, carter, psi, ecovironment, sns) and they
replace the wordmarks automatically.

## Run it

```
npm install
npm run dev
```

Dev server: http://localhost:5199 (configured in `.claude/launch.json` for
Claude Code sessions opened in this folder).

## Edit content

All copy lives in one place: `src/content.js` — identity, stats, story,
ventures, innovations, timeline, community roles, education, and the 3D
network's node labels/positions. No component changes needed for text edits.

## Contact form (Web3Forms)

Submissions POST to Web3Forms and land in the inbox registered to the access
key in `FORM_ACCESS_KEY` (`src/content.js`). The key is public by design — it
only permits sending to the verified address. Never put an email password or
API secret in this file.

A honeypot guards it: two off-screen fields (`company` and Web3Forms'
`botcheck`) that people never see. If either arrives filled, the submission is
dropped client-side and the bot is shown a success message so it has no reason
to retry.

If `FORM_ACCESS_KEY` is ever blanked, the form falls back to opening the
visitor's own email client.

## Build & deploy

```
npm run build
```

Output lands in `dist/` — deployable as-is to Vercel, Netlify, or GitHub
Pages (e.g. `npx vercel --prod` from this folder).
