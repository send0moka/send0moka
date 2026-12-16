"use client"

import dynamic from "next/dynamic"
import { preload } from "react-dom"
import Poster from "./ui/Poster"

// Start downloading the model and the lighting map with the HTML, in parallel with the
// JavaScript, instead of waiting for the 3D bundle to ask for them.
const MODEL_URL = "/p3d/models/me.glb"
const ENV_URL = "/p3d/textures/env.hdr"

// WebGL needs the browser, so the 3D hero renders on the client only.
// While the bundle loads, the placeholder already shows a still of the scene's first frame.
const Portfolio3D = dynamic(() => import("./Portfolio3D"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      style={{
        position: "relative",
        height: "100vh",
        // same pull-up under the sticky header (72px) that Portfolio3D measures at runtime
        marginTop: "-72px",
        overflow: "hidden",
        background: "#0a0e16",
      }}
    >
      <Poster />
      {/* same dark band under the header as the live hero */}
      <div
        style={{
          position: "absolute",
          inset: "0 0 auto 0",
          height: "168px",
          background:
            "linear-gradient(to bottom, rgba(6, 9, 14, 0.78) 0%, rgba(6, 9, 14, 0.5) 45%, rgba(6, 9, 14, 0) 100%)",
        }}
      />
    </div>
  ),
})

export default function Portfolio3DHero() {
  preload(MODEL_URL, { as: "fetch", crossOrigin: "anonymous", fetchPriority: "high" })
  preload(ENV_URL, { as: "fetch", crossOrigin: "anonymous" })
  return <Portfolio3D />
}
