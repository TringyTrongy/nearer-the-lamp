---
name: Nearer the Lamp
description: A lit cloth, three leather shadow puppets and one oil lamp, on a desk of dark wood.
colors:
  night: "#1c0805"
  wood: "#2c0f08"
  glow: "#ffb84d"
  cloth: "#ffe3b0"
  ink: "#120604"
  dye-hide: "#d98a35"
  dye-red: "#c41f14"
  dye-green: "#1f7a3c"
  dye-gold: "#f0a81e"
  dye-skin: "#e0a050"
  dye-blue: "#1c5a78"
  dye-dark: "#4a1a0c"
  dye-pale: "#fff3d8"
  leather-button: "#c98a3a"
  leather-button-hover: "#e0a24a"
  leather-button-pressed: "#ffd98f"
  focus: "#ffffff"
typography:
  display:
    fontFamily: "Ramaraja, Georgia, serif"
    fontSize: "clamp(2.6rem, 3.5vw, 3.6rem)"
    fontWeight: 400
    lineHeight: 1
  headline:
    fontFamily: "Ramaraja, Georgia, serif"
    fontSize: "2.1rem"
    fontWeight: 400
    lineHeight: 1.1
  figure:
    fontFamily: "Ramaraja, Georgia, serif"
    fontSize: "1.9rem"
    fontWeight: 400
    lineHeight: 1
  note:
    fontFamily: "Ramaraja, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.3
  body:
    fontFamily: "Suranna, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Suranna, serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1
rounded:
  none: "0px"
components:
  button-puppet:
    backgroundColor: "{colors.leather-button}"
    textColor: "{colors.night}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: ".3rem .3rem .35rem"
    width: "6.4rem"
  button-puppet-hover:
    backgroundColor: "{colors.leather-button-hover}"
  button-puppet-pressed:
    backgroundColor: "{colors.leather-button-pressed}"
---

# Design System: Nearer the Lamp

## Overview

**Creative North Star: "The cloth is the interface"**

The first screen is a lit cloth with three coloured leather shadows on it. Under it is a desk of dark wood that holds the name, the puppet buttons, one side-view slider and a short readout. A plain reading column follows. The tone is warm, hushed and handmade.

The light is worked out, not imitated: growth, softness, coloured light and overlapping shadows all come from the same calculation in the cloth shader. Controls are few and are drawn from the same materials as the scene (leather, wood, flame).

**Key Characteristics:**
- Lamplight gold on near-black brown. Strong colour belongs to the leather.
- Two serif faces, one weight each.
- Square edges, no cards, no icons beyond the drawn flame.
- The puppets and the desk grain are drawn in code; there are no photographs on the page.

## Colors

A night-time palette with one accent, the flame.

