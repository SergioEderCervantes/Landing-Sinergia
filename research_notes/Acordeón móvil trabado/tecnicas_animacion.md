# Techniques for smooth mobile accordion expand/collapse without per-frame layout (late 2026)

Context: Next.js 16 / React 19 / Tailwind v4, GSAP + ScrollTrigger, Lenis off on touch. 6-row independent accordion currently uses `grid-template-rows: 0fr → 1fr` and stutters on real phones; it sits over an expensive decorative background (clip-path polygon, gradients, halftone, a `will-change: transform` layer with a ScrollTrigger skewY scrub) and pushes the following sections down.

## Q0. Catalog: how each technique works, its per-frame cost, support, complexity and pitfalls

### Takeaway
Any technique that changes a box's real height every frame (`height`, `grid-template-rows`, `interpolate-size`/`calc-size()`, `::details-content`, Radix/shadcn keyframes, react-spring height, GSAP width/height Flip) runs layout and paint on every frame for the accordion and everything after it. Only the transform-based approaches avoid that: FLIP, scaleY with counter-scale, and clip-path combined with sibling transforms. View Transitions also qualify, because they animate snapshots. These approaches do layout once, at the start and end, and then animate on the compositor. Some techniques avoid reflow altogether: overlays, and pre-reserving the open height.

### Cited Findings

