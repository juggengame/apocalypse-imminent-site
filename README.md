# Apocalypse Imminent, website

One page and a press kit. Plain HTML, CSS and a little JavaScript. No build step, no cookies, no tracking.

| File | What it is |
| --- | --- |
| `index.html` | the main page |
| `press/` | the press kit: page, logo files, fact sheet |
| `main.js` | the settings (top of the file) and the small scripts |
| `style.css` | the look |
| `img/` | all pictures |

## Change the settings

Open `main.js`. The settings are the first lines.

| Setting | What it does |
| --- | --- |
| `STEAM_LIVE` | `false`: the button reads "Coming to Steam January 2027" and does not link. `true`: it becomes the "Wishlist on Steam" link, with "January 2027" next to it, and a wishlist section appears after the screenshots. |
| `STEAM_URL` | the Steam page |
| `YOUTUBE_ID` | the part of the YouTube address after `watch?v=`. While it is empty, there is no trailer on the page. |
| `CONTACT_EMAIL` | shown on the main page and in the press kit. It is public. |

Keep the quotation marks around text. `true` and `false` have none.

The trailer does not play when you open `index.html` by double-clicking it, because YouTube needs a real web address. To test it on your computer, run `python -m http.server` in this folder and open http://localhost:8000.

## Swap the pictures

Replace a picture with a file of the same name and size, then update its .webp copy (below).

| File | Size |
| --- | --- |
| `hero.jpg` (first screen, no name on it) | 2560 x 1440 |
| `hero-tall.jpg` (first screen on phones, no name on it) | 1080 x 1312 |
| `key.jpg`, `key-tall.jpg` (press kit, with the name) | 2560 x 1440, 1080 x 1600 |
| `og.jpg` (shown when someone shares the link) | 1200 x 630 |
| `shot1.jpg` to `shot8.jpg` | 1920 x 1080 |
| `perks.jpg` (the perk cards, cut from `shot6.jpg`) | 1330 x 748 |
| `city.jpg` (the skyline, cut from `hero.jpg`) | 1100 x 618 |
| `trailer.jpg` (a frame from the trailer, shown before it plays) | 1920 x 1080 |

**Each .jpg also has a .webp copy, and browsers show the .webp.** If you replace only the .jpg, visitors keep seeing the old picture. Two ways to update the copies:

- Run `python tools/images.py` (needs `pip install pillow`). It rewrites every .webp and the press kit ZIP.
- Or convert each .jpg at https://squoosh.app, save it under the same name with `.webp`. `og.jpg` needs no .webp.

On wide screens the logo, the text and the button stand in the sky on the right, over a dark shade. On phones they stand above the picture. The logo is added by the page, so `hero.jpg` and `hero-tall.jpg` must not have the name on them.

After the swap, check the `alt="..."` text next to each picture in `index.html` and `press/index.html`. It should say what the real picture shows.

To add a screenshot, put `shot9.jpg` in `img/`, run the script, and copy one `<li>` block in the Screenshots part of both pages.

The facts appear in three places: `index.html`, `press/index.html` and `press/fact-sheet.txt`. Change all three together.

## Turn on GitHub Pages

1. On GitHub, open the repository and go to **Settings**, then **Pages**.
2. Under "Build and deployment", set Source to **Deploy from a branch**.
3. Set Branch to **main** and the folder to **/ (root)**. Press **Save**.
4. Wait a minute or two and reload. The address is https://apocalypseimminent.com/

Every later push to `main` updates the site.

## Add a custom domain

The site uses `apocalypseimminent.com`, registered at Porkbun. This is how it is set up, and how to do it again for another domain:

1. In **Settings**, **Pages**, enter the domain under "Custom domain" and press **Save**. GitHub adds a file named `CNAME` to the repository. Leave it there.
2. At the domain provider, remove the parking records and add these DNS records:
   - for the bare domain (host empty or `@`): four A records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`
   - for `www`: a CNAME record to `<owner>.github.io`, where `<owner>` is the GitHub account or organization that holds the repository
3. When GitHub shows that the DNS check passed (up to a day), tick **Enforce HTTPS**.
4. Set the web address, below.

## Set the web address

Sharing previews need complete addresses. If the address changes, replace `https://apocalypseimminent.com/` everywhere in `index.html` and `press/index.html`.

## Credits

The city: Ride Around SF by Asadbek Noyibjonov, OpenStreetMap contributors.
Typeface: Jost, SIL Open Font License, see `fonts/LICENSE-Jost.txt`.
