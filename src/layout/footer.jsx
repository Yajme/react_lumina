const footerLinks = [
  {
    id: 1,
    heading: "Explore",
    links: [
      { id: 1, label: "Design", href: "#" },
      { id: 2, label: "Development", href: "#" },
      { id: 3, label: "Lifestyle", href: "#" },
      { id: 4, label: "Productivity", href: "#" },
    ],
  },
  {
    id: 2,
    heading: "Company",
    links: [
      { id: 1, label: "About Us", href: "#" },
      { id: 2, label: "Careers", href: "#" },
      { id: 3, label: "Support", href: "#" },
    ],
  },
]

const legalLinks = [
  { id: 1, label: "Privacy Policy", href: "#" },
  { id: 2, label: "Terms of Service", href: "#" },
]

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="container">

        {/* Top */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">

          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">L</span>
              </div>
              <span className="font-bold text-black text-lg">Lumina</span>
            </div>
            <p className="text-black/40 text-sm leading-relaxed max-w-xs">
              A digital publication dedicated to the craft of writing and the art of storytelling.
            </p>
          </div>

          {/* Link Columns */}
          {footerLinks.map(({ id, heading, links }) => (
            <div key={id} className="flex flex-col gap-4">
              <h6 className="text-black font-bold">{heading}</h6>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.id}>
                    
                   <a   href={link.href}
                      className="text-indigo-400 text-sm hover:text-indigo-600 transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* Divider */}
        <hr className="border-gray-100 mb-8" />

        {/* Bottom */}
        <div className="flex items-center justify-between">
          <p className="text-black/30 text-sm">
            © 2026 Lumina Blog. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {legalLinks.map((link) => (
              
              <a  key={link.id}
                href={link.href}
                className="text-black/40 text-sm hover:text-black transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer
