# Harvey Timms Portfolio

https://harveytimms.github.io/portfolio/

One scrolling page: `index.html`, styled by `assets/site.css`. Images are in `images/<project>/`.

## Add an image

1. `python3 tools/prepare_images.py photo.jpg images/<project>/<name>.jpg` (needs Pillow). It resizes the photo, removes location data and prints a `<figure>` tag.
2. Paste the tag into that project's `<div class="images">` in `index.html` and write the caption. Photos are cropped to fit; use `<figure class="fit">` to show a graph or sketch whole. Add `two` to the `images` class for a row of two, or `wide` to a figure to span two columns.

## Add a project

Copy a `<section>` in `index.html` and change the name, type and date, sentence, images and captions.

Changes on `main` go live through GitHub Pages.
