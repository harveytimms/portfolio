# Harvey Timms Portfolio

| Page | Address | Files |
| --- | --- | --- |
| Engineering Portfolio | https://harveytimms.github.io/portfolio/ | `index.html`, `assets/main.css`, `assets/main.js` |
| Design Portfolio | https://harveytimms.github.io/portfolio/design-portfolio/ | `design-portfolio/index.html`, `assets/design-portfolio.css` |

Both pages share the images in `images/<project>/`. Changes on `main` go live through GitHub Pages.

## Add an image

1. `python3 tools/prepare_images.py photo.jpg images/<project>/<name>.jpg` (needs Pillow). It resizes the photo, removes location data and prints a tag for each page.
2. Paste the tag into that project and write the description.
   - **Engineering Portfolio:** inside `project-photos` for the right-hand column, or at the end of `project-copy` to sit under the text.
   - **Design Portfolio:** inside `images`. Photos are cropped to fit; use `<figure class="fit">` to show a graph or sketch whole. Add `two` to the `images` class for a row of two, or `wide` to a figure to span two columns.

## Add a project

- **Engineering Portfolio:** copy an `<article class="project">` in `index.html`.
- **Design Portfolio:** copy a `<section>` in `design-portfolio/index.html`.
