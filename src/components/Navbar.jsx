const links = ["About", "Projects", "Contact"];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-8 py-4 bg-gray-950/80 backdrop-blur-md border-b border-gray-800">
      <a href="#hero" className="text-xl font-bold text-white">VICTOR.</a>
      <nav className="flex gap-6">
        {links.map((l) => (
          <a key={l} href={`#${l.toLowerCase()}`} className="text-gray-400 hover:text-white transition-colors">
            {l}
          </a>
        ))}
      </nav>
    </header>
  );
}