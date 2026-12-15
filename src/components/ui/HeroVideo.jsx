const videoFiles = import.meta.glob('../assets/hero-loop.mp4', {
  eager: true,
  query: '?url',
  import: 'default',
})

export default function HeroVideo({ enabled }) {
  const source = Object.values(videoFiles)[0]

  return (
    <div className="hero-video-layer" aria-hidden="true">
      {enabled && source ? (
        <video src={source} autoPlay muted loop playsInline preload="metadata" />
      ) : null}
      <div className="hero-video-overlay" />
    </div>
  )
}
