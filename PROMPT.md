# LATE EDITION

**Sprint across a migrating flock of newspaper cranes. Every jump changes tomorrow's front page.**

Build a side-on, free-flowing 2.5D rooftop game in a fully modelled paper city. A bicycle courier has abandoned the impossible traffic and is running across a copy of the morning edition. The town is printed on the beating wings of a thousand origami cranes flying toward the monsoon. The entire borough is made of cream newsprint, black halftone shadows, vermilion editorial marks and little traces of cobalt registration ink. At the far end of the flock, a great travelling press is strapped between two enormous, slow-beating wings. Get a handwritten correction to the last letter of the headline before the press prints your obituary.

## The courier and the paper

Make Kit a lanky adult with a copper undercut, rolled blue work trousers, high lace-up shoes, one crooked white collar and a red dispatch bag. Fold the fabric like cut illustration stock but animate an athletic human skeleton. Keep elbows, wrists and fingertips articulate. Use two-bone IK to lock a landing foot and both hands to a rotating awning. Do a shoulder roll to disperse a hard landing. Delay the bag and loose pages by a few beats. Let the protagonist turn an eye toward a closing fold before committing.

Use a 1.75 m runner, 3 m shop fronts, rows of bay windows and oversized letterpress furniture in the distance. A real masthead is a steel girder here. Lampposts are punctuation. Cross a tram made of classified columns. The weather forecast rains into an actual gutter. A photo booth spits out different pictures of your last jump. Use hand-written original headlines with real kerning in the few places the camera gets close. Reserve broad unprinted sky around every landing.

## Movement and consequences

Auto-run right or hold right to build momentum. Down slides beneath type blocks. Tap Space to jump, hold to lengthen the arc, press again near a fold to grab its lip. Release into a swing or vault. For touch, divide the bottom corners into slide and jump, use hold for the grab. Buffer a late jump by 100 ms and make momentum transfer from moving platforms real. Model each fold as a thick page rotating around a scored hinge. Transform the collider and rider in the same local coordinates. Signal an impending fold with a red crease racing along it. Offer two ways off the first roof, one clean wall-run and one riskier swing on a hanging strip of print.

If the press catches you or two pages close on you, the character becomes a perfectly flat two-color print of their last pose. A tiny newsboy silhouette stamps REPRINT and the runner peels out of a safe column about 1.5 seconds later. A plunge into the black gutter ink has the same cost. Preserve a little tally of reprints. Let a perfect run put a tiny gold correction mark beside the ending.

Make the final line initially read CITY LOST. Grabbing a fallen strip replaces LOST with SAVED as the page slaps down on a real café table. The epilogue should show the same living town as a printed picture of the run.

## The great paper migration

Build the geography around an impossible cause and effect. The stroke of a wing raises one end of the street, scoops air under the courier's heels and lifts the next city block into reach. Miss that updraft and the roof descends into a lower route across the weather page. A strip torn away by your landing becomes a paper fledgling and flies alongside until the end. Count these fledglings in the final shot.

Begin along the neck of a bird with a forty-metre wingspan. The whole triangular beak scythes open to show your first landing, a dense neighborhood of blue shop shutters on a different bird. Track sideways to show the V formation over rain-filled rice terraces, winding rust-red levees, mirror paddies and cloud shadows. Near paper buildings cast sharp scissor shadows. The far bird silhouettes become brushstrokes in warm haze. Let the closest crane blink through the round hole in the newspaper's letter O.

Simulate each bird from a shared skeletal fold hierarchy with individually offset stroke cycles. Parent the roof, collision edge, windows, cloth signs, gutters and hanging tram to the same moving bone. Correct the landing foot in platform local space. Use cubic Hermite splines for flock paths, leading-edge torsion and a flexible tail crease. Pin the hero's shadow on the paper even when its normal swings past vertical. During wide shots, keep at least three scales of bird moving. No other world in this set uses a printed surface, a bird as terrain or a reactive headline.

## Twelve rendering decisions

1. **Physically based rendering (PBR).** Separate fibrous uncoated stock, a lacquered printing cylinder, iron type, a leather satchel and tacky liquid ink with independent BRDFs.
2. **Procedural noise.** Use a seeded curl field to distort pasted corners and a very gentle fibre breakup. Lock ink bleed to the printed coordinates.
3. **Normal mapping.** Emboss masthead serifs and ink pressure. Put deep folds, cut edges and turned pages into real geometry.
4. **Roughness map.** Map dry paper, scuffed bag corners, greasy thumb marks and wet black headlines to distinct highlight widths.
5. **Ambient occlusion.** Anchor window flaps, stacked page edges and shoes. Project small contact shadows onto the currently moving fold.
6. **Subsurface scattering.** Show daylight passing through thin newsprint with a thickness mask and faint reversed text. Folded seams should be visibly denser. Catch a muted red shadow of the printed route on the back of a wing as it crosses the sun.
7. **Planar reflections.** Use a clipped reflection camera in the long rain gutter below the rooftop sprint. Reflect reversed shop letters with a restrained ripple. In the rice paddies below, give each terrace a differently angled sky response and let a crane reflection race along the water.
8. **Soft directional shadows.** Use late morning window light across the desk. A page lifting toward camera should drag an enormous moving shadow over the street.
9. **Fresnel rim light.** Give the satchel and wet tram roof a grazing glint. Paper stays largely diffuse.
10. **Water caustics.** Refract the weather column's rainwater onto the submerged print in the gutter. Let a falling droplet break the light pattern.
11. **Volumetric lighting.** Use sparse paper dust inside slanting sunbeams through the press. Clear the air around legs during the crucial wall-run.
12. **ACES filmic tone mapping.** Hold fine grey ink lines against the white of the page and preserve rich vermilion without glowing reds.

