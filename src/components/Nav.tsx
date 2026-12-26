export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 pt-5 pb-3 flex flex-col sm:flex-row justify-between items-center backdrop-blur-md bg-white/2">
      <span className="font-mono-custom text-xs tracking-widest text-neutral-500 uppercase">
        <a href="/">  tonyquezada.com</a>
      </span>
      <div className="flex gap-6">
        {['About', 'Projects', 'Skills', 'Contact'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-xs tracking-widest uppercase text-neutral-500 hover:text-amber-400 transition-colors duration-200 py-2"
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
  )
}