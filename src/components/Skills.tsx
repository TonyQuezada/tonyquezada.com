const skillGroups = [
  {
    category: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'Python', 'C++', 'C'],
  },
  {
    category: 'Frontend',
    skills: ['React', 'Next.js', 'Tailwind CSS', 'Vite', 'React Router', 'HTML / CSS'],
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express', 'SQLite', 'REST APIs', 'Web Scraping', 'node-cron', 'OneSignal'],
  },
  {
    category: 'Mobile',
    skills: ['Capacitor', 'Android'],
  },
  {
    category: 'Infrastructure & DevOps',
    skills: ['Docker', 'Docker Compose', 'Caddy', 'Nginx', 'Cloudflare DDNS', 'Linux', 'MQTT', 'Git'],
  },
  {
    category: 'Hardware',
    skills: ['ESP32', 'Arduino'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-32 px-6 border-t border-neutral-800">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-16">
          <span className="section-rule" />
          <span className="font-mono-custom text-xs tracking-widest text-amber-400 uppercase">Skills</span>
          <h2 className="font-display text-5xl font-black text-neutral-100 mt-4">
            What I work with
          </h2>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {skillGroups.map((group) => (
            <div key={group.category}>
              <span className="font-mono-custom text-xs text-neutral-600 uppercase tracking-widest block mb-4">
                {group.category}
              </span>
              <ul className="space-y-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="text-neutral-300 font-light text-sm flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-amber-400 shrink-0" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
