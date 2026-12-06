# HTML Course Presentation — First 84 Slides

## Goal
Build the first usable part of the HTML course presentation for ITI students, matching the existing ITI presentation identity and preserving the uploaded slides' exact content and sequence.

## Work
- Use the uploaded 84-page PDF as the source of truth so its wording, examples, diagrams, and order remain intact.
- Build a branded 16:9 presentation viewer with slide navigation, a slide list, keyboard/touch controls, presentation mode, and a shareable current-slide URL.
- Keep the deck data easy to extend when the remaining PDF pages are provided; do not invent content beyond page 84.
- Add page-specific metadata, preserve responsive usability, and verify navigation and presentation mode in the running preview.

## Technical approach
- Store the uploaded PDF using the project's asset flow and render pages in the browser with PDF.js, avoiding loss from OCR or manual transcription.
- Keep slide state in the URL query and React state for viewer controls; use the existing TanStack Start route and semantic design tokens.
