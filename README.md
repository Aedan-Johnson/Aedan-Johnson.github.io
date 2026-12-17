# About_Me_Website

My personal site, styled like an old green phosphor terminal: green on
black like `color 0A`, the VT323 pixel font, scanlines and glow, and double
line boxes with each section's title set into the top border. Faint code rain
runs behind my name in the top box. No frameworks, no build step, no external CSS library or fonts, just plain HTML/CSS and a little
vanilla JS.

## Files

```
index.html    the whole site: hero, about, awards, projects, experience,
              certs & skills, interests, the garage, contact
style.css     all of the styling, including the mobile breakpoints
matrix.js     the code rain canvas in the hero and the typed tagline
terminal.js   the optional terminal (whoami, projects, resume, ...), also
              powers the prompt in the Contact box
site.js       the date in the header and the highlighted nav item
fonts/        VT323, self hosted (SIL Open Font License, see OFL.txt)
resume.pdf    the resume the hero button and the terminal link to
images/       photos, see images/README.txt for exact filenames
```

## How it's built

Every section on `index.html` follows the same pattern:

```html
<section class="box" id="projects" aria-labelledby="projects-title">
  <h2 class="box-title" id="projects-title">Projects</h2>
  ...
</section>
```

The `box-title` heading is drawn into the top border of the double line
box. The nav at the top links to
`#id` anchors on the same page, no separate pages to maintain.

Tile grids for photos:

- `.tile-grid--square` for square album art (Interests > Music)
- `.tile-grid--poster` for poster shaped images (Movies, Games)
- `.tile-grid--mixed` for the Garage extras, add `tile--tall` to a
  `<figure>` to make it span both rows

Photos show in full color. A green tint that matches the screen is one line
at the top of `style.css`: swap `--img-filter` for the filter in the comment
above it.

## The code rain

`matrix.js` draws the rain on a `<canvas>` inside the hero only. It stays
dim, fades out as you scroll down, pauses when the hero is off screen or
the tab is hidden, and is switched off completely for
`prefers-reduced-motion` (the tagline then shows without typing).

## The terminal

A bonus way to get around: click Terminal in the header or press the `` ` ``
key. Commands: `help`, `whoami`, `projects`, `awards`, `resume`,
`contact`, `goto <section>`, `clear`, `exit`. Escape closes it. Everything
in it is also reachable from the normal nav.

## Stuff I still need to fill in

- **Resume PDF.** Save it as `resume.pdf` in the repo root; the hero
  button and the terminal's `resume` command link there.

- **LinkedIn URL.** Still a placeholder, search `index.html` for
  `your-linkedin-here`.
- **Photos.** None of the interest photos are in yet (profile pic, PC
  build, guitar, F1, album art, movie posters). Full list and exact
  filenames are in `images/README.txt`. `cyberpatriot-18.png` is the one
  real photo already in.
- **PC build specs.** The Garage has a spec table (CPU, GPU, RAM, storage,
  case, cooling) that's all placeholder text right now, search
  `index.html` for `Add your`.
- **Exact AWS certification name**, so it matches my badge instead of the
  generic placeholder that's there now.

## Adding another section

Copy the section pattern above into `<main>`, and add a nav link pointing at
its `id` if it should show up in the header.

## Publishing

Any static host works. I'm using GitHub Pages: push this folder to the
repo, then Settings, Pages, deploy from the main branch root.

## Accessibility and performance notes

- No external requests at all: system fonts only, no libraries.
- Code rain is capped at about 18 frames a second, pauses off screen, and is
  off for `prefers-reduced-motion`.
- Images are lazy loaded with real width and height set, so nothing jumps.
- Real `<table>` markup for certifications and the Garage specs; on phones
  the certification table turns into stacked cards.
- Skip link, visible focus outlines, and a screen reader copy of the typed
  tagline.
