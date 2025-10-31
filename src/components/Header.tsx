import { Link } from 'react-router-dom'
import { BookOpen } from 'lucide-react'
export default function Header() {
  return (
    <header className="border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-6 py-6">
        <Link to="/" className="flex items-center gap-3 group">
          <BookOpen className="w-8 h-8 text-gray-900 group-hover:text-gray-600 transition-colors" />
          <h1 className="text-2xl font-bold text-gray-900 group-hover:text-gray-600 transition-colors">
            Minimal Blog
          </h1>
        </Link>
      </div>
    </header>
  )
}