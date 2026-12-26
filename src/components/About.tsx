export default function About() {
  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

        {/* Left — label and heading */}
        <div>
          <span className="section-rule" />
          <span className="font-mono-custom text-xs tracking-widest text-amber-400 uppercase">About</span>
          <h2 className="font-display text-5xl font-black text-neutral-100 mt-4 leading-tight">
            Building things<br />
            <span className="text-neutral-500">that matter.</span>
          </h2>
        </div>

        {/* Right — text */}
        <div className="space-y-5 text-neutral-400 font-light leading-relaxed">
          <p>
            I'm a Systems Engineering student at <span className="text-neutral-200 font-medium">ESCOM, IPN</span> in
            Mexico City, passionate about frontend development and process automation.
            I enjoy turning complex problems into clean, usable interfaces.
          </p>
          <p>
            My work ranges from embedded systems with ESP32 and MQTT to web apps
            built with React and TypeScript. I like the full picture — from the
            hardware that collects data to the interface that presents it.
          </p>

          {/* Details */}
          <div className="pt-4 grid grid-cols-2 gap-4 border-t border-neutral-800">
            <div>
              <span className="font-mono-custom text-xs text-neutral-600 uppercase tracking-widest block mb-1">Degree</span>
              <span className="text-neutral-300 text-sm">Systems Engineering</span>
            </div>
            <div>
              <span className="font-mono-custom text-xs text-neutral-600 uppercase tracking-widest block mb-1">School</span>
              <span className="text-neutral-300 text-sm">ESCOM, IPN</span>
            </div>
            <div>
              <span className="font-mono-custom text-xs text-neutral-600 uppercase tracking-widest block mb-1">Location</span>
              <span className="text-neutral-300 text-sm">Mexico City, MX</span>
            </div>
            <div>
              <span className="font-mono-custom text-xs text-neutral-600 uppercase tracking-widest block mb-1">Languages</span>
              <span className="text-neutral-300 text-sm">English (B2), Spanish (native)</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}