## One minute in the game

- **00–04** Open on the courier already sprinting along the top of a word. The street folds vertical under their heel as the giant paper crane beats its wing. Run three steps straight up it and vault a comma.
- **04–14** Ease out just enough to show shops, the tram and the entire migrating flock gliding over flooded paddies. Slide beneath a dropping headline slab. Two shadows agree exactly on the fold.
- **14–24** Swing off the classified ads. On release the newsprint tears along its perforation. Follow a glance into the reflecting gutter below the weather column.
- **24–33** Let the fold catch the courier once. Hold the flat pose for a readable beat, show the revised headline and peel straight into a successful retry. Keep the death on the running clock.
- **33–46** Ride the rotary drum up through a circle of real raised type. Roll the lens gently around the axle. Transfer to the tip of the lead crane as it banks toward the last sheet.
- **46–56** Sprint along the last red proofreading stroke and snag SAVED as the sheet closes. Give the player a last jump they can genuinely miss.
- **56–60** Match the rectangular page edges to the finished paper at the café. The miniature runner bows while the torn paper birds land in the masthead. Show the real number of reprints in the issue box.

Score with an original nimble acoustic breakbeat, plucked strings, dry brushes and a huge pause for the press. Record folds, stamp contacts, shoe squeaks and the pneumatic page lift separately. Proof the rotating type, moving seams, distant halftones and nearest face in motion. Mipmap away dots before they moiré.

## Human performance

Treat Kit as an adult traceur. Frame the forward lean, the opposing swing of the hips and shoulders and the diminishing delay from elbow to wrist to fingertips. Roll the sole over the ball of the foot before lifting. Keep the point in contact stationary relative to the moving wing. Preload the hips for a leap, let the rear heel follow, spot the next roof and reach with the leading foot before the body absorbs the impact. Alternate the lead leg according to the last step. Rehearse a low slide, an interrupted sprint, a missed lip, a hanging recovery and a full-speed landing in sequence. Watch the satchel settle independently of the spine and keep both forearms clear of its corners.

Study the athlete at full speed and one-quarter speed. Check frontal, side and low three-quarter views at the same instant. Measure sliding in local contact coordinates. Check bent joints, fingertips, hair, cloth and carried objects for disappearing parts or intersections. Test slow and fast input, transitions in both directions and recovery from failure. Preserve player control throughout.

## Refinement passes

Give this world a minimum of two hours of active development, rendering, inspection and refinement. Record the work and the changes at matching camera positions. Exclude time between work sessions. Continue beyond the minimum when the movement or image still needs improvement.

Render the exact same wingbeat twice, once from the running camera and once from a low inspection camera. Keep the heel fixed relative to the moving crease during stance. Watch paper layers roll over one another as the page rises. Check that the shadow of the flapping crane moves across the street before the courier arrives. At the end, match the landing and the newspaper photograph to the run.

## Build, capture and prove it

Use Three.js and WebGL 2 with local assets and an offline entry point. Go straight into a live view. One high-detail default, no quality menu. All hero objects must have depth, a back side and a believable silhouette in motion. Use bevels, weighted normals, tangent-space detail, real articulation and parallax. No stickers, looping video backgrounds or camera-facing actors. Use sRGB for color textures, linear data for normal, AO and roughness, linear-light shading, appropriately filtered mipmaps, anisotropic texture filtering and a single display transform. Prewarm the expensive materials. Profile GPU time, frame-time spikes, draw calls, overdraw and texture memory before cutting detail. Batch repeats, use instancing, frustum culling and stable LOD transitions. Keep the hero sharp and preserve shadow casters outside the view.

Run deterministic fixed-step physics with interpolated poses. Record actions, events and a seed. Test keyboard, touch, lost focus, deliberate death, recovery, a second failure, a clean win and replay. Restore a safe moving state on retry, clear held inputs, count the death once and keep a clean-run record separate. Give the player a short readable controls guide, pause, restart and mute. Save personal bests locally. Avoid mid-run pop-ups and constant timers. Build a legible finish with actual performance data.

Capture the real playable simulation. Every major action in the film must be reachable by a player. Label scripted inputs and any camera-only changes in the delivery notes. Start on action at frame zero. Preserve a native landscape 3840 × 2160 master at 60 fps where supported, exactly 3,600 distinct samples for a 60-second cut. Use strong anti-aliasing, coherent specular filtering, gradual focus changes and no baked bars. Make a separate sharing file if space permits. Commission original instrumental music and effects through Sound. Sync impacts to the game event log, leave headroom and listen on small speakers.

Watch difficult sequences in motion in separate low-bitrate 400p and 720p phone simulations. Check the first and last frames, presentation timestamps, duplicate frames, complete audio, sudden exposure steps and transitions during fast movement. Correct defects at source and retest. Distinguish local checks from platform playback. Deliver the playable build, source, this prompt, controls, master and honest verification notes. Measure sizes and performance before quoting them. Keep everything local until publication is requested.
