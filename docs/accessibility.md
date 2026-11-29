# Viewer checks

The structure list is a native labelled select: use Tab to reach it, arrow keys
to choose, and Enter to confirm. It remains available when WebGL is unavailable.
System toggles expose pressed state, layer input uses a native range slider, and
view actions are labelled HTML buttons. A focus outline and reduced-motion style
are provided. English and French UI messages have matching keys.

Manual checks before publishing:

1. Load `/en/atlas` and `/fr/atlas`; confirm the illustrative-model caption.
2. Select Heart / Cœur from the structure list and confirm its description.
3. Use rotate, zoom, and reset with the keyboard; confirm camera changes.
4. Hide/show systems and adjust layers using the keyboard.
5. Verify the mobile panel can open, close, and show a selected description.
6. In a browser without WebGL, confirm the description catalog remains usable.

Current fallback handles viewer module/render failures and missing WebGL. A future
external asset loader must add per-file download/progress and retry handling;
there are no glTF downloads in this version.
