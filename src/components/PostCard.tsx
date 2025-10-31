import { Link } from 'react-router-dom'
import { Calendar, Clock } from 'lucide-react'
import { Card } from './ui/card'
interface PostCardProps {
  post: any
}
export default function PostCard({ post }: PostCardProps) {
  const date = new Date(post.created_at).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  })
  return (
    <Link to={`/post/${post.slug}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 border-gray-100">
        {post.cover_image && (
          <div className="aspect-video overflow-hidden">
            <img
              src={post.cover_image}
              alt={post.title}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}
        <div className="p-6">
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              <span>{date}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>{post.reading_time || '5'} min read</span>
            </div>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-gray-600 transition-colors">
            {post.title}
          </h3>
          <p className="text-gray-600 line-clamp-2 mb-4">
            {post.excerpt}
          </p>
          {post.tags && (
            <div className="flex flex-wrap gap-2">
              {post.tags.slice(0, 3).map((tag: string) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1 bg-gray-100 text-gray-700 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </Card>
    </Link>
  )
}