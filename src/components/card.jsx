import { Calendar, Clock, User, Heart, MessageCircle } from "lucide-react"

const ArticleCard = ({ image, category, date, readTime, title, excerpt, author, likes, comments }) => {
  return (
    <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm bg-white flex flex-col">

      {/* Image */}
      <div className="relative">
        <img
          src={image}
          alt={title}
          className="w-full h-52 object-cover"
        />
        {/* Category Badge */}
        <span className="absolute top-3 left-3 text-xs font-semibold text-indigo-600 bg-white border border-indigo-200 px-3 py-1 rounded-full">
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-3 p-5 flex-1">

        {/* Date + Read Time */}
        <div className="flex items-center gap-2 text-xs text-black/40">
          <Calendar size={12} />
          <span>{date}</span>
          <span>•</span>
          <Clock size={12} />
          <span>{readTime}</span>
        </div>

        {/* Title */}
        <h5 className="text-black leading-snug">{title}</h5>

        {/* Excerpt */}
        <p className="text-black/50 text-sm leading-relaxed flex-1">{excerpt}</p>

        {/* Divider */}
        <hr className="border-gray-100 mt-auto" />

        {/* Footer — Author + Stats */}
        <div className="flex items-center justify-between">

          {/* Author */}
          <div className="flex items-center gap-2 text-sm text-black/60">
            <User size={14} />
            <span className="font-medium">{author}</span>
          </div>

          {/* Likes + Comments */}
          <div className="flex items-center gap-3 text-xs text-black/40">
            <span className="flex items-center gap-1">
              <Heart size={13} />
              {likes}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle size={13} />
              {comments}
            </span>
          </div>

        </div>
      </div>
    </div>
  )
}

export default ArticleCard
