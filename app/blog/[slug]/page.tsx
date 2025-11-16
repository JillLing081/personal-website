import { notFound } from 'next/navigation'
import Link from 'next/link'
import postsData from '@/data/posts.json'

export async function generateStaticParams() {
  return postsData.map((post) => ({
    slug: post.id,
  }))
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = postsData.find((p) => p.id === params.slug)

  if (!post) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <Link
        href="/blog"
        className="mb-8 inline-block text-sm text-neutral-600 hover:text-neutral-900"
      >
        ← 返回博客列表
      </Link>

      <article className="max-w-3xl mx-auto">
        <h1 className="mb-4 text-4xl font-light">{post.title}</h1>
        
        <div className="mb-8 flex items-center gap-4 text-sm text-neutral-600">
          <span>{post.date}</span>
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
        </div>

        <div className="prose prose-neutral max-w-none">
          <div className="whitespace-pre-wrap text-neutral-700 leading-relaxed">
            {post.content.split('\n').map((line, index) => {
              if (line.startsWith('# ')) {
                return <h2 key={index} className="mt-8 mb-4 text-2xl font-medium">{line.replace('# ', '')}</h2>
              }
              if (line.startsWith('## ')) {
                return <h3 key={index} className="mt-6 mb-3 text-xl font-medium">{line.replace('## ', '')}</h3>
              }
              if (line.startsWith('- ')) {
                return <li key={index} className="ml-6 list-disc">{line.replace('- ', '')}</li>
              }
              if (line.trim() === '') {
                return <br key={index} />
              }
              return <p key={index} className="mb-4">{line}</p>
            })}
          </div>
        </div>
      </article>
    </div>
  )
}

