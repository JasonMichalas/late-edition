# Late Edition

**[Play in your browser](https://jasonmichalas.github.io/late-edition/) · [Read the production prompt](PROMPT.md) · [Browse the source](source/)**

You have one correction to deliver before the morning paper goes to print. The city is moving on the wings of giant origami cranes. Run across 18 folding rooftops, duck under the type and catch a swinging strip of newsprint. If you miss, your wipeout makes the front page.

![Kit running across the newspaper city during the morning flight](morning-flight.jpg)

## Can you beat 54.73 seconds?

The demonstration took one reprint. Choose **Run** to try for a clean time. A reprint brings you back to a checkpoint while the clock keeps ticking. Finish without a reprint to save your best time in this browser.

The **Watch a run** option plays a demonstration in the game engine. Take over at any point with a movement input. Start a fresh run for a personal best.

| Move | Keyboard | Touch |
| --- | --- | --- |
| Jump | Space, W or ↑ | Tap the right two thirds |
| Swing | Hold jump, then release | Hold the jump side, then release |
| Catch a missed edge | Tap jump again as you fall past the edge | Tap jump again |
| Slide | S or ↓ | Hold the left third |
| Roll | Hold slide just before landing | Hold the left third just before landing |
| Sprint | D or → | Automatic running at normal pace |
| Pause | P or Esc | Pause button |
| Sound / music | M / F | Sound / Music buttons |
| Restart | R or Enter | Run again at the end |

Try turning off the music while leaving the sound on. You can hear the change from fresh paper to brittle old newsprint and then the wet weather forecast.

## Play offline

Download [index.html](https://raw.githubusercontent.com/JasonMichalas/late-edition/main/index.html) and open it in a current browser with WebGL 2 and hardware acceleration. That single file is 4,000,063 bytes and includes the game, Three.js, effects and soundtrack. The full source repository is larger.

## Build and test

Use Node.js 24 and npm. From the repository root run

```sh
cd source
npm install
npm test
npm run build
```

Open the resulting `source/index.html`. The prebuilt copy at the repository root is the GitHub Pages release. To run the optional browser checks with Google Chrome installed, run `npm run check` in the same directory after building.

- [Route and physics](source/route.js) run at 120 Hz and drive the moving platforms, checkpoints and input replay.
- [Motion](source/motion.js) and [Kit](source/kit.js) coordinate the runner’s hands, feet, clothing and bag.
- [Cranes](source/cranes.js) and [pages](source/pages.js) build the flying city.
- [The press](source/proof.js) captures the actual game frame for the paper.
- [Audio](source/foley.js) maps events to sound effects and the included soundtrack.
- [Scenario tests](source/scenarios.js) cover clean runs, recovery, repeat failures and planted feet.

The [production prompt](PROMPT.md) records the creative brief. The controls above describe the shipped game. Three.js and typeface notices are in [THREE-LICENSE.txt](source/THREE-LICENSE.txt) and [FONT-LICENSE.txt](source/FONT-LICENSE.txt) and embedded in the HTML.

