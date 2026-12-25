# Nearer the Lamp

Three leather shadow puppets, one oil lamp and a cloth. Bring a puppet nearer the lamp and its shadow grows, and goes soft.

**[Light the lamp](https://tringytrongy.github.io/nearer-the-lamp/)**

![A deer, a peacock and a dancer as coloured shadows on a lit cloth](media/nearer-the-lamp.gif)

Drag a puppet, or choose one and use the arrow keys. The slider takes it from the cloth to the lamp.

## How it works

Nothing is blurred on purpose. For every pixel of the cloth, a fragment shader looks back at 24 points spread over the flame. Each look passes through the plane of each puppet, at that puppet's own distance, and picks up the colour the leather lets through there. The pixel is the average.

Four things follow from that one step:

- **Size.** A puppet at a fraction `t` of the way from the lamp to the cloth throws a shadow `1 / t` times its size.
- **Softness.** Its edge is `flame × (1 − t) / t` wide. The flame is 42 mm tall and 14 mm wide, so shadows are softer up and down than across.
- **Colour.** Dyed hide tints the light. Where two puppets overlap, their colours multiply.
- **Flicker.** The flame's points sway, and every soft edge moves with them.

The puppets are drawn with canvas paths in `src/puppets.js`: jointed pieces, each with an outline and punched holes. The page uploads them as textures, and only repaints the ones that moved. A shader looking through 24 points can leave faint repeats at the softest edges, so each look reads a slightly smoothed copy of the texture, about as wide as the gap between two flame points.

`src/light.js` holds the geometry, and the tests check it without a browser.

## What I measured

| | |
|---|---|
| Frames a second on my laptop (RTX 4060), 1440 × 900 | about 45 |
| The same, in a 700 × 500 window | about 75 |
| Soft edge found by counting how much flame each point can see, against the formula, at four distances | within 0.2 mm |

If frames take too long, the page draws fewer pixels.

## Limits

- I drew the puppets. They are not copies of a traditional design, and no puppeteer has seen them.
- The colours are what I think lit, dyed hide looks like. I did not measure any.
- Light only passes through leather. It does not scatter inside it, and the cloth glows by a simple rule.
- The cloth hangs flat, a metre from the lamp. Real screens and lamps vary.
- It needs WebGL2. I have not tried it on a real phone.

## Run it

```
node serve.js
npm test
```

Six tests. Among them: halfway to the lamp a shadow is twice the size, the soft edge matches the formula, and a shaken puppet settles.

Read: [Tholu bommalata](https://en.wikipedia.org/wiki/Tholu_bommalata), [Togalu gombeyaata](https://en.wikipedia.org/wiki/Togalu_gombeyaata), [Shadow play](https://en.wikipedia.org/wiki/Shadow_play).

Fonts: Ramaraja and Suranna, both under the Open Font License. Code: MIT. Built with Claude Code.
