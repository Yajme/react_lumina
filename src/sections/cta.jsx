import { useState } from "react"

const Cta = () => {
  const [email, setEmail] = useState("")

  const handleSubscribe = () => {
    console.log("Subscribed:", email)
    setEmail("")
  }

  return (
    <section className="py-24 bg-secondary">
      <div className="container">
        <div className="flex flex-col items-center text-center gap-6">

          {/* Heading */}
          <h2 className="text-white text-4xl font-bold">Weekly insights in your inbox</h2>

          {/* Subheading */}
          <p className="text-white/50 max-w-lg">
            Join 25,000+ readers.{" "}
            <span className="text-blue-400">No spam, just high-quality content</span>{" "}
            on design, tech, and culture.
          </p>

          {/* Input + Button */}
          <div className="flex items-center gap-4 mt-2">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-white/10 border border-white/10 text-white placeholder:text-white/30 rounded-xl px-5 py-3 text-sm outline-none focus:border-white/30 transition-colors w-72"
            />
            <button
              onClick={handleSubscribe}
              className="text-white font-semibold text-sm hover:text-white/70 transition-colors duration-200"
            >
              Subscribe
            </button>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Cta
