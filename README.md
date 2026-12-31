# Harvey Timms Portfolio

Two separate sites. Changes on `main` go live through GitHub Pages.

| Site | Address | Files |
| --- | --- | --- |
| Engineering Portfolio | https://harveytimms.github.io/portfolio/ | `index.html`, `assets/main.css`, `assets/main.js` |
| Design Portfolio | https://harveytimms.github.io/portfolio/design-portfolio/ | `design-portfolio/index.html`, `assets/design-portfolio.css` |

Both use the images in `images/<project>/`.

## Add an image

1. `python3 tools/prepare_images.py photo.jpg images/<project>/<name>.jpg` (needs Pillow). It resizes the photo, removes location data and prints a tag for each site.
2. Paste the tag into that project and describe the image in `alt`.
   - **Engineering Portfolio:** inside `gallery`. Images in a row always line up at the same height. To crop one, change its shape, for example `--r: 4 / 3`.
   - **Design Portfolio:** inside `images`, and write the caption. Photos are cropped to fit; use `<figure class="fit">` to show a graph or sketch whole. Add `two` to the `images` class for a row of two, or `wide` to a figure to span two columns.

## Add a project

- **Engineering Portfolio:** copy an `<article class="project">` in `index.html`, then add its name to the links at the top of that section and on the home page.
- **Design Portfolio:** copy a `<section>` in `design-portfolio/index.html`.
