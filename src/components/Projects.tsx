interface Project {
  number: string
  name: string
  description: string
  tags: string[]
  github?: string
  demo?: string
}

const projects: Project[] = [
  {
    number: '01',
    name: 'Metro Experto',
    description:
      'Android app that notifies users about real-time service status of Mexico City\'s public transit (Metro STC, Metrobús, Cablebús, Trolebús, Tren Ligero) on a user-defined schedule. Push notifications work even when the app is closed. 1,500+ active users, 4.8★ on Google Play.',
    tags: ['React', 'TypeScript', 'Capacitor', 'Node.js', 'Express', 'SQLite', 'Tailwind CSS', 'OneSignal'],
    demo: 'https://play.google.com/store/apps/details?id=com.tonyquezada.metro',
  },
  {
    number: '02',
    name: 'Water Pump Timer',
    description:
      'ESP32-based automatic water pump controller with a Next.js web interface. Communicates via MQTT to a Debian server, featuring multi-user login, role-based access, and full event logging. Includes hardware design with relay driver, snubber circuit, and flow sensor.',
    tags: ['ESP32', 'MQTT', 'Next.js', 'TypeScript', 'SQLite', 'C++'],
    github: 'https://github.com/TonyQuezada/water-pump-timer-esp32-mqtt',
  },
  {
    number: '03',
    name: 'Home Server',
    description:
      'Self-hosted server running a suite of services orchestrated with Docker Compose. Configured with port forwarding, Cloudflare DDNS, and Caddy as a reverse proxy with automatic HTTPS. Hosts the Metro Experto API, Water Pump dashboard, static sites, Jellyfin media server, and Portainer across two isolated Docker networks.',
    tags: ['Docker', 'Caddy', 'Nginx', 'Cloudflare', 'Linux', 'MQTT'],
  },
  {
    number: '04',
    name: 'VHDL Entity Builder',
    description:
      'Web-based wizard that generates VHDL entity and architecture boilerplates. Reduces boilerplate setup time for digital systems design coursework.',
    tags: ['JavaScript', 'VHDL', 'Web'],
    github: 'https://github.com/TonyQuezada/vhdl-entity-builder',
  },
  {
    number: '05',
    name: 'ESCOM Credits Calculator',
    description:
      'Web app for ESCOM students to calculate their credit completion percentage by subject. A practical tool built to solve a real daily need for students at my university.',
    tags: ['TypeScript', 'React'],
    github: 'https://github.com/TonyQuezada/calculadora-creditos-escom',
  },
  {
    number: '06',
    name: 'Finite Automata App',
    description:
      'Web application for creating and visualizing finite automata and validating strings against them. Built as a tool to complement formal languages and automata theory coursework at ESCOM.',
    tags: ['JavaScript', 'Web'],
    github: 'https://github.com/TonyQuezada/automatas-finitos',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6 border-t border-neutral-800">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-16">
          <span className="section-rule" />
          <span className="font-mono-custom text-xs tracking-widest text-amber-400 uppercase">Projects</span>
          <h2 className="font-display text-5xl font-black text-neutral-100 mt-4">
            Selected Work
          </h2>
        </div>

        {/* Project list */}
        <div className="divide-y divide-neutral-800">
          {projects.map((project) => (
            <div
              key={project.number}
              className="py-10 grid grid-cols-1 md:grid-cols-[80px_1fr_auto] gap-6 items-start group"
            >
              {/* Number */}
              <span className="font-mono-custom text-sm text-neutral-600 pt-1">
                {project.number}
              </span>

              {/* Content */}
              <div>
                <h3 className="font-display text-2xl font-bold text-neutral-100 mb-3 group-hover:text-amber-400 transition-colors duration-200">
                  {project.name}
                </h3>
                <p className="text-neutral-400 font-light leading-relaxed text-sm max-w-2xl mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-custom text-xs px-2 py-1 border border-neutral-700 text-neutral-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex gap-3 pt-1">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-custom text-xs text-neutral-500 hover:text-amber-400 transition-colors duration-200 uppercase tracking-widest"
                  >
                    GitHub →
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-custom text-xs text-neutral-500 hover:text-amber-400 transition-colors duration-200 uppercase tracking-widest"
                  >
                    Live →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
