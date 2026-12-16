// Still image of the 3D scene's first frame (scroll at the top, no mouse parallax).
// It is in the server HTML, so the hero looks ready on the very first paint. The live
// canvas fades in over it once the model has been drawn (see `ready` in ../store).
// Styles are inline because the placeholder renders before ./styles.css has loaded.
// Regenerate the images after changing the model, lights or camera: scripts/p3d-poster.mjs.
export const POSTER_DESKTOP = '/p3d/poster-desktop.webp'
export const POSTER_MOBILE = '/p3d/poster-mobile.webp'

export default function Poster({ hidden = false }: { hidden?: boolean }) {
  return (
    <picture
      style={{
        position: 'absolute',
        inset: 0,
        display: 'block',
        pointerEvents: 'none',
        opacity: hidden ? 0 : 1,
        transition: 'opacity 600ms ease',
      }}
    >
      <source media="(max-width: 640px)" srcSet={POSTER_MOBILE} />
      <img
        src={POSTER_DESKTOP}
        alt=""
        fetchPriority="high"
        style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
      />
    </picture>
  )
}
