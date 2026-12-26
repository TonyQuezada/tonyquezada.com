export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 border-t border-neutral-800">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-end">

        {/* Left */}
        <div>
          <span className="section-rule" />
          <span className="font-mono-custom text-xs tracking-widest text-amber-400 uppercase">Contact</span>
          <h2 className="font-display text-5xl font-black text-neutral-100 mt-4 leading-tight">
            Let's work<br />
            <span className="text-neutral-500">together.</span>
          </h2>
          <p className="text-neutral-400 font-light mt-6 leading-relaxed max-w-sm">
            I'm open to internships, collaborations, and interesting projects.
            Feel free to reach out.
          </p>
        </div>

        {/* Right — links */}
        <div className="space-y-6">
          {[
            {
              label: 'Email',
              value: 'tonyqvargas@gmail.com',
              href: 'mailto:tonyqvargas@gmail.com',
            },
            {
              label: 'GitHub',
              value: 'github.com/TonyQuezada',
              href: 'https://github.com/TonyQuezada',
            },
            {
              label: 'LinkedIn',
              value: 'antonio-quezada-vargas',
              href: 'https://www.linkedin.com/in/antonio-quezada-vargas',
            },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between py-4 border-b border-neutral-800 group hover:border-amber-400 transition-colors duration-200"
            >
              <div>
                <span className="font-mono-custom text-xs text-neutral-600 uppercase tracking-widest block mb-1">
                  {link.label}
                </span>
                <span className="text-neutral-300 font-light group-hover:text-amber-400 transition-colors duration-200">
                  {link.value}
                </span>
              </div>
              <span className="text-neutral-600 group-hover:text-amber-400 transition-colors duration-200">→</span>
            </a>
          ))}
        </div>

      </div>

      {/* Footer */}
      <div className="max-w-6xl mx-auto mt-24 pt-8 border-t border-neutral-800 flex justify-between items-center">
        <span className="font-mono-custom text-xs text-neutral-700">
          © {new Date().getFullYear()} Tony Quezada
        </span>
        <span className="font-mono-custom text-xs text-neutral-700">
          ESCOM · IPN · Mexico City
        </span>
      </div>
    </section>
  )
}