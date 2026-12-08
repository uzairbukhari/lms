# Animations in the kids' app

Built in five phases (PRs #109 to #113). Rules that keep it smooth on a Surface Pro 4 and calm for children who are easily overwhelmed:

- Only `transform` and `opacity` move. No layout or filter animation, no per-frame JS (the one exception is the stars count-up).
- Calm mode (`data-calm` on `<html>`) and `prefers-reduced-motion` switch every loop off and turn entrances into a plain fade. Every new animation class needs a `[data-calm]` and a reduced-motion rule.
- Lesson, quiz, topic and map screens keep the background scene faded (`QUIET` in `anim/Ambient.tsx`). Reading comes first.

Where things live:

- `anim/fx.css`: shared kit. Entrances (`fx-rise`, `fx-pop`, `fx-drop`, `fx-slide-l/r`, `fx-fade`, `fx-fill`; stagger with `style={{ "--i": n }}`), gentle loops (`fx-breathe`, `fx-bob`, `fx-sway`, `fx-flicker`, `fx-ping`, `fx-shine`), touch feedback, and the page-wide header/page fade at the end.
- `anim/Ambient.tsx`: themed background scene per theme (space, candy, sunny, forest) and the tap sparkles.
- `anim/map.css`: trail and map motion (`pt-*`, `map-march`).
- Entrance classes use `animation-fill-mode: backwards` on purpose, so hover transforms still work after they finish.
- Existing systems that were left alone: slide animations and guide (`anim/anim.css`), splash, 3D space journey (`journey/space3d.css`), reward bursts and quiz trophy (`anim/rewards`).
