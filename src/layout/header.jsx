
import { useState } from "react"
import { Menu, X } from "lucide-react"

const navLinks = [
  { id: 1, label: "Home", href: "/" },
  { id: 2, label: "Articles", href: "/" },
  { id: 3, label: "Authors", href: "/" },
  { id: 4, label: "About", href: "/" },
]

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="shadow py-4 bg-white sticky top-0 z-50">
      <div className="container">
        <div className="flex justify-between items-center">

          {/* Logo */}
          <a href="/" className="flex gap-2 items-center">
            <span className="text-white bg-primary px-3 py-1.5 rounded-lg font-bold text-xl">L</span>
            <h4 className="font-bold text-2xl">Lumina</h4>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:block">
            <ul className="flex justify-center items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.id}>
                  
                   <a href={link.href}
                    className="text-black/60 hover:text-black text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="/" className="btn btn--secondary">Subscribe</a>
              </li>
            </ul>
          </nav>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-black/60 hover:text-black transition-colors"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300
            ${menuOpen ? "max-h-96 pt-4 pb-2" : "max-h-0"}`}
        >
          <ul className="flex flex-col gap-4 border-t border-gray-100 pt-4">
            {navLinks.map((link) => (
              <li key={link.id}>
                
                 <a href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block text-black/60 hover:text-black text-sm transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              
              <a  href="/"
                onClick={() => setMenuOpen(false)}
                className="btn btn--secondary w-full text-center"
              >
                Subscribe
              </a>
            </li>
          </ul>
        </div>

      </div>
    </header>
  )
}

export default Header
