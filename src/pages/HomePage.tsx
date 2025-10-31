import { useEffect, useState } from 'react'
import { getPosts, getFeaturedPosts } from '@/services/posts'
import FeaturedPost from '@/components/FeaturedPost'
import PostCard from '@/components/PostCard'
export default function HomePage() {
  const [posts, setPosts] = useState<any[]>([])
  const [featuredPosts, setFeaturedPosts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    async function loadPosts() {
      try {
        const [allPosts, featured] = await Promise.all([
          getPosts(),
          getFeaturedPosts()
        ])
        setPosts(allPosts)
        setFeaturedPosts(featured)
      } catch (error) {
        console.error('Error loading posts:', error)
      } finally {
        setLoading(false)
      }
    }
    loadPosts()
  }, [])
  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-gray-500">Loading posts...</div>
        </div>
      </div>
    )
  }
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      {featuredPosts.length > 0 && (
        <section className="mb-16">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-6">
            Featured
          </h2>
          <FeaturedPost post={featuredPosts[0]} />
        </section>
      )}
      <section>
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-6">
          Latest Posts
        </h2>
        {posts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No posts yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}