### Primary
- **Flame gold** (#ffb84d): headings, links, the figure in the readout, the pressed-button ring, the flame, the text-selection background. The beam in the side view uses it at 25% alpha (#ffb84d40).

### Neutral
- **Night** (#1c0805): page ground, browser theme colour, button text. The side view shades the blocked beam with it at 70% alpha (#1c0805b3).
- **Wood** (#2c0f08): base of the desk, under a gold-to-night gradient and a generated grain (base #3a160b).
- **Cloth cream** (#ffe3b0): body text, the cloth line and grip in the side view.

### Puppet dyes
Used only inside the puppets and their button thumbnails.
- **Ink** (#120604): outlines, hooves, legs, hair.
- **Hide** (#d98a35), **Skin** (#e0a050): bodies.
- **Red** (#c41f14), **Green** (#1f7a3c), **Blue** (#1c5a78), **Gold** (#f0a81e): cloths, feathers, ornaments.
- **Dark hide** (#4a1a0c): the deer's far legs.
- **Pale** (#fff3d8): the deer's tail.

A canvas fill of pure white means a hole: the light passes through untouched.

### Control colours
- Puppet buttons: #c98a3a, hover #e0a24a, pressed #ffd98f.
- Side view: far shadow #7a1c0c, puppet #ff7a3d, flame core #fff4d6, lamp base #c98a3a.

### Cloth light
These are shader RGB values before tone mapping, not screen hex.
- Lamplight across the cloth: (1.0, 0.47, 0.12), falling off as 1 / (1 + r squared) squared, times 1.6.
- Hot centre behind the lamp: (1.0, 0.72, 0.34), two Gaussians.
- Unlit floor: (0.016, 0.006, 0.003).
- Hem: red (0.75, 0.1, 0.04) sawtooth with a 5.5 cm pitch over a near-black (0.05, 0.02, 0.02) edge.
- Output is mapped with `1 - exp(-1.55 c)`, then raised to the power 1/1.5.

### Named Rules
**The Dyes Stay In The Leather Rule.** Red, green and blue appear in the puppets and on the hem, not in text or layout.

## Typography

**Display Font:** Ramaraja (with Georgia, serif)
**Body Font:** Suranna (with Georgia, serif)

Both are self-hosted WOFF2 files under the SIL Open Font License, loaded with `font-display: swap`; Ramaraja is preloaded. Both come from Telugu type design and carry Latin.

### Hierarchy
- **Display** (400, `clamp(2.6rem, 3.5vw, 3.6rem)`, 1; 2.5rem at 820px and below): the name, once.
- **Headline** (400, 2.1rem, 1.1): article sections, margin 2.8rem above and 0.5rem below.
- **Figure** (400, 1.9rem, 1): the size multiple in the readout.
- **Note** (400, 1.0625rem, 1.3): the edge-width line.
- **Body** (400, 1.25rem, 1.5): everything else; the column is at most 38rem.
- **Label** (400, 1.125rem, 1): puppet buttons. Footer text is also 1.125rem.

Headings use `text-wrap: balance`. Links keep their underline, offset 0.18em.

## Layout

- The cloth is full width, `calc(100svh - 11.5rem)` tall, at least 22rem.
- The desk (at least 11.5rem) is a three-column grid: `minmax(17rem,1fr) auto minmax(20rem,1.1fr)`, gap `1rem clamp(1.6rem,3.4vw,4rem)`, top-aligned: name and hint, buttons, side view and readout.
- Page side padding is `clamp(1.1rem, 3.4vw, 3.4rem)` on the desk and article.
- The article is one centred column.

### Breakpoints
- **1100px and below:** cloth 56svh; desk becomes `auto 1fr`, with the name across both columns.
- **820px and below:** cloth 52svh, at least 17rem; one column; buttons share the row and thumbnails shrink to 4rem; the hint reserves 3.75rem so the page does not jump.

### The cloth's own frame
The scene is measured in metres. Landscape shows a height of 1.16 m; portrait shows a width of 1.12 m. When the view is wider than 1.25 times its height, the three puppets stand on one line above the hem; otherwise the peacock is raised.

## Elevation & Depth

There are no box shadows. Depth is light: the glow along the top of the desk, the lamp's falloff, and the softness of each shadow, which grows with distance from the cloth. The only shadows in the design are the puppets'. Cloth texture (weave, fine noise, folds, two seams) is computed in the shader; the weave fades out when it is too fine for the pixel size.

## Shapes

Controls have square corners. Curves belong to the puppets and the flame.

### How the puppets are drawn
Each puppet is painted on a square canvas (1024px, or 768px when the window is 820px or narrower at load) as a map of what the leather lets through: white is a hole, black is thick hide.

- **Piece:** most body parts are a closed Catmull-Rom curve through a few points, filled with one dye and stroked in ink with round joins.
- **Punched holes:** a row of round white holes just inside the outline, spaced along the curve, left out where they would crowd the edge. Row, spacing and radius vary by piece; small pieces have none.
- **Rosettes:** one centre hole and a ring of 6 to 10 smaller ones.
- **Beads:** dyed discs with an ink rim, set along an arc (necklaces, anklets, headband).
- **Bands:** a dyed strip between two ink edges (bangles, cuffs).
- **Eye:** the long almond eye with a white ground, ink rim, round pupil and a brow stroke above; used on all three puppets.
- **Joints:** parts rotate about pivots. The deer has two-part legs and a nodding neck, the peacock a fanning tail of two feather rings, the dancer two-part arms with hands, a plait and a skirt.

Sizes in metres: deer 0.66, peacock 0.72, dancer 0.68.

## Components

### The cloth
The main control: a focusable WebGL2 canvas. Drag a puppet (cursor `grab` over one); arrows move the picked puppet. On touch, a drag that starts on a puppet moves it, and vertical swipes elsewhere scroll the page. Each pixel samples 24 points of the flame (1.4 cm wide, 4.2 cm tall). Device pixel ratio is capped at 2 and about 1.5 million pixels, and is reduced if frames run slow. A lost context shows a message and relights on restore.

### Puppet buttons
Three leather swatches, each a small shadow (drawn from the puppet's own painter, `mix-blend-mode: multiply`) above its name. Gap 0.7rem (0.5rem narrow). Hover lightens; `aria-pressed="true"` turns pale gold with a 3px gold ring offset 3px. Keyboard focus uses a white ring instead.

### Side-view slider
An 80px SVG diagram of cloth, puppet and lamp from the side, with the beam, the blocked part and the resulting shadow height on the cloth line. A native range input lies over it with its track and thumb made invisible (thumb 44 by 80px), spanning the allowed puppet positions, 0.97 to 0.3 of the way from the lamp. Cursor `ew-resize`. The drawing is the slider's visible form.

### Readout
Two lines under the slider: whose shadow, how many times its size (the large gold figure), and the width of the soft edge in millimetres (whole numbers under 10, then steps of 5).

### Hint
One line under the name, `role="status"`, that changes with what the visitor does and reports failures.

### Wood desk
A warm gradient over a grain drawn once on a canvas (four planks, wavy strokes, one knot each) and set as a JPEG background, 1400 by 420px, repeating over the wood colour.

## Motion

- **Demo:** until a puppet is taken, the deer walks and the dancer steps towards the lamp and back. The first drag, button press, arrow key or slider use ends it.
- **Following:** shadows ease after the pointer; distance to the lamp eases too.
- **Limbs:** walking follows sideways travel; loose parts lag on a damped spring and settle; the peacock's tail opens when it stands still; a puppet turns to face its travel.
- **Flame:** the light sways, stretches and flickers by a few percent.

### Reduced motion
With `prefers-reduced-motion: reduce`, the demo does not run, the flame is still, the limbs are held in a fixed pose with the tail open, and drawing stops when nothing is moving. Puppets still ease to where they are put and still turn to face that way.

## Accessibility

- Touch, mouse and keyboard all work; each puppet has a named button in a labelled group.
- The cloth has `role="application"` and a label that says how to move a puppet.
- The slider has a label and an `aria-valuetext` giving puppet, size and edge width.
- Focus is a 3px white ring; on the cloth it is inset and shown only after keyboard use.
- In forced colours, buttons gain borders (Highlight when pressed) and the side-view lines use CanvasText.
- Without WebGL2 the controls are disabled and the hint says why; without JavaScript a notice appears. The article is plain HTML.

## Do's and Don'ts

### Do:
- **Do** keep the cloth as the first and largest thing on the screen.
- **Do** get shadow size, softness and colour from the light calculation.
- **Do** draw new puppets as dyed, inked, punched pieces on a white ground.
- **Do** keep text in cloth cream or flame gold on the dark brown ground.
- **Do** say what is invented, as the article does.
- **Do** hold the flame and limbs still under reduced motion.

### Don't:
- **Don't** make it look like a museum kiosk.
- **Don't** add sepia filters, mandala wallpaper or glowing neon on black.
- **Don't** fake softness with a blur filter.
- **Don't** use the leather dyes for text or layout colour.
- **Don't** round the controls or add drop shadows.
