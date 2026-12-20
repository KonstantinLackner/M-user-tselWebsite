# Mäuserätsel

A comic-style riddle website. Ten riddles; every riddle solved unlocks the next part of the story and a comic.

## Adding your content

Everything you need to edit is in **`content.js`**:

- the riddle questions and the answers each one accepts
- an optional hint per riddle
- the story text for each chapter
- the file name of each comic

Put the comic images in **`comics/`** as `01.png` … `10.png`, or change the `comic:` paths in `content.js` to match your file names (JPG, PNG, WebP and GIF all work). Until an image exists, the site shows a "Comic coming soon" placeholder.

The mascot is `assets/mascot.png`.

## Viewing it locally

Just open `index.html` in a browser – no build step or server needed.

## Publishing on GitHub Pages

1. Push to GitHub.
2. In the repository, go to **Settings → Pages**.
3. Under "Build and deployment", choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. After a minute the site is live at `https://<username>.github.io/<repository>/`.

## Notes

- Progress is saved in the visitor's browser, so they can come back later. "Start again" in the footer resets it.
- Answers ignore capitals, punctuation, umlauts and leading articles ("The Cheese!" = "cheese").
- Anyone who opens `content.js` can read the answers. That's fine for a fun site; it isn't a secure puzzle.
