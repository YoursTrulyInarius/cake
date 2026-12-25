# Black Clover Birthday Magic

A cinematic, interactive birthday experience inspired by *Black Clover*. The project combines a magical grimoire, animated cake, candle controls, and a personalized birthday message in a responsive single-page website.

## Features

- Animated vertical grimoire with leather cover, page stack, clasp, seal, and page edges
- Smooth Anime.js open/close timeline
- Cake reveal and disappearance synchronized with the grimoire
- Five animated candles with blow-out and relight controls
- Personalized birthday message displayed after blowing out the candles
- Floating Black Clover artwork and ambient magic particles
- Responsive layout for desktop and mobile screens
- Keyboard-friendly controls and accessible dialog labels

## How to Use

1. Open `index.html` in a browser.
2. Select **Open Grimoire** to reveal the cake.
3. Select **Blow out the flames** to show the birthday message.
4. Use **Relight magic** to relight the candles.
5. Select **Close Grimoire** to smoothly close the book and hide the cake.

For local development, serve the folder with XAMPP, VS Code Live Server, or another static server. Opening the file directly also works for most browsers.

## Project Structure

```text
cake/
├── index.html      # Page structure and birthday message
├── styles.css      # Layout, artwork, responsive styling, and CSS effects
├── script.js       # Interactions, Anime.js timelines, and particles
├── img/            # Grimoire, clover, character, and decorative artwork
└── README.md       # Project documentation
```

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- [Anime.js v3.2.2](https://animejs.com/) via CDN
- Google Fonts (`Anton` and `Barlow Condensed`)

Anime.js and Google Fonts require an internet connection. The page includes a basic fallback if Anime.js is unavailable.

## Controls

| Control | Action |
| --- | --- |
| Open Grimoire | Opens the book and reveals the cake |
| Blow out the flames | Extinguishes candles and opens the birthday message |
| Relight magic | Relights the candles |
| Close Grimoire | Hides the cake and closes the book |
| Continue the adventure | Closes the birthday message |

## Assets

The `img/` folder contains the artwork used by the page. The project uses PNG assets for the visible interface and also retains JPEG source variants for several images.

## Suggested Commit Name

```text
feat: create interactive Black Clover birthday grimoire
```
