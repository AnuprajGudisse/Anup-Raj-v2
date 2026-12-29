# Portfolio (anup-raj.vercel.app)

- Pages: `/` and `/work/<project-id>` (case studies, `src/pages/work/WorkPage.tsx`); path read in `src/utils/route.ts`, no router (Vercel CRA preset falls back to index.html). Nav links are `/#id` so they work from any page. Serve the build locally with `npx serve -s build -l 4173`; `python3 -m http.server` 404s on `/work/...` (no SPA fallback).
- Sections/nav: Work (`#work`, "Selected work": Trossen flagship + 2-col grid) · Experience · Research · About (incl. skills) · Résumé (external) · Contact; nav list in `src/utils/useScroll.ts`.
- CRA 5 + React 17 + Chakra UI 1.8 + TypeScript. Single page; sections in `src/App.tsx`.
- All copy lives in JSON under `src/content/` (no runtime fetch). Edit content there, not in components.
- Yarn 1 only (Vercel installs from `yarn.lock`; don't add package-lock.json). Commands: `yarn start` (dev), `CI=true yarn build`, `CI=true yarn test --watchAll=false`, `npx tsc --noEmit`, `npx eslint --ext .ts,.tsx src`.
- `src/content/content.test.ts` guards public claims (project order, no GPA/phone, no stale "Present", testimonials unpublished).
- Type: Playfair Display (headings, weight 500) + Inter (body/UI), loaded via preconnected `<link>` tags in `public/index.html` (not CSS @import); small uppercase tracked labels, no bold-red meta lines.
- Theme: muted crimson `primary` (600 = #B82424) + warm `gray` in `src/theme/colors/Colors.ts` (owner preferred it over a teal/navy redesign); no scroll-reveal animation (AOS removed: content must show without waiting; hero uses a CSS `.fade-in`, off under reduced motion); light bg is off-white `#FBFAF8`; semantic tokens (`fgMuted`, `borderSubtle`, `accent`, `bgPage`, `bgSubtle`) in `src/theme/index.ts`.
- Testimonials: `content/testimonials/testimonials.json`. Keep quote text out until approved; JSON ships in the public bundle.
- Vercel project: `portfolio-template-v2` (folder is linked). Preview: `npx vercel@latest build && npx vercel@latest deploy --prebuilt --target=preview --archive=tgz` (global CLI 47.0.4 too old for archive; plain upload times out).
- Deploy gotcha: live site builds from GitHub `AnuprajGudisse/Anup-Raj-v2` (Vercel). This folder's `origin` remote no longer exists. Don't deploy without the owner's approval.
- Product screenshots in `public/assets/featured-projects/` are captured from the products' own public sites (credited in captions).
- Résumé: `public/Anup_Raj_Gudisse_Resume.pdf` (owner-supplied Dec 21; phone number in it approved to stay public); all links use `common.resume`.
- Chakra 1.x `Image`: use `htmlWidth`/`htmlHeight` (plain `width`/`height` are style props, no HTML attrs).
- Majili screens: only from the spare iPhone 18 Pro sim (1F43C733…, seeded by majili `tools/demo_seed.py`); never the main iPhone 16 Pro sim (owner's real places).
- Chakra `sx` with a raw `@media (min-width: 62em)` key overrides that breakpoint's style-prop output (e.g. `flexDirection={{ lg }}`); put lg props inside the same sx block (see `FlowDiagram`). Case-page build details live in `sections` (title/body/optional figure) per featured project.
- Majili has its own long case study: copy in `src/content/featured-projects/majili-case-study.json` (intro, facts, sections made of one-key blocks), drawn by `src/pages/work/Blocks.tsx`; figures in `public/assets/featured-projects/majili/`. Source text and figures: majili `docs/case-study.md`; keep both in step. "Pending" block waits for the test-week results.
