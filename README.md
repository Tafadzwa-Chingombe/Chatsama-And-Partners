# Chatsama & Partners — Static Site (GitHub Pages copy)

This is a **static HTML/CSS/JS-only** version of the site, generated from
the PHP version for GitHub Pages hosting (GitHub Pages can't run PHP).

## What's different from the cPanel version

- `.php` pages → `.html` pages, with the shared header/nav/footer baked
  directly into each file instead of using PHP `include`s.
- **HTML/CSS/JS files sit flat at the repo root** (`styles.css`, `main.js`,
  `forms.js` — no `css/`/`js/` subfolders). This is deliberate: GitHub's
  web "Upload files" UI silently drops subfolders unless you drag an
  actual folder onto it, so a flat structure is the safest thing to
  upload by hand. The `images/` folder is the one exception — it's kept
  as an actual folder since dragging a whole folder (rather than
  individually-picked files) does preserve its structure; just make sure
  you drag the `images` folder itself onto the uploader, not its
  contents one by one.
- **The Contact and Newsletter forms will not actually send email here** —
  there's no PHP backend on GitHub Pages to process them. Submitting one
  shows a clear on-page message (phone/email to reach the firm directly)
  rather than failing silently. If you want working forms on this static
  copy too, the fix is pointing the form `action`s at a third-party
  service like [Formspree](https://formspree.io) or
  [Web3Forms](https://web3forms.com) instead of `php/*.php`, and removing
  the early-return in `forms.js` — ask if you'd like that wired up.
- Everything else — layout, styling, responsive behavior, the nav drawer,
  all content — is identical to the live cPanel site.

## The real, fully-working site

The version with working forms (emailing chatsamaandpartners@gmail.com)
is the PHP version meant for cPanel hosting. Keep using that as the
actual live site — this static copy exists for GitHub/portfolio purposes.

## Images

All real photos live in `images/` and are wired into every page — hero
backgrounds on all 8 pages, the "Over 12+ Years" and "What we're good at?"
panels on Home, all 4 "Our Culture" rows on About, the 4 attorney
headshots, the 3 Our Team staff photos, all 4 Case Study photos, 3 blog
photos, the Contact form-panel photo, and a distinct newsletter
background photo per page.

A few supplied files aren't used anywhere and can be deleted or kept as
spares — `attorneys-priscilla.jpg` (no matching attorney in the current
4-person roster), `our-team-1.jpg.jpg` (all 3 team members already had
exact-name photos), and `blog-blog-1.jpg.jpg` / `blog-blog-2.jpg.jpg` /
`blog-blog-3.jpg.jpg` / `blog-blog-7.jpg` (the Blog page only has 3 photo
slots; `blog-blog-4/5/6.jpg` were used for those — swap in the spares if
you'd prefer different photos in any of those 3 spots).

Each `.photo-placeholder` conversion follows the same pattern: `width:
100%` plus a per-spot `aspect-ratio` (never `height: 100%`, which would
pick up a CSS-Grid-stretched row height on multi-card rows and overflow
past the photo's own box — this was caught and fixed during this photo
pass). The three photos with a text caption overlaid on them
(`feature-panel__photo`, `services-grid__photo`, and About's top panel)
use a `.photo-caption-scrim` gradient behind the caption text to keep it
readable over a busy photo.

## Deploying to GitHub Pages

1. On your repo's GitHub page, click **Add file → Upload files**, then
   drag in every file from this folder (all the `.html` files, plus
   `styles.css`, `main.js`, `forms.js`, `.nojekyll`, `README.md`) *and*
   the `images` folder as a whole folder (not its files individually) —
   dragging an actual folder is what makes GitHub keep its structure. If
   files with the same names already exist, GitHub will offer to replace
   them; commit the change.
2. Repo → **Settings → Pages** → set **Source** to the branch/folder you
   pushed to (usually `main` / `/ (root)`).
3. GitHub will publish it at `https://your-username.github.io/repo-name/`.

The included `.nojekyll` file tells GitHub Pages to skip its default
Jekyll processing.

## Content notes (carried over from the design)

A few content items were cleaned up versus the original mockup rather
than shipped as-is:
- The Blog page's mockup had 6 post slots that were really only 3 unique
  articles (duplicated); this site ships the 3 real ones instead.
- The "Attorneys" section in the mockup was split across a grid page plus
  two paginated bio pages (with pagination pointing at 3 more pages that
  were never designed). This site merges all 4 real attorneys — Agness
  Chatsama, Peter Tichaona, Devoted Nyagano, Felistas Mwaonandini — into
  one Attorneys page with no dead pagination links.
