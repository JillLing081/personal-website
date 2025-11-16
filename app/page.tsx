export default function Home() {
  return (
    <div className="container mx-auto px-4 py-16">
      <section className="mb-16 text-center">
        <h1 className="mb-4 text-4xl font-light text-neutral-900">
          这里是我放下速度、慢一点思考的地方。
        </h1>
        <p className="text-lg text-neutral-600">
          我写关于情绪、关系、AI 工具，还有生活里那些微小但真实的时刻。
        </p>
      </section>

      <section className="mb-16 grid gap-8 md:grid-cols-2">
        <div className="rounded-lg border border-neutral-200 bg-white p-6">
          <h2 className="mb-2 text-xl font-medium">个人照片</h2>
          <div className="h-64 bg-neutral-100 rounded-lg flex items-center justify-center text-neutral-400">
            [占位图片]
          </div>
        </div>
        <div className="rounded-lg border border-neutral-200 bg-white p-6">
          <h2 className="mb-4 text-xl font-medium">关于我</h2>
          <p className="mb-4 text-neutral-600">
            我是一名关注心理与情绪、自我觉察与个人成长的探索者。
          </p>
          <p className="text-neutral-600">
            目前在探索：心理、自我觉察、AI 工具、正念饮食、成长等方向。
          </p>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="mb-8 text-2xl font-medium">精选内容</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="rounded-lg border border-neutral-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-medium">精选文章 {item}</h3>
              <p className="mb-4 text-sm text-neutral-600">
                这是一篇关于情绪、自我觉察或 AI 工具的文章简介。
              </p>
              <a href="/blog" className="text-sm text-warm-300 hover:text-warm-400">
                阅读更多 →
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-lg border border-neutral-200 bg-warm-50 p-8 text-center">
        <h2 className="mb-4 text-xl font-medium">价值主张</h2>
        <p className="text-neutral-700">
          如果你对情绪支持、轻量心理帮助或 AI 实用工具的结合感兴趣，也许我们可以聊聊。
        </p>
      </section>

      <section className="mt-16 text-center">
        <div className="flex flex-wrap justify-center gap-4">
          <a href="/about" className="rounded-lg bg-neutral-900 px-6 py-3 text-white hover:bg-neutral-800">
            了解更多关于我
          </a>
          <a href="/blog" className="rounded-lg border border-neutral-300 px-6 py-3 text-neutral-700 hover:bg-neutral-50">
            阅读我的文章
          </a>
          <a href="/interests" className="rounded-lg border border-neutral-300 px-6 py-3 text-neutral-700 hover:bg-neutral-50">
            看看我最近在做什么
          </a>
          <a href="/contact" className="rounded-lg border border-neutral-300 px-6 py-3 text-neutral-700 hover:bg-neutral-50">
            想和我聊聊
          </a>
        </div>
      </section>
    </div>
  )
}
