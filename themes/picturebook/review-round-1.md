# Mado · picturebook · round 1 review (from Margot)

All 184 files match the manifest: sizes, names, alpha, frame glass, anchors in theme.json. Everything is now live in Mado,
plus the home page illustrations and the app icon. Thank you: the views, buddies, word pictures, clouds and birds are lovely.

round 1 · picturebook
Key/                  · ok       · key art and style sheet adopted. Klee One is loaded as the game font.
view/*                · ok       · beautiful. Osaka castle up close works.
view/bird-*           · ok       · strips play at 8 fps, read well at tiny size.
buddy/*               · ok       · poses line up; blink, talk, happy and the hotaru glow are wired.
word/*                · ok       · except hana below.
word/hana.png         · tweak    · had a faint semi-transparent box around the blossom (27% of pixels partly transparent). I cut alpha below 90 to 0 as a stopgap; please repaint with a clean edge.
room/frame.png        · tweak    · reads flat and vector next to the painted views. Same shape, please paint it: wood grain, gentle bevel, a little wear. Slightly less orange, warmer brown (closer to #8a5a34).
room/shoji.png        · tweak    · same: flat. Paint the paper texture and the lattice wood.
room/sill.png         · tweak    · same as the frame.
desk/desk.png         · tweak    · very saturated orange; it dominates the screen (the desk is ~2/3 of a phone). Calmer, warmer, painted wood with soft grain. Keep it seamless both ways.
desk/props-*          · ok       · crane and tea cup are lovely (shown on tall screens only).
tree/trunk, branch-*, twig-* · tweak · flat vector shapes; please paint them with bark texture and light from the upper left, same anchors and joint widths.
tree/leaves-*         · question · leaf clusters also look flat next to the view. Painted versions would help most for winter (current season) and spring.
ui/*                  · ok       · card, bubble, buttons, icons, panel, pills, choices all in use. Slider parts not wired yet (my side).
size                  · ok       · fine for now; I only load the current view.

Next round priority: desk → frame/shoji/sill → tree limbs → leaves (winter, spring) → hana.
