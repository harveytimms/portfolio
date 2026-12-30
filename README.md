# Harvey Timms Portfolio

https://harveytimms.github.io/portfolio/

One scrolling page: `index.html`, styled by `assets/site.css`. Images are in `images/<project>/`.

## Add an image

1. `python3 tools/prepare_images.py photo.jpg images/<project>/<name>.jpg` (needs Pillow). It resizes the photo, removes location data and prints an `<img>` tag.
2. Paste the tag into a `<div class="row">` in that project's section of `index.html`. Use `<div class="row small">` for team photos.

## Add a project

Copy a `<section>` in `index.html` and change the name, type and date, sentence and images.

Changes on `main` go live through GitHub Pages.
