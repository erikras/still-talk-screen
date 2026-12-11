import { defineConfig } from "@still-react/cli";

// Local preview only (pnpm dev). Still Cloud compiles src/ and never reads
// this file; the preview entries pass the current time as `now`.
export default defineConfig({
  entry: "preview/Dashboard.tsx",
  layouts: {
    "half-horizontal": "preview/HalfHorizontal.tsx",
    "half-vertical": "preview/HalfVertical.tsx",
    quadrant: "preview/Quadrant.tsx",
  },
});
