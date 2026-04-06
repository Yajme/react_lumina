import { Clock } from "lucide-react"

const FeaturedCard = ({ image, category, readTime, title, excerpt, author, date }) => {
  return (
    <div className="rounded-2xl overflow-hidden shadow-md border border-gray-100 bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2">

        {/* Left — Image */}
        <div className="h-full">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right — Content */}
        <div className="flex flex-col justify-center gap-4 p-8">

          {/* Category + Read Time */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-wide">
              {category}
            </span>
            <span className="flex items-center gap-1 text-xs text-black/40">
              <Clock size={12} />
              {readTime}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-black leading-snug">{title}</h3>

          {/* Excerpt */}
          <p className="text-black/50 text-sm leading-relaxed">{excerpt}</p>

          {/* Author + Read Article */}
          <div className="flex items-center justify-between mt-2">

            {/* Author */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm font-semibold shrink-0">
                {author?.charAt(0)}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-black">{author}</span>
                <span className="text-xs text-black/40">{date}</span>
              </div>
            </div>

            {/* Read Article */}
            
            <a  href="#"
              className="text-sm text-indigo-600 font-medium flex items-center gap-1 hover:gap-2 transition-all duration-200"
            >
              Read Article →
            </a>

          </div>
        </div>

      </div>
    </div>
  )
}

export default FeaturedCard
