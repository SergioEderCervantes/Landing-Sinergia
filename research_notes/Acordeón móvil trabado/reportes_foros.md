# Practitioner reports: janky mobile accordion (expand/collapse) animations

(Notes returned as text by the forum researcher; saved verbatim-in-substance by the coordinator. Prioritized for Android Chrome/Brave. No Reddit/SO threads surfaced; nothing Brave-specific found.)

## Q1. Most common root causes reported for janky accordions on phones

### Takeaway
(1) Per-frame layout from animating height/max-height/grid-template-rows, which relayouts the accordion and everything below it, on phones with far less CPU headroom; (2) expensive paint/raster near the changing region (masks, blur/backdrop-filter, big shadows, clip-path, finely tiled gradients); (3) scroll-library interactions (ScrollTrigger refreshes, stale cached heights in Lenis/ScrollSmoother, mobile viewport resizes); (4) small CSS bugs causing visible jerks (collapsing margins).

### Cited findings
- Android-specific, old: animating accordion height forces whole-page layout recalculation every frame; cost grows with DOM complexity; big desktop vs Android gap. — [Shine Solutions, Mar 2014](https://shinesolutions.com/2014/03/03/5103/)
- Ionic (Nov 2022–Mar 2023): "The animation for accordions is jerky when the root content element has a margin" — collapsing margins. Reproduced on Chrome for Android; fixed with `overflow: auto` on content; approved Feb 7 2023 after testing Android Chrome and iOS 16. — [ionic #26390](https://github.com/ionic-team/ionic/issues/26390)
- GSAP forum Jan 2025: scrubbing that changes page height → scrollbar lag in Chrome, not Safari. Moderator mvaneijgen: "I would never animate the height of something, this will always cause issues" — animate y-transform with extra blank space instead. OP could not fix while keeping design. — [GSAP 43876](https://gsap.com/community/forums/topic/43876-scrolltrigger-page-height-changing-with-scrubbing-causes-scrollbar-lag-in-chrome/)
- Android-Chrome-only jump with ScrollTrigger: GreenSock explains browsers scroll on a separate thread so JS updates desync. — [GSAP 27422](https://gsap.com/community/forums/topic/27422-scrolltrigger-mobile-browser-issue/) (search summary only)
- Benchmark Nov 6 2026 (100 copies, desktop headless Chrome 156 / Firefox 159, Windows, no mobile): per-frame cost max-height 0.333/0.667 ms; scrollHeight script 0.38/0.733; grid-template-rows 0.763/2.6 (most expensive); interpolate-size 0.467/n.a. — [Sparelight Studio](https://sparelightstudio.com/posts/height-auto/)
- Grid-row transitions hurt most when the main thread is busy with React re-renders. — [shylog #120](https://github.com/tkabalin/shylog/issues/120); [baraa.app](https://www.baraa.app/blog/your-animation-is-layout-thrashing)
- Chromium GPU rasterization can be vetoed for some content; then paint can cost ~100 ms/frame vs 4–5 ms. Check chrome://tracing for "GPU Rasterization Veto". A slow raster task blocks other rasterization. — [Chromium: How to get GPU Rasterization](https://www.chromium.org/developers/design-documents/chromium-graphics/how-to-get-gpu-rasterization/); [Threaded GPU Rasterization slides](https://docs.google.com/presentation/d/1QRchHprSPW4JVwAUVWmGmq3gmR8nLWrJmGYFzWHW9G4/htmlpresent)
- Paint cost, not animation logic (iPhone, Sep 2026, mechanism generic): animated mask + big text-shadow + blur(77px) → <10fps; diagnostic opacity:0 → ~120fps. — [hontran.dev](https://www.hontran.dev/blog/website-animation-laggy-on-iphone)
- Tiled repeating radial-gradient (dots/halftone) made scrolling paint-bound (Firefox bug; no Chromium equivalent found). — [Mozilla 1443912](https://bugzilla.mozilla.org/show_bug.cgi?id=1443912)
- clip-path in a scroll container repainted the whole container every frame (Chrome 64, old). — [h5bp #2021](https://github.com/h5bp/html5-boilerplate/issues/2021)
- backdrop-filter on sticky/fixed headers resampled every scroll frame (mostly iOS). — [zachadamseffect #6](https://github.com/zackees/zachadamseffect.com/issues/6); [domi-ops #57](https://github.com/mwhobrey/domi-ops/pull/57); [ExoKMTNet #12](https://github.com/bulk17/ExoKMTNet/pull/12)
- background-attachment: fixed → full-viewport repaints on mobile; fix with position:fixed pseudo-element. — [tiaslin.de #25](https://github.com/Portisfreak/tiaslin.de/pull/25); [dsh-superagent #23](https://github.com/guru4elephant/dsh-superagent-demo-project/issues/23)
- Too many layers from will-change/3D transforms → memory pressure (905 MB → 285 MB in one case), layer explosion (Safari-focused). — [Ash Kyd 2024](https://ashk.au/2024/02/07/dev-log-debugging-safari-an-ogre-with-layers/); [eugencowie #33](https://github.com/eugencowie/portfolio/pull/33); [memory-management.com](https://www.memory-management.com/browser-devtools-performance-profiling-workflows/remote-debugging-memory-on-mobile-browsers/why-ios-safari-reloads-your-tab-under-memory-pressure/)
- Lenis and ScrollTrigger each cache document height; accordions make them stale. — [udyam #3](https://github.com/Hrushikesh-ramilla/project-udyam-digital/issues/3); [proto-blocks #9](https://github.com/GustavoGomez092/proto-blocks-theme/pull/9)
- Mobile URL bar show/hide resizes viewport → ScrollTrigger.refresh(). — [GSAP 36869](https://gsap.com/community/forums/topic/36869-i-have-an-issue-with-animation-being-laggy-only-on-ios-safari/)
- Radix accordion bugs are flicker/snap glitches, not phone perf. — [#1074](https://github.com/radix-ui/primitives/issues/1074); [#1265](https://github.com/radix-ui/primitives/issues/1265); [#1509](https://github.com/radix-ui/primitives/issues/1509)

### Inferences
- The page combines a layout animation (relayout of accordion + everything below each frame) with a large raster surface (clip-path polygon, gradients, fine halftone, will-change, skewY per scroll frame). Growing section → layer size and clip change → likely full re-raster each frame; costly on Android GPUs, worse if GPU raster vetoed. Slowing to 700ms spreads the same cost over more frames.
- Hiding the background only gave modest gains → layout of content below, scroll-thread desync and ScrollTrigger also contribute.
- Diagnose on device with chrome://inspect Performance trace, Paint flashing, Layer borders; look for "GPU Rasterization Veto".

### Gaps
No Chromium tracker report on gradient+clip-path re-raster during ancestor resize; no Brave reports; no 2022–2026 Android accordion-only thread.

## Q2. Fixes confirmed by original posters

### Takeaway
Confirmed: refresh ScrollTrigger after the accordion animation ends; `overflow:auto` against margin collapse; removing paint-heavy decoration (measured). `ignoreMobileResize` only partial. Chrome "scrub + height change" lag remained unsolved while keeping the design.

### Cited findings
- Rodrigo (GSAP staff, Jan 2023): "refresh ScrollTrigger after the accordion item has been animated" (setTimeout or gsap.delayedCall). OP: "working perfectly", solved. — [GSAP 35508](https://gsap.com/community/forums/topic/35508-scrolltriggers-not-refreshing-on-accordion-openclose/)
- Pitfall: `onComplete: () => ScrollTrigger.refresh()` not `onComplete: ScrollTrigger.refresh()`. — [GreenSock 29994](https://greensock.com/forums/topic/29994-scrolltrigger-underneath-expanded-accordion-not-recalculating/)
- `overflow:auto` on content, merged Mar 2023, tested Android Chrome/iOS 16/desktop. — [ionic #26390](https://github.com/ionic-team/ionic/issues/26390)
- `ScrollTrigger.config({ ignoreMobileResize: true })`: "improved slightly… still not good enough". Staff also suggested transform-only, no filters/blend modes, minimize changing area, normalizeScroll(). — [GSAP 36869](https://gsap.com/community/forums/topic/36869-i-have-an-issue-with-animation-being-laggy-only-on-ios-safari/)
- Split desktop/mobile timelines via gsap.matchMedia() (simpler on mobile); marked solved, gain not explicitly verified. — [GSAP 38741](https://gsap.com/community/forums/topic/38741-scrolltrigger-on-mobile-is-jerky/)
- Not solved: Chrome scrub + height change; staff: transforms + spacer room. — [GSAP 43876](https://gsap.com/community/forums/topic/43876-scrolltrigger-page-height-changing-with-scrubbing-causes-scrollbar-lag-in-chrome/)
- Removing invisible shadows and replacing blur() glows with radial-gradients: <10fps → ~120fps (author measured). — [hontran.dev](https://www.hontran.dev/blog/website-animation-laggy-on-iphone)
- Dropping backdrop-blur on mobile via media query (merged, no metrics). — [domi-ops #57](https://github.com/mwhobrey/domi-ops/pull/57); [ExoKMTNet #12](https://github.com/bulk17/ExoKMTNet/pull/12)
- Lenis resize sync (not applicable on touch here since Lenis is off). — [udyam #3](https://github.com/Hrushikesh-ramilla/project-udyam-digital/issues/3); [proto-blocks #9](https://github.com/GustavoGomez092/proto-blocks-theme/pull/9)
- Save/restore scroll around refresh — visible slide with scrub. — [GSAP 44512](https://gsap.com/community/forums/topic/44512-update-trigger-when-page-height-changes/)

### Inferences
Worth trying (not thread-confirmed): gsap.matchMedia() to disable the skewY scrub on touch/small screens; or disable the trigger during toggle then one refresh after transitionend.

### Gaps
No thread confirms pausing a scrub trigger during an accordion toggle fixed jank. GSAP 36602 returned 404.

## Q3. Did switching to transform/FLIP or interpolate-size fix it?

### Takeaway
Chrome official guidance: scale the clip container + counter-scale children (compositor). GSAP staff: transforms not height. mittwald/flow moved from grid-rows to interpolate-size (Oct 2026) to fix a Chromium glitch; Chrome Android 129+ supports it; cheaper per frame than grid-rows in Chrome but still a layout animation.

### Cited findings
- [developer.chrome.com — Building performant expand & collapse animations](https://developer.chrome.com/blog/performant-expand-and-collapse): scale + counter-scale, pre-baked eased keyframes; downside blurry text at low DPI during animation. Keyframe generation ~2ms per instance (~23ms at 10x slowdown). — [Koshi, Medium](https://medium.com/@valdrinkoshi/performant-expand-collapse-animations-93d99e80f7f)
- mittwald/flow PR #3335 (merged Oct 1 2026): hover backgrounds inside expanded accordion "sporadically drop out for a single frame" in Chromium; "The cause is the `grid-template-rows: 0fr → 1fr` technique"; clipping, contain:paint, removing transitions didn't help; removing the grid did. Switched to height 0→auto via interpolate-size; Firefox/Safari open without animation. — [mittwald/flow #3335](https://github.com/mittwald/flow/pull/3335)
- interpolate-size 0.467 ms vs grid 0.763 ms per frame in Chrome; support Chrome/Edge/Chrome Android 129+, not Safari/Firefox (Nov 2026). — [Sparelight](https://sparelightstudio.com/posts/height-auto/)
- Framer Motion `layout` (FLIP) animates size as transforms; anecdotal slow-mobile frames 42 ms → 14 ms. — [uithings](https://uithings.com/framer-motion); [Wootonn](https://www.joshuawootonn.com/how-to-animate-width-and-height-with-framer-motion)
- GSAP staff: "never animate the height of something"; prefer y-transforms with spacer room. — [GSAP 43876](https://gsap.com/community/forums/topic/43876-scrolltrigger-page-height-changing-with-scrubbing-causes-scrollbar-lag-in-chrome/)

### Inferences
Swapping grid-rows for interpolate-size only lowers per-pass cost; sections below still relayout and the background still resizes. Full fix likely needs: translateY of following content (FLIP) with one layout commit; or opacity/translate of content inside an instantly snapping height; or making the background's size independent of the accordion (viewport/fixed height, or isolated wrapper).

### Gaps
No first-hand Android before/after of grid-rows vs scale/FLIP.

## Q4. WebKit/Chromium bugs on grid-template-rows transitions or clip-path repaint

No open bug about grid-rows transition performance found. WebKit 204580 (make grid tracks animatable) FIXED, shipped Safari 16. Other WebKit clip-path bugs: hit-testing (233084), old Qt painting (32375), general rendering (126207, unverified). Chromium: only the mittwald paint glitch, no linked crbug. Sources: [WebKit 204580](https://bugs.webkit.org/show_bug.cgi?id=204580); [WebKit 32375](https://bugs.webkit.org/show_bug.cgi?id=32375); [WebKit commit 233084](https://github.com/WebKit/WebKit/commit/96deabf28dd062279a8949990fa8f42b215714d7); [WebKit 280316](https://www.mail-archive.com/webkit-changes@lists.webkit.org/msg220675.html); [GreenSock 17016](https://greensock.com/forums/topic/17016-animated-clip-path-not-rendering-correctly-in-safari/). Gap: couldn't search Chromium tracker effectively.

## Q5. Scroll-linked effects plus layout changes

GSAP threads: don't refresh mid-animation, refresh once after; `invalidateOnRefresh: true`; `ignoreMobileResize: true` and/or `normalizeScroll()` (one thread found removing normalizeScroll helped); matchMedia to simplify/disable scrub on mobile. Chrome shows scrollbar lag when scrubbing changes page height; Android Chrome desync attributed to threaded scrolling. Sources: [35508](https://gsap.com/community/forums/topic/35508-scrolltriggers-not-refreshing-on-accordion-openclose/); [44512](https://gsap.com/community/forums/topic/44512-update-trigger-when-page-height-changes/); [36869](https://gsap.com/community/forums/topic/36869-i-have-an-issue-with-animation-being-laggy-only-on-ios-safari/); [38741](https://gsap.com/community/forums/topic/38741-scrolltrigger-on-mobile-is-jerky/); [43876](https://gsap.com/community/forums/topic/43876-scrolltrigger-page-height-changing-with-scrubbing-causes-scrollbar-lag-in-chrome/); [27422](https://gsap.com/community/forums/topic/27422-scrolltrigger-mobile-browser-issue/); [33422](https://gsap.com/community/forums/topic/33422-scrolltrigger-scrollsmoother-shaky-touch-scroll-using-scrub-and-pin/). Gap: no thread combines background skew scrub with expanding accordion.

## Extra: next dev vs production, React, Tailwind
- Measure on a production build on the device; dev adds Fast Refresh, unminified code, source maps, StrictMode double effects. — [buka.sh](https://knowledge.buka.sh/why-your-next-js-app-feels-slow-in-development-but-runs-snappy-in-production/); [Latenode](https://community.latenode.com/t/whats-the-difference-between-development-and-production-modes-in-next-js/11411); [hackcha](https://www.hackcha.cn/blog_en/cs/next/react-strict-mode-impact.html)
- Keep the toggle from re-rendering large trees. — [shylog #120](https://github.com/tkabalin/shylog/issues/120)
- Grid-rows requirements: inner wrapper min-height:0 + overflow:hidden; padding on an inner element. — [qazuor](https://qazuor.com/en/goodies/css-tricks/grid-animate-height/); [stefanjudis](https://www.stefanjudis.com/snippets/how-to-animate-height-with-css-grid/)
- No Tailwind-specific bug; Spanish searches only generic tutorials. Elementor #20884 not reviewed.
