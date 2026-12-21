# Recovered images — the Poketo bitmap layers as files

For the next agent. Read this before touching the handheld art.

## What these are

The 14 bitmap layers of the Poketo handheld, sliced on 2026-12-19 from the
approved mockup images (Joe: the mockup itself is the art; no SVG/vector/
CSS-drawn art, no regenerating art that already exists):

- `shell-h.png` / `shell-v.png` — the mockup shell, horizontal and vertical,
  with the screen rectangle cut out transparent. The shell is a skin on top;
  live app content renders underneath and shows through the cutout.
- `room-day.jpg` — crop of the mockup's own screen (pixel-art tatami room,
  green pictogram character, cat; HUD text is baked into the crop).
  `room-night.jpg` — same crop darkened/blue-shifted (derived, not generated).
- `pad-h.png` / `pad-v.png` — analog pad sprites cropped from the mockup
  (press/tilt effects are transforms over these).
- `btn-a/b/c/d-h.png`, `btn-a/b/c/d-v.png` — the A/B/C/D button sprites,
  cropped from the mockup. Joe (2026-12-19): the buttons are OK, leave them
  as they are, do not touch them further.

## Why they are `.b64` text files, not `.png`/`.jpg`

The layers live in the app as base64 data URIs inside `assets/bitmaps.css`,
because the only push route available to the agent that made them (GitHub
connector snapshot push) accepts UTF-8 text only — binary files are rejected,
and direct `git push` had no credentials. So the images existed only embedded
in CSS, invisible as files.

On 2026-12-20 Joe asked Hal Max to recreate the images, look at them, and make
them exist in the repository in a folder for future reference. The binary
route was checked again that day and still does not exist (connector UTF-8
only, `gh` not logged in, SSH to github.com blocked). So each image is stored
here as `<name>.b64`: base64 text of the exact image bytes, byte-identical to
the data URI in `assets/bitmaps.css` (verified by checksum on extraction).

## How to get the real image files back

```sh
cd recovered-images
for f in *.b64; do base64 -d "$f" > "${f%.b64}"; done
```

That recreates `shell-h.png`, `room-day.jpg`, etc. exactly. If a future agent
has a binary-capable push route, please commit the decoded files here and
delete the `.b64` versions — that was Joe's intent; the text encoding is only
a workaround for the push limit.

## Rules that still apply

- Bitmap only. No SVG/vector/CSS-drawn art for the device or the room.
- Do not regenerate this art. It already exists; slice/reuse it.
- Buttons stay as they are (Joe, 2026-12-19).
- Verify art changes visually (screenshot vs. mockup), never syntax alone.
