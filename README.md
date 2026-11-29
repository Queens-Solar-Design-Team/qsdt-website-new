# Queen's Solar Design Team Website

The website for the Queen's University Solar Design Team (QSDT): who we are, the Queen's Solar Education Centre (QSEC), our team, projects, solar education resources and a solar dashboard.

Built with Next.js 16, React 19 and Tailwind CSS, with an optional MongoDB-backed admin editor for team and project content.

---

## Getting started

**Requirements:** Node.js 24 LTS (anything ≥ 20.9 works) and npm.

```bash
npm install
npm run dev        # http://localhost:3000
```

The public pages work without any setup. The admin editor and database-backed content need the environment variables below.

### Environment variables

Create `.env.local` in the project root. Never commit it; `.env*` is git-ignored. Ask a team lead for the values.

| Variable | Needed for | Description |
| --- | --- | --- |
| `MONGODB_URI` | Admin editor, saved content | MongoDB Atlas connection string. Without it the site falls back to the built-in data in `data/`. |
| `ADMIN_PATH` | Admin editor | The private address of the admin editor, e.g. `editor-x7Kq2mP9` → `/editor-x7Kq2mP9`. At least 8 letters, digits, `-` or `_`. See [Admin editor](#admin-editor). |
| `ADMIN_PASSWORD` | Admin editor | Shared password for the admin editor. |
| `AUTH_SECRET` | Admin editor | Long random string used to sign admin sessions. Changing it (or `ADMIN_PASSWORD`) logs everyone out. |
| `NEXT_PUBLIC_SITE_URL` | Optional | The site's public address, e.g. `https://qsdt.ca`, used in the sitemap, robots.txt and structured data. Set it once the team has its own domain. On Vercel it otherwise defaults to the project's production domain. |
| `NEXT_PUBLIC_API_URL` | Optional | Only if the API is served from a different origin. Leave unset normally. |

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (includes type checking) |
| `npm start` | Serve the production build locally (prints a warning about `output: standalone`; it still works) |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | TypeScript check only (`tsc --noEmit`) |

**Before pushing:** `npm run lint` and `npm run build` should both finish with 0 errors. Warnings are allowed.

---

## Tech stack

| | |
| --- | --- |
| Framework | Next.js 16 (App Router), `output: 'standalone'` |
| UI | React 19, Tailwind CSS 3.4 |
| Fonts | Fraunces (headings), Jost (nav, buttons, labels), Raleway (home hero title), Inter (body), all via `next/font/google` |
| Charts | Recharts 2 (dashboard) |
| Animation | GSAP 3 (About page text reveal) |
| Database | MongoDB Atlas (free M0 tier, 512 MB) via the official `mongodb` driver |
| Language | TypeScript 5.9, strict mode |

When upgrading, bump `next` and `eslint-config-next` together to the same exact version. Do major upgrades (Tailwind 4, Recharts 3, ESLint 10, TypeScript 7) one at a time, each in its own pull request.

---

## Project structure

```
app/
  page.tsx                Home page
  about/ qsec/ team/ projects/ education/ dashboard/   Public pages
  projects/[slug]/        Single project page
  admin/                  Password-protected content editor (served at /<ADMIN_PATH>, never /admin)
  api/                    API routes (see below)
  layout.tsx              Fonts, site-wide metadata and JSON-LD structured data
  sitemap.ts              Generates /sitemap.xml
  robots.txt/route.ts     Generates /robots.txt
  opengraph-image.png     Link-preview image (QSDT logo, 1200×630)
  globals.css             Tailwind + small custom animations
components/
  Navbar.tsx              Top navigation (transparent "overlay" mode on the home hero)
  Footer.tsx              Footer (includes the sponsor strip)
  SponsorBanner.tsx       Sponsor logo strip (static row)
  JoinMenu.tsx            Home hero JOIN button (opens Instagram / LinkedIn links)
  EmailLink.tsx           Contact email link; also copies the address on click
  ContentEditor.tsx       Admin editing UI
data/
  team.ts                 Built-in team list
  projects.ts             Built-in project list
lib/
  site.ts                 Site name, URL, contact, socials and page list (shared by footer, sitemap, SEO)
  mongo.ts                Shared MongoDB client
  content.ts              Database access and input validation
  passwords.ts            Admin sessions: password check, signed expiring cookie
  login-limit.ts          Locks out an IP after 10 wrong passwords in 15 minutes
  images.ts               isLocalImage(): which photos next/image can resize
proxy.ts                  Serves the admin editor at its private address and hides /admin
public/images/            All images (team photos in team_photos/, project photos in project-images/)
app/favicon.ico, icon.png, apple-icon.png   Browser tab / home-screen icons (the QSDT logo)
```

### Pages

| Route | Content |
| --- | --- |
| `/` | Full-screen hero, "Who we are", "The Solar Education Centre", facts band |
| `/about` | Team history and achievements |
| `/qsec` | The Queen's Solar Education Centre and its systems |
| `/team` | Team members grouped by role (Leadership, Project Managers, Coordinators, Faculty Advisor), plus a "Join the team" section |
| `/projects`, `/projects/[slug]` | Project list and individual project pages |
| `/education` | Solar energy topics and resources |
| `/dashboard` | Solar dashboard (**currently demo data**, labelled on the page) |
| `/<ADMIN_PATH>` | Content editor for team and projects (see [Admin editor](#admin-editor)) |
| `/sitemap.xml`, `/robots.txt` | Generated for search engines (see [SEO](#seo)) |

---

## Updating content

### Team members

- Edit `data/team.ts` to add, remove or reorder people. Put photos in `public/images/team_photos/` and reference them as `/images/team_photos/First_Last.jpg`.
- Or use the [admin editor](#admin-editor) → Team. Admin edits override the built-in entry with the same `id`; new admin entries get ids from 1001.
- **Grouping is automatic, based on the `role` text.** The rules are in `groupOf` in `app/team/page.tsx`: a role containing "captain" goes under Leadership, a project manager (or the Website Lead) under Project Managers, "coordinator" under Coordinators. Unmatched roles go under "Other Roles".
- **Project managers** are one group, like the coordinators. Their cards show the project's name instead of the role ("QSEC Winter Heating Project Manager" → "QSEC Winter Heating"), and co-managers sit side by side in the order of the `PROJECTS` list in the same file. A new project works without changes (its name is taken from the role); add it to `PROJECTS` to control its position or display name.
- Missing or broken photos fall back to the person's initials.

### Projects

Edit `data/projects.ts`, or use the [admin editor](#admin-editor) → Projects. `status` is one of `in_progress`, `completed` or `planned`. A project can have up to 20 image links.

### Home page photos

The three home-page photos are set in the `IMAGES` constant at the top of `app/page.tsx`:

| Key | Where it appears | Current file |
| --- | --- | --- |
| `hero` | Full-screen photo behind the title | `/images/qsec-railing-solar-thermal.jpg` (QSEC with the glass railing and solar thermal collector) |
| `whoWeAre` | Beside "Who we are" (4:3 frame) | `/images/exec-team-2026.jpg` (2026–27 executive team) |
| `qsec` | Beside "The Solar Education Centre" (tall 4:5 frame) | `/images/rooftop-solar.jpg` |

To change one, add the image to `public/images/`, update its `src`, and write an `alt` that describes the new photo. `next/image` resizes and compresses automatically. If the new photo has a different shape, change the `width`/`height` and the `aspect-[…]` class on its `<Image>` too. On phones the hero is cropped to a narrow column; the `object-[44%_50%]` class on the hero image controls which part stays in view (`md:object-[center_55%]` on wider screens).

The hero text sits in the lower third of the photo (over the parking lot) so it doesn't cover the house. A new hero photo needs a plain area there too, or move the text back to the centre (`justify-end` → `justify-center` on the hero `<section>`).

The **Team members** number in the facts band is typed in (`'50+'` in `facts`), because it counts all members, not only the executives on `/team`.

### Join links

- The home page **Join** button (`components/JoinMenu.tsx`) opens a small row with Instagram and LinkedIn. The links come from `SOCIALS` in `lib/site.ts`.
- The **Apply to join** button at the bottom of `/team` links to the team Linktree: `https://linktr.ee/queenssolardesign`.

### Footer, navigation and sponsors

- **Footer** (`components/Footer.tsx`): `pages` holds the page links, and `socials` holds Instagram and LinkedIn. Add more as `{ href, label }`.
- **Navigation** (`components/Navbar.tsx`): the `links` list. The current page is highlighted automatically.
- **Sponsors** (`components/SponsorBanner.tsx`): the `SPONSORS` list. Logos go in `public/images/sponsors/` as transparent PNGs **cropped tight to the artwork** (no empty margin), and each entry needs the file's pixel `width` and `height`. Logos are sized automatically by shape so they look equally big. Add a `url` to make a logo clickable.

### Dashboard

`/dashboard` shows hard-coded demo numbers from `app/api/solar/route.ts`, with a "Demo data" badge under the title. When the API is connected to real QSEC readings, remove the badge in `app/dashboard/page.tsx`.

---

## Design system

The look is calm and photo-led: big photography, restrained colour, and wide-tracked uppercase headings.

**Colours** (`tailwind.config.js`):

| Token | Hex | Use |
| --- | --- | --- |
| `ink` | `#1b1d1a` | Header, footer, dark sections, body text |
| `gold` | `#f2b705` | Accent: buttons, active nav link, hover states |
| `stone` | `#f4f2ee` | Light alternate section background |

The hero titles use a warmer gold, `#f8d26a`. The older `solar-*` green tokens are still used by the inner pages that haven't been restyled yet (About, QSEC body, Projects, Education, Dashboard).

**Type:** Fraunces (`font-heading`) for titles, section headings and large numbers; Jost (`font-display`) for navigation, buttons and small uppercase labels; Raleway (`font-raleway`) for the team name in the home hero; Inter for body text.

**Hero treatment** (home and QSEC pages): the photo, then a neutral dark gradient, then warm amber shading at the left and right edges (home page: wide screens only), then gold text. Keep the two heroes in step if you change one.

**Header and footer** are the same on every page: a black header (transparent only over the home hero) and a black footer with a white sponsor strip above it.

---

## Admin editor

The editor lives at a private address set by the `ADMIN_PATH` environment variable, so it isn't at a guessable URL like `/admin`. Ask a team lead for the address, or check `ADMIN_PATH` in Vercel → Project → Settings → Environment Variables. Log in with `ADMIN_PASSWORD`.

**Logging in and out:**

- A login lasts **8 hours**, then you're asked for the password again. The expiry is signed into the cookie, so a copied cookie stops working too. A save made after it expires says so; copy your changes before reloading.
- **Log out** (top right of the editor) ends the session in that browser.
- Changing `ADMIN_PASSWORD` or `AUTH_SECRET` (then redeploying) logs **everyone** out at once. Do this when someone with the password leaves the team.
- **10 wrong passwords from one network within 15 minutes** locks that network out for 15 minutes ("Too many wrong passwords. Try again in N minutes."). The count is kept in the database (`login_failures`, cleared automatically), so it works across Vercel's servers. A correct password resets it.
- Saves only work from the site's own pages, and image links must start with `https://` or `/images/`.

| | `/admin` | `/<ADMIN_PATH>` |
| --- | --- | --- |
| `ADMIN_PATH` set | 404 | The editor |
| `ADMIN_PATH` not set, `npm run dev` | The editor | 404 |
| `ADMIN_PATH` not set, production | 404 | n/a (editor unreachable) |

- **Changing the address:** set a new `ADMIN_PATH` in Vercel (Production, and Preview if you use it there) and redeploy. Environment variable changes only take effect on the next deployment. Don't use the name of a real page (`team`, `projects`, ...); those are ignored.
- The address is a speed bump, not the security. The password is still what protects the editor and every admin API route. Never put the real address in the repo, robots.txt or the sitemap.
- The editor page sends `noindex` (a meta tag and an `X-Robots-Tag` header), so search engines won't list it even if someone links to it. It also has no link preview, so a shared link doesn't show the QSDT card.
- The code is in `app/admin/`; the address mapping is in `proxy.ts`.


- Switch between **Projects** and **Team**, pick an item, edit, then **Save**. A live preview of the public page reloads beside the form.
- **History:** every save keeps a version (the newest 20 per item). Click a timestamp to load it into the form, then Save to restore it.
- **Delete** removes the database copy. If a built-in item in `data/` has the same `id`, that one reappears; to remove someone for good, also delete them from `data/team.ts`.
- A storage meter shows usage against the 512 MB free-tier database limit.
- Images are links, not uploads. Text fields are capped at 5,000 characters.

If the database is unreachable, the public site keeps working from the built-in data.

---

## SEO

- **`/sitemap.xml`** (`app/sitemap.ts`) lists every public page plus one `/projects/<id>` page per project, including projects added in the admin editor. It refreshes at most once an hour. New public pages need adding to `PAGES` in `lib/site.ts`.
- **`/robots.txt`** (`app/robots.txt/route.ts`) starts with a comment naming the site ("robots.txt for Queen's Solar Design Team (QSDT)"), allows everything except the private API routes and points to the sitemap. `/api/team`, `/api/projects` and `/api/solar` stay crawlable on purpose: the Team, Projects and Dashboard pages load their content from them in the browser, and Google needs to fetch them to see that content. On Vercel preview (branch) deployments it blocks all crawling, so only production gets indexed.
- **Browser tab icon:** `app/favicon.ico` (16/32/48 px), `app/icon.png` (512 px) and `app/apple-icon.png` (180 px, white background, for iPhone home screens), all the QSDT logo cropped to its circle. Next adds the `<link>` tags automatically. To change it, replace the three files.
- **Security headers** (`next.config.js`): `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options: SAMEORIGIN` and `Permissions-Policy` on every response; the `X-Powered-By` header is off.
- **Link previews:** `app/opengraph-image.png` is the QSDT logo centred on a white 1200×630 card, used when the site is shared on LinkedIn, Instagram, Slack, etc. To change it, replace the file (keep 1200×630) and its alt text in `app/opengraph-image.alt.txt`. Every page's title, description and preview say "Queen's Solar Design Team (QSDT)".
- **Structured data:** `app/layout.tsx` adds JSON-LD to every page describing the team as an `Organization` named "Queen's Solar Design Team" (also known as QSDT, Queen's University Solar Design Team, and its former name Queen's Solar Vehicle Team) with logo, founding year, contact, Kingston address, Queen's University as parent, Instagram and LinkedIn) plus a `WebSite`. The values come from `lib/site.ts`. Check it after a deploy with Google's [Rich Results Test](https://search.google.com/test/rich-results).
- **Headings:** each page has one `<h1>`, then `<h2>` sections, then `<h3>` and so on, without skipping a level. Keep it that way: pick the heading level for its place in the outline and style it with classes, not by picking a smaller tag.
- **Readability:** keep paragraphs short (roughly under 50 words). Use separate `<p>` elements rather than `<br><br>` inside one paragraph.
- After the first production deploy, submit `https://<domain>/sitemap.xml` in [Google Search Console](https://search.google.com/search-console).

---

## API routes

| Route | Method | Auth | Purpose |
| --- | --- | --- | --- |
| `/api/team` | GET | Public | Team list (database merged over built-in data) |
| `/api/projects` | GET | Public | Project list (same merge) |
| `/api/solar` | GET | Public | Dashboard data (demo values for now) |
| `/api/login` | GET / POST / DELETE | Public | Check login status / log in (429 after too many wrong passwords) / log out |
| `/api/content/[kind]` | GET / POST / DELETE | Admin | Version history / save / delete for `team` or `projects` |
| `/api/storage` | GET | Admin | Database storage usage |

---

## Troubleshooting

- **A change doesn't show up:** hard-refresh the browser (Ctrl+Shift+R). If it still doesn't change, restart `npm run dev`.
- **`npm install` warns about a blocked `unrs-resolver` install script:** that's expected and safe to ignore; lint works without it.
- **`next-env.d.ts` keeps showing as modified:** Next.js regenerates it during `dev` and `build`. Don't edit it by hand.

---

## Contact

Queen's University Solar Design Team, Kingston, Ontario
director.qsdt@engsoc.queensu.ca · [Instagram](https://www.instagram.com/queenssolardesignteam/) · [LinkedIn](https://www.linkedin.com/company/queen's-solar-design-team/) · [Join the team](https://linktr.ee/queenssolardesign)
