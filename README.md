# dina-didouche.fr

Personal portfolio of Dina DIDOUCHE, engineering student at EPITA and apprentice at JCDecaux,
focusing on DevOps and AI.

Live at **https://dina-didouche.fr** (GitHub Pages, custom domain via `CNAME`).

## Theme

Inspired by my Arch Linux + i3 desktop:

- top bar styled like i3bar, sections as numbered workspaces
- an Alacritty window running `fastfetch` in the hero
- section titles written as shell commands (`cat about.md`, `ls projects/`)
- footer styled like i3status, with a live clock (and a dino peeking over it)

Fonts: Inter (text) and JetBrains Mono (terminal details).
Colors are defined as CSS variables at the top of `css/style.css`.

## Structure

```
index.html          home: hero, about, education, experience, featured projects
projects.html       all projects
projects/*.html     project detail pages
css/style.css       the whole theme
js/script.js        footer year, i3status clock, active workspace highlight
images/thumbs/      lightweight WebP thumbnails used on project cards
images/og.png       link preview image (Open Graph)
```

No build step and no dependencies: plain HTML, CSS and JavaScript.

## Adding a project

1. Add a card at the top of the grid in `projects.html` (newest first; a commented template is there).
2. Put a 16:9 thumbnail in `images/thumbs/`, ideally WebP around 800×450:
   `magick source.png -resize 800x450^ -gravity center -extent 800x450 tmp.png && cwebp -q 80 tmp.png -o images/thumbs/name.webp`
3. If it's a featured project, add the same card to the projects section of `index.html`.

## License

MIT, see `LICENSE`.
