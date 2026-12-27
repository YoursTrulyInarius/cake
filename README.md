# Hunter × Clover Birthday Magic

## A Special Note 

This is a custom-made birthday experience, thoughtfully designed and created for someone special. Every detail, every animation, and every magical touch was put together with care to make this celebration one of a kind.
Inspired by the worlds of *Hunter × Hunter* and *Black Clover*, this little project is more than just a birthday page — it's a personalized gift made with creativity, effort, and a little bit of magic.

A cinematic, interactive birthday experience combining *Hunter × Hunter* and *Black Clover*. The project blends emerald Hunter energy, crimson Clover magic, gold accents, and violet effects with a magical grimoire, a redesigned cake, animated candles, character artwork, and a personalized birthday message.

## Features

- Animated 3D grimoire with cover, page stack, clasp, seal, and page edges
- GSAP-powered open/close timeline with a vanilla JavaScript fallback
- Three-tier cake with visible filling bands, ribbon, glow, shimmer, and a solid pedestal
- Five anchored candles in green, red, gold, green, and purple
- Smooth candle blow-out, smoke, and relight animations
- Personalized birthday message displayed after blowing out the candles
- Hunter × Hunter and Black Clover character collection
- Animated fusion aura, energy bloom, ambient particles, and burst effects
- Full-page `background.jpeg` artwork with layered color and vignette overlays
- Responsive layout for desktop and mobile screens
- Keyboard-friendly controls and accessible dialog labels

## How to Use

1. Open `index.html` in a browser.
2. Select **Open Grimoire** to reveal the cake.
3. Select **Blow out the flames** to show the birthday message.
4. Use **Relight magic** to relight the candles.
5. Select **Close Grimoire** to smoothly close the book and hide the cake.

For local development, serve the folder with XAMPP, VS Code Live Server, or another static server:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Project Structure

```text
cake/
├── index.html      # Page structure and birthday message
├── styles.css      # Layout, artwork, responsive styling, and CSS effects
├── script.js       # GSAP timelines, fallback animations, and interactions
├── img/            # Background, grimoire, clover, character, and decorative artwork
└── README.md       # Project documentation
```

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- [GSAP v3.12.5](https://gsap.com/) via CDN
- Google Fonts (`Anton` and `Barlow Condensed`)

GSAP and Google Fonts require an internet connection. The page includes a vanilla JavaScript animation fallback if GSAP is unavailable.

## Controls

| Control | Action |
| --- | --- |
| Open Grimoire | Opens the book and reveals the cake |
| Blow out the flames | Extinguishes candles and opens the birthday message |
| Relight magic | Relights the candles |
| Close Grimoire | Hides the cake and closes the book |
| Continue the adventure | Closes the birthday message |

## Assets

The `img/` folder contains the artwork used by the page:

- `background.jpeg` — full-page fantasy backdrop
- `grimoire.png` — open grimoire artwork
- `5 leaf.png` — five-leaf clover emblem
- `gon 2d.png`, `kill.png`, `kurapika.png`, `leorio.png`, `his.png`, `ant king.png` — transparent Hunter × Hunter characters
- `asta.png`, `yuno.png` — Black Clover characters

JPEG source variants are retained for several images.


