# IG-11 — The Game

A 2D pixel-art action game built from scratch in p5.js, with a title screen,
difficulty modes, five levels, animation, and a full soundtrack.

## Overview
A secondary-school informatics project (with Jens Groen). The repo also includes
the original concept deck and written report. Designed for a 1920×1080 display
at 100% browser zoom.

## Tech
JavaScript · p5.js · p5.sound

## Features
- Title screen with **normal** and **hardcore** difficulty modes.
- Animated character (hand-drawn walk cycle, crouch, and idle sprites), jump
  physics, and brief invulnerability frames after taking a hit.
- A lives system and five levels with a scrolling background.
- Full audio: sound effects for hits, jumps, deaths, level-ups, and the finish,
  plus background music and custom pixel fonts.

## Run it
Open `index.html` in a browser (or use the live link above). For the intended
experience, play full-screen at 100% zoom on a 1920×1080 display.

## Notes
An early project — the logic lives in a single sketch with global state. If I
rebuilt it now I'd refactor the player, bullets, and levels into classes, but
it stands as a complete, playable game shipped end to end.
