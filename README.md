# still-talk-screen

The screen on the TRMNL I hold up during my talk, "Rendering React at
0.0011 FPS": the talk's title slide, plus the time the frame was rendered.

It's a [Still](https://github.com/erikras/still-react) desk. Every 15 minutes
[Still Cloud](https://stillcloud.dev) fetches this repo, renders `src/` in a
sandbox, and uploads the HTML to TRMNL. The device downloads a picture of it.
It never runs JavaScript.

```sh
pnpm install
pnpm dev
```

`src/index.ts` exports the four TRMNL layouts: `Dashboard` (full screen),
`HalfHorizontal`, `HalfVertical`, and `Quadrant`. Each takes `now`, the time
of the render. Set `TIME_ZONE` in `src/time.ts` to the venue's time zone.
