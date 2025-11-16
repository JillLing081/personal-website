import Link from 'next/link'
import postsData from '@/data/posts.json'

export default function Blog() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="mb-12 text-4xl font-light">博客</h1>
      
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {postsData.map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.id}`}
            className="group rounded-lg border border-neutral-200 bg-white p-6 transition-shadow hover:shadow-lg"
          >
            <div className="mb-4 h-48 bg-neutral-100 rounded-lg flex items-center justify-center text-neutral-400">
              [封面图]
            </div>
            <h2 className="mb-2 text-xl font-medium group-hover:text-warm-300">
              {post.title}
            </h2>
            <p className="mb-4 text-sm text-neutral-600 line-clamp-3">
              {post.excerpt}
            </p>
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="text-xs text-neutral-500">{post.date}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

