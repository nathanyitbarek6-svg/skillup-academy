# SkillUp Academy website

Open `index.html` to start. All pages: Home, About, Courses, Dashboard, Motivation, Reviews, Contact, 404.
Keep every file in ONE folder (the pages load each other's CSS and JavaScript).

## 1. Things to personalise (5 minutes)
| What | Where |
|---|---|
| Your real social-media links | `layout.js`, the `SOCIALS` list near the top |
| Real student reviews, names, photos | `reviews.html` (3 cards). Photos: replace the `src="https://i.pravatar.cc/..."` address with your own image file |
| Program photos, prices, text on the Reviews page | `reviews.js`, the `FEATURES` list |
| Numbers like "1,200+ scholars" and "94%" | `index.html` and `about.html`. Use real numbers, or remove them |
| Contact email / phone | search for `admissions@skillupacademy.et` and `+251 911 00 22 44` |
| Where registration, contact and newsletter messages go | `script.js`, the `CONFIG` block at the top. Leave empty to open the visitor's email app, or paste a free form address (for example from formspree.io) |

## 2. Real "Continue with Google" sign-in (optional, free)
1. Go to https://console.firebase.google.com and create a project.
2. Build > Authentication > Get started > Sign-in method > turn on **Google**.
3. Project settings > Your apps > add a **Web app** and copy its `apiKey`, `authDomain`, `projectId`, `appId`.
4. Paste them into `firebase-config.js` (it is already linked in every page).
5. Authentication > Settings > **Authorized domains**: add the address where your site is published.
6. Google sign-in only works from a web address (http/https), not from a file opened off your disk.

Until step 4 is done, the Google and Apple buttons open the labelled demo form (saved on this device only).

## 3. Changing the design
Pages use a compiled stylesheet, `tailwind.css`. If you add new Tailwind classes, rebuild it:

    npx tailwindcss@3 -c tailwind.config.js -i tailwind-input.css -o tailwind.css --minify

## 4. Files
- `layout.js` shared header, menu, footer, sign-in window, chat assistant
- `script.js` main logic (courses, dashboard, accounts, languages, forms)
- `chatbot.js` the one chat assistant (AI-style answers + real person tab)
- `reviews.*` Reviews and Featured Programs page
- `style.css`, `tailwind.css` styles; `theme-init.js` prevents a white flash in dark mode
- `favicon.svg`, `og-image.png` browser tab icon and link-preview picture