**1. `grid-template-rows: 0fr → 1fr` (current implementation)**
- Mechanism: a grid wrapper with an inner child that has `overflow: hidden`. The row track animates from 0fr to 1fr, which works only because grid tracks are animatable — [DEV Community](https://dev.to/francescovetere/css-trick-transition-from-height-0-to-auto-21de); [Stefan Judis](https://www.stefanjudis.com/snippets/how-to-animate-height-with-css-grid/)
- A CSS-Tricks article says content below an animated grid doesn't smoothly reflow with it — [CSS-Tricks](https://css-tricks.com/?p=356204)
- `transitionend` on `fr` values often doesn't fire reliably across browsers. A W3C thread suggests `minmax(0,0fr)`/`minmax(0,1fr)` — [gist](https://gist.github.com/gursuj/15aa5ddbf2e3e61e9ac64dcfc65524e9); [W3C list](https://lists.w3.org/Archives/Public/public-css-archive/2023Apr/0637.html)
- A freeCodeCamp author argues that animating height can't be made cheap, and moved to transforms instead — [freeCodeCamp](https://www.freecodecamp.org/news/animating-height-the-right-way/)

**2. FLIP (First-Last-Invert-Play), hand-rolled or with the GSAP Flip plugin**
- GSAP Flip flow: `Flip.getState(targets)` records position and size. You then change the DOM, and `Flip.from(state, opts)` applies offsets so elements appear unmoved before animating those offsets away. It returns a timeline — [GSAP Flip docs](https://gsap.com/docs/v3/Plugins/Flip/)
- By default Flip resizes with **width/height**. `scale: true` uses transforms instead and is "typically better performance". `simple: true` skips rotation/scale/skew math, and `prune: true` drops unchanged targets. `nested: true` is for parent and child targets. `absolute: true` takes elements out of flow and can make content below collapse. `Flip.batch()` coordinates flips across React components — [GSAP Flip docs](https://gsap.com/docs/v3/Plugins/Flip/)
- Flip has no 3D transform support and needs `box-sizing: border-box`. It recommends setting transforms through GSAP rather than CSS — [GSAP Flip docs](https://gsap.com/docs/v3/Plugins/Flip/)
- GSAP forum advice: run `ScrollTrigger.refresh()` **after** the accordion animation completes, not at its start, via `delayedCall` or `onComplete`. You can refresh a specific ScrollTrigger instance instead of all of them. Calling refresh in `onUpdate` during a height tween makes things laggy — [GSAP forum: ScrollTrigger under expanded accordion](https://greensock.com/forums/topic/29994-scrolltrigger-underneath-expanded-accordion-not-recalculating/); [forum 35508](https://greensock.com/forums/topic/35508-scrolltriggers-not-refreshing-on-accordion-openclose/); [forum 38398](https://gsap.com/community/forums/topic/38398-scrolltrigger-animation-is-laggy-when-page-height-varies/)
- Refreshing after the page gets longer can make the scroll position jump. That thread has no confirmed fix — [GSAP forum 43939](https://gsap.com/community/forums/topic/43939-how-to-maintain-page-position-with-an-expanding-horizontal-accordion-on-horizontally-scrolling-page/)
- In a Flip accordion thread, removing a class in `onReverseComplete` broke the layout. The suggested fix was to build expand and collapse as a timeline — [GSAP forum 30334](https://greensock.com/forums/topic/30334-gsap-accordion-with-flip/)

**3. scaleY on the panel with an inverse counter-scale on the children (Paul Lewis and Stephen McGruer, Chrome Developers)**
- Animate the container with `transform: scale()` instead of width/height/clip, and counter-scale the children by the inverse so they aren't distorted. The counter-scale is also a transform, so it is accelerated too. The article suggests `will-change: transform` — [Chrome Developers](https://developer.chrome.com/blog/performant-expand-and-collapse)
- Keyframes are generated in JS once, at startup: 100 steps with an eased container scale and `1/scale` for the children. They are injected as CSS `@keyframes` and played with `animation-timing-function: linear` because the easing is already baked in. Collapse needs its own keyframes, since a reversed ease-out feels sluggish. CSS keyframe transforms run on the compositor and aren't blocked by the main thread — [Chrome Developers](https://developer.chrome.com/blog/performant-expand-and-collapse)
- Why the keyframes are baked: linearly interpolating the counter-scale produces an "accordion" wobble rather than a clean expand — [Valdrin Koshi, Medium](https://medium.com/@valdrinkoshi/performant-expand-collapse-animations-93d99e80f7f)
- Caveats: text can look blurry on low-DPI screens from scale and counter-scale rounding (Chromium bug). The article doesn't address deep nesting, accessibility, or **content below being pushed** — [Chrome Developers](https://developer.chrome.com/blog/performant-expand-and-collapse)

**4. Motion (framer-motion) `layout`**
- Motion performs all layout animations with CSS `transform`, not width/height. It measures before and after the React render, computes the difference, animates a transform, and corrects distortion — [Motion docs](https://motion.dev/docs/react-layout-animations); [Mintlify mirror](https://www.mintlify.com/motiondivision/motion/react/layout-animations)
- A component can't see layout changes caused by a sibling that re-renders separately. Wrap the rows in `LayoutGroup` and give the following siblings `layout` too. The documented accordion pattern puts `layout` on the element, changes its height via `style`, and wraps several accordions in `LayoutGroup` — [Motion docs](https://motion.dev/docs/react-layout-animations)
- Scale correction: give direct children `layout` as well. `borderRadius` and `boxShadow` are corrected only when set via `style`. Use `layout="position"` for text or images whose aspect ratio changes. Changing `border` triggers layout and defeats the benefit. Inline elements and SVG aren't supported. Scrollbar appearance can trigger animations, so use `scrollbar-gutter: stable`. `layoutScroll` and `layoutRoot` are for scroll and fixed containers. Layout animations cost about 12 kB — [Motion docs](https://motion.dev/docs/react-layout-animations); [Vue scale correction](https://motion.dev/docs/vue-layout-animations)
- Motion's view of View Transitions: they take screenshots, can't be interrupted, block pointer events, and animate width/height of groups, so they get slower with many elements. They handle one animation at a time — [Motion docs](https://motion.dev/docs/react-layout-animations)

**5. AutoAnimate (FormKit)**
- One function, `autoAnimate(parent)`, animates the parent's direct children when they are added, removed or moved. Options are `duration`, `easing` and `disrespectUserMotionPreference` — [auto-animate.formkit.com](https://auto-animate.formkit.com/); [GitHub](https://www.github.com/formkit/auto-animate)
- I could not confirm from official sources whether it animates the parent's height with transforms or with width/height (see Gaps).

**6. `interpolate-size: allow-keywords` / `calc-size()` / `<details>` + `::details-content`**
- `interpolate-size` defaults to `numeric-only`. `allow-keywords` enables interpolation between a length and a keyword such as `auto` or `min-content`. It inherits, so the recommendation is to set it on `:root`. `calc-size(auto, size)` is the per-property alternative. Both arrived in Chrome 129 (Sep 2024). Firefox doesn't support either, and Safari didn't ship `calc-size()` — [Chrome Developers](https://developer.chrome.com/docs/css-ui/animate-to-height-auto)
- caniuse in late 2026: Chrome 129+, Chrome Android supported, Samsung Internet 28+. **Safari macOS 3.1 to 27.3 and iOS 3.2 to 27.2 are not supported. Firefox through 164 is not supported.** Global support is about 73.9% — [caniuse wf-interpolate-size](https://caniuse.com/wf-interpolate-size)
- WebKit added `interpolate-size` in Safari Technology Preview 254 — [STP 254 notes](https://developer.apple.com/documentation/safari-technology-preview-release-notes/stp-release-254.md). caniuse still lists TP as unsupported, so these two sources conflict, and it may be a stale entry or a flag — [caniuse](https://caniuse.com/wf-interpolate-size)
- `::details-content` is supported in Chrome 131, Firefox 143 and Safari/iOS 18.4+. Animating it means transitioning `height` (with interpolate-size or calc-size) plus `content-visibility` with `allow-discrete`, and `overflow: clip`. Use `@supports selector(::details-content)` to detect it; without support, details still works and just doesn't animate — [Chrome Developers: styling details](https://developer.chrome.com/blog/styling-details); [caniuse](https://caniuse.com/wf-details-content)
- These features **still animate `height`**, so they lay out every frame just like the grid trick. They make the code simpler, not faster. No source claims they are compositor-driven (see Inferences).

**7. View Transitions API (same-document)**
- Support: Chrome 111, Safari 18, Firefox 144 (Oct 2025), which makes it Baseline. `view-transition-name: match-element` is in Chrome 137, Safari 18.4 and Firefox 144. Nested view-transition groups are Chrome 140+ only. Element-scoped `element.startViewTransition()` is Chrome 147 only — [Chrome blog 2025](https://developer.chrome.com/blog/view-transitions-in-2025); [web.dev Baseline post](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available)
- Element-scoped view transitions are not supported in Safari, iOS Safari or Safari TP as of caniuse. WebKit's standards position was "No signal" — [caniuse](https://caniuse.com/wf-view-transitions-element-scoped); [blink-dev Intent to Ship](https://groups.google.com/a/chromium.org/g/blink-dev/c/n1-oZUKaXHY)
- By default the snapshot tree is flat and DOM hierarchy is lost, so clipping is lost too; nested groups fix this in Chrome only. A document-scoped transition blocks pointer events, while a scoped one blocks them only within its subtree — [Chrome blog 2025](https://developer.chrome.com/blog/view-transitions-in-2025)
- Each named element becomes a `::view-transition-group` whose width and height are animated, plus old and new image snapshots. Motion's docs call this slower with many elements and not interruptible — [Motion docs](https://motion.dev/docs/react-layout-animations)

**8. clip-path / mask reveal + sibling transforms**
- The Chrome article recommends scale transforms over animating `clip`/`clip-path` for clip animations, and treats clip-path as the slower option — [Chrome Developers](https://developer.chrome.com/blog/performant-expand-and-collapse)

**9. Radix / shadcn / tw-animate**
- The shadcn and tw-animate-css `accordion-down`/`accordion-up` keyframes animate **`height`** from 0 to `var(--radix-accordion-content-height, auto)`. The same pattern covers Bits UI, Reka, Kobalte and Angular Primitives variables — [tw-animate-css docs](https://raw.githubusercontent.com/Wombosvideo/tw-animate-css/HEAD/docs/animations/accordion.md); [Radix Accordion docs](https://radix-ui.com/primitives/docs/components/accordion)
- Known Radix issue: `display:flex` on the content causes a double animation on close — [radix-ui/primitives #2832](https://www.github.com/radix-ui/primitives/issues/2832)
- Motion publishes a Radix Accordion example that layers Motion on top of Radix — [motion.dev example](https://motion.dev/examples/react-radix-accordion)

**10. CSS containment / content-visibility**
- `contain: layout` makes the box opaque for layout in both directions. `paint` clips to the padding box and lets the browser skip painting offscreen children. `content` = `layout paint style`, and `strict` = `size layout paint style` — [MDN Using CSS containment](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Using); [W3C css-contain-1](https://www.w3.org/TR/2022/REC-css-contain-1-20221025)
- `content-visibility: hidden` skips rendering of contents. `content-visibility` can impose layout containment even with `contain: none` — [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Using); [W3C css-contain-2](https://www.w3.org/TR/css-contain-2)

### Inferences
- **Per-frame cost table** (my synthesis from the mechanisms above):

| Technique | Per frame | Pushes content below? | iOS Safari (late 2026) | React complexity |
|---|---|---|---|---|
| grid 0fr→1fr / height / Radix keyframes / react-spring height / interpolate-size / ::details-content height | layout + paint of the accordion, every later sibling, and the document height | yes, naturally | grid/height: all; interpolate-size: **no**; ::details-content: 18.4+ (but height animation needs interpolate-size, so it doesn't animate on Safari) | low |
| FLIP (hand-rolled or GSAP Flip `scale:true` or Motion `layout`) | compositor transform only; layout once at start and end | yes, via translateY on followers | all | medium (GSAP: `useGSAP` + `Flip.getState` before the `setState` commit; Motion: `LayoutGroup` + `layout` on rows and sections) |
| scaleY + counter-scale (baked keyframes) | compositor only | not by itself; combine with FLIP translateY on followers | all | high |
| clip-path reveal + follower translateY | clip-path is a paint per frame (not composited everywhere); followers are compositor | yes, via FLIP | all | medium |
| View Transitions (document) | snapshot groups animate width/height of pseudo-elements; the real DOM is laid out once | yes, by snapshot crossfade/morph | 18+ | low to medium (`flushSync` inside `startViewTransition`) |
| Overlay / bottom sheet / absolute panel | transform/opacity only; no reflow | no | all | medium; focus management and a11y |
| Pre-reserved space (min-height = tallest open state) | none for the followers | no | all | low; visual cost of empty space |

- **The case's specific aggravator:** each per-frame height change in the section invalidates layout of everything after it. It can also force the expensive decorative layer (clip-path polygon plus halftone plus scrubbed skewY) to repaint or re-raster if that layer's size depends on the section height. Slowing the animation only spreads the same per-frame work over more frames, which fits the report that slowing it didn't help. The fix is to remove per-frame geometry changes, not to change the timing.
- **FLIP sketch (GSAP, independent rows):** on toggle, call `Flip.getState([rowsAfterAndIncludingThis, ...followingSections, bgLayer])`. Then `flushSync(() => setOpen(...))`, so the panel goes to its real height instantly. Then `Flip.from(state, { targets, duration: 0.35, ease: 'power2.out', scale: true, simple: true, prune: true, nested: true, onComplete: () => ScrollTrigger.refresh() })`. For the panel itself, use either the scale + counter-scale method or a clip-path/opacity fade on the content while followers translateY from `-delta` to 0. Simplest robust variant: instead of Flipping each following section, wrap "everything after the accordion" in one wrapper and animate that single element `y: -delta → 0`. That is one composited layer. Animate the newly revealed panel content with `opacity`/`translateY` (compositor).
- **Collapse with FLIP is harder:** the panel must stay visible while followers slide up over it. Either keep it in the DOM until the animation ends, setting the state after the animation and using an inverted FLIP, or have followers paint above it (`position: relative; z-index`) with an opaque background.
- **Decorative background:** if the background element is sized to the section (e.g. `inset: 0`), its size jumps once at the start of a FLIP. That is a single repaint, not per frame. To avoid a visible pop, oversize the decorative layer (taller than the max open height), or clip it with `overflow: clip` on a container whose height is set once. The scrubbed `will-change: transform` skew layer is unaffected by FLIP translations of other elements.
- **ScrollTrigger:** call `ScrollTrigger.refresh()` once in `onComplete`, never per frame. Lenis is off on touch, so no Lenis resize is needed there; on desktop call `lenis.resize()` (or rely on Lenis' ResizeObserver).
- **View Transitions:** in iOS Safari 18+ they work with `document.startViewTransition` + `flushSync`. But a document-level transition snapshots the whole page and blocks interaction during the animation. Concurrent toggles on independent rows can't overlap: a new transition skips the running one, which is bad for fast multi-taps. The scoped API that would fix this is Chrome-only. A simple crossfade is acceptable, but it is risky as the main technique for this case.
- **Exclusive vs independent:** in an exclusive accordion, one row closes while another opens, so the net height change is often small. Followers move less, which reduces perceived jank and lowers ScrollTrigger refresh needs. Independent rows can only add height. This is reasoning, not a sourced benchmark.
- **Containment:** `contain: layout paint` on each panel limits the *internal* relayout of the panel's content. But a height change of the accordion still has to propagate to siblings and the document, so containment cannot make height animation cheap for content below. `contain: strict`/`size` is incompatible with auto-height panels. `content-visibility: hidden` on closed panels is fine (cheap initial render), and `isolation`/`will-change` on the decorative layer keeps it from repainting when siblings transform.
- **Accessibility applies to all of them:** keep a `<button aria-expanded aria-controls>` + region (or native `<details>`). Closed panels must be `hidden`/`inert`/`content-visibility:hidden`, not just scaled to 0, or screen readers and the tab order reach invisible content. Respect `prefers-reduced-motion` with an instant toggle.
- **Android Chromium priority (coordinator update: the jank is seen on Android Chrome and Brave, both Chromium):**
  - On current Chrome and Brave for Android, every modern feature is available. That covers `interpolate-size`/`calc-size()` (129+), `::details-content` (131+), same-document View Transitions (111+), `match-element` (137+), nested VT groups (140+), and element-scoped `element.startViewTransition()` (147+). Brave tracks Chromium releases, so the same support applies — sources: [Chrome Developers](https://developer.chrome.com/docs/css-ui/animate-to-height-auto); [caniuse](https://caniuse.com/wf-interpolate-size); [Chrome blog 2025](https://developer.chrome.com/blog/view-transitions-in-2025); [caniuse scoped VT](https://caniuse.com/wf-view-transitions-element-scoped). That Brave tracks Chromium closely is general knowledge, not fetched.
  - Support is not the bottleneck on Android. `interpolate-size` and `::details-content` still animate `height`, so they reproduce the same per-frame layout and paint as the grid trick. Switching to them is not expected to fix the stutter.
  - Element-scoped VTs (Chrome 147+) remove two document-VT drawbacks on Android: concurrent transitions are allowed per root, and pointer blocking is limited to the subtree. Elements outside the root can paint above it — [Chrome blog 2025](https://developer.chrome.com/blog/view-transitions-in-2025). But scoping to the accordion doesn't animate the sections below, so content below still jumps unless the root is a wrapper containing them. They are Chrome-only; Safari falls back to an instant toggle.
  - Mid-range Android GPUs and CPUs are where per-frame re-raster of big clip-path, gradient and halftone layers hurts most. FLIP with a single "everything below" wrapper translated with `transform` is the technique that most directly removes that work. iOS support for FLIP is universal.
- **Pragmatic recommendation order for this site:** (1) FLIP followers as one wrapper `y` tween + content fade, with GSAP since it is already installed. (2) If the design allows, reserve space or use exclusive mode to minimize displacement. (3) Keep the grid trick only as a no-JS fallback. `interpolate-size` is not an option for iOS in 2026.

### Gaps
- No source found describing AutoAnimate's or react-spring's exact parent-height mechanism. From general knowledge, react-spring animating `height` sets the inline height each rAF (layout per frame), and AutoAnimate uses WAAPI keyframes on the parent's width/height; this is unverified.
- No primary source confirms whether interpolate-size height animation can skip layout. By spec it changes used height, so it must lay out every frame; I inferred this, no browser doc states it.
- Whether Safari 27 ships `interpolate-size`: STP 254 notes say it was added, but caniuse lists 27.x and TP as unsupported. Unresolved.
- Clip-path compositing status per browser (Chrome's composited clip-path animations) was not verified in this session.

## Q1. Which approach gives truly compositor-only animation for an accordion that pushes later content, and what is the trade-off?

### Takeaway
Only FLIP-family techniques do this: an instant real layout change plus `transform: translateY` on everything that moved, plus scaleY with counter-scale, a clip, or a fade for the panel itself. The options are GSAP Flip with `scale:true`, Motion `layout`, or hand-rolled. Layout happens exactly twice, at the start and end. The trade-offs are implementation complexity, measuring layout at toggle time (a forced reflow), scale distortion on text, borders and rounded corners, collapse choreography, and the need to include every following element (or one wrapper) in the animation.

### Cited Findings
- Transform changes skip layout and paint and are GPU-handled. CSS keyframe transforms run on the compositor, unaffected by main-thread load — [Chrome Developers](https://developer.chrome.com/blog/performant-expand-and-collapse)
- Motion performs layout animations exclusively with transforms, but changing border triggers layout. Siblings must be in a `LayoutGroup` to animate — [Motion docs](https://motion.dev/docs/react-layout-animations)
- GSAP Flip resizes with width/height **by default**. Only `scale: true` keeps it transform-based — [GSAP Flip docs](https://gsap.com/docs/v3/Plugins/Flip/)
- Measuring with `getBoundingClientRect()` forces style and layout recalculation, so measure once and carefully — [Chrome Developers](https://developer.chrome.com/blog/performant-expand-and-collapse)
- Scale and counter-scale can blur text on low-DPI screens — [Chrome Developers](https://developer.chrome.com/blog/performant-expand-and-collapse)

### Inferences
- The non-animated alternatives (overlay/bottom sheet, pre-reserved space) are cheaper still, because there is no reflow at all. But they change the UX: content below doesn't move, or there is empty space.
- Note that JS-driven GSAP transforms (non-WAAPI) are still applied by the main thread each frame. They are cheap (style + composite, no layout), but a busy main thread can still drop frames. Only CSS/WAAPI transform animations are truly off-main-thread. For maximum robustness, run the follower translateY as a CSS transition or WAAPI animation after the instant layout change.

### Gaps
- No measured comparison (fps or frame-time) of FLIP vs grid-rows on mobile was found.

## Q2. Which approaches do production design systems and well-known sites use on mobile?

### Takeaway
Mainstream React design systems (Radix/shadcn and siblings via tw-animate-css) animate **`height`** to a measured CSS variable, so they lay out every frame. Motion offers a transform-based layer on top. I found no primary source documenting what Apple, Stripe or Vercel use for mobile accordions.

### Cited Findings
- shadcn/tw-animate keyframes animate `height: 0 → var(--radix-accordion-content-height)`, and similarly for Bits UI, Reka, Kobalte and Angular Primitives — [tw-animate-css](https://raw.githubusercontent.com/Wombosvideo/tw-animate-css/HEAD/docs/animations/accordion.md)
- Radix exposes `--radix-accordion-content-height` for animating open and close — [Radix docs](https://radix-ui.com/primitives/docs/components/accordion)
- Motion's documented accordion uses `layout` + `LayoutGroup` (transforms), and it has a Radix Accordion integration example — [Motion docs](https://motion.dev/docs/react-layout-animations); [Motion example](https://motion.dev/examples/react-radix-accordion)
- Community reports of accordion animations that are smooth on desktop but not on mobile exist, without resolution — [Webflow forum](https://discourse.webflow.com/t/accordion-animation-is-not-smooth-on-mobile/283417)

### Inferences
- Height animation is the industry default because it is simple and acceptable when the page below is cheap to lay out and paint. It breaks down when expensive layers or many sections follow, as in this case.

### Gaps
- Apple, Stripe, Vercel and Headless UI / Base UI implementations were not verified (no sources fetched); any claim about them would be speculation.

## Q3. Any benchmarks or measurements comparing these techniques?

### Takeaway
I found no rigorous public benchmark comparing grid-rows, height, interpolate-size, FLIP, and View Transitions on mobile devices. The available evidence is qualitative guidance from Chrome and Motion docs.

### Cited Findings
- Chrome guidance is qualitative: transforms skip layout and paint, and width/height animation is slower — [Chrome Developers](https://developer.chrome.com/blog/performant-expand-and-collapse)
- Motion claims View Transitions are less performant with many elements because they animate width/height of snapshot groups. This is a vendor claim with no published numbers — [Motion docs](https://motion.dev/docs/react-layout-animations)
- An Unlighthouse page links per-frame layout animations to CLS and battery drain and cites "39% of mobile pages". I could not verify that number from a primary source — [Unlighthouse](https://unlighthouse.dev/learn-lighthouse/cls/animations-transitions)

### Inferences
- Measure it yourself. Profile the current build on a real mid-range Android in Chrome remote DevTools (Performance panel: look for Layout and Paint per frame, plus the decorative layer's raster). For iOS, use the Safari Web Inspector Timeline. Compare against a FLIP prototype; the expected signature is Layout and Paint only on the toggle frame.

### Gaps
- No device-level numbers (fps, frame time, INP) were found for any technique.
