"use client"

import dynamic from "next/dynamic"

// WebGL needs the browser, so the 3D hero renders on the client only.
// The placeholder keeps the first screen dark and full height while the bundle loads.
const Portfolio3D = dynamic(() => import("./Portfolio3D"), {
  ssr: false,
  loading: () => <div style={{ height: "100vh", background: "#000" }} aria-hidden="true" />,
})

export default function Portfolio3DHero() {
  return <Portfolio3D />
}
