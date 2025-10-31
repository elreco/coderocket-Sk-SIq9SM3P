import { Link } from 'react-router-dom'
import { Calendar, Clock } from 'lucide-react'
interface FeaturedPostProps {
  post: any
}
export default function FeaturedPost({ post }: FeaturedPostProps) {
  const date = new Date(post.created_at).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  })
  return (
    <Link to={`/post/${post.slug}`} className="group">
      <div className="relative overflow-hidden rounded-lg">
        {post.cover_image && (
          <div className="aspect-[21/9] overflow-hidden">
            <img
              src={post.cover_image}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <div className="flex items-center gap-4 text-sm mb-3 opacity-90">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              <span>{date}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>{post.reading_time || '5'} min read</span>
            </div>
          </div>
          <h2 className="text-3xl font-bold mb-2 group-hover:text-gray-200 transition-colors">
            {post.title}
          </h2>
          <p className="text-white/90 line-clamp-2">
            {post.excerpt}
          </p>
        </div>
      </div>
    </Link>
  )
}