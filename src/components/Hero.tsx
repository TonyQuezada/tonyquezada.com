export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-end px-6 pb-20 pt-32 relative overflow-hidden">
      {/* Background grain texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '128px',
        }}
      />

      {/* Amber accent glow */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full">
        {/* Label */}
        <div className="animate-fade-up animate-fade-up-1 flex items-center gap-3 mb-8">
          <span className="section-rule" />
          <span className="font-mono-custom text-xs tracking-widest text-amber-400 uppercase">
            Web Developer & Systems Engineering Student
          </span>
        </div>

        {/* Name */}
        <h1 className="font-display animate-fade-up animate-fade-up-2 text-[clamp(3.5rem,12vw,10rem)] leading-none font-black tracking-tight text-neutral-100 mb-6">
          TONY<br />
          <span className="text-neutral-500">QUEZADA</span>
        </h1>

        {/* Tagline */}
        <p className="animate-fade-up animate-fade-up-3 max-w-xl text-neutral-400 text-lg font-light leading-relaxed mb-10">
          I build web interfaces and tools that simplify everyday tasks —
          combining clean design, solid algorithms, and good engineering practice.
        </p>

        {/* CTAs */}
        <div className="animate-fade-up animate-fade-up-4 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="px-6 py-3 bg-amber-400 text-neutral-950 text-sm font-medium tracking-wide hover:bg-amber-300 transition-colors duration-200"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-neutral-700 text-neutral-300 text-sm tracking-wide hover:border-amber-400 hover:text-amber-400 transition-colors duration-200"
          >
            Get in Touch
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="animate-fade-up animate-fade-up-5 mt-20 flex items-center gap-3">
          <div className="w-px h-12 bg-neutral-700" />
          <span className="font-mono-custom text-xs text-neutral-600 tracking-widest uppercase">Scroll</span>
        </div>
      </div>
    </section>
  )
}