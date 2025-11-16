export default function About() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="mb-8 text-4xl font-light">关于我</h1>

      <section className="mb-12">
        <h2 className="mb-4 text-2xl font-medium">自我介绍</h2>
        <p className="mb-4 text-neutral-700 leading-relaxed">
          我是一名关注心理与情绪、自我觉察与个人成长的探索者。目前在学习心理咨询、AI 编程、个人产品尝试等方向。
        </p>
        <p className="text-neutral-700 leading-relaxed">
          我处在人生的探索阶段，希望通过写作和工具来帮助自己和他人。
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 text-2xl font-medium">个人故事</h2>
        <p className="mb-4 text-neutral-700 leading-relaxed">
          我开始关注心理和情绪，是因为在生活中遇到了一些转折点。这些经历让我意识到自我觉察的重要性，也让我开始尝试用 AI 工具和小产品来帮助自己和别人。
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 text-2xl font-medium">兴趣方向</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-neutral-200 bg-white p-6">
            <h3 className="mb-2 text-lg font-medium">心理与情绪观察</h3>
            <p className="text-sm text-neutral-600">自我觉察练习、情绪支持</p>
          </div>
          <div className="rounded-lg border border-neutral-200 bg-white p-6">
            <h3 className="mb-2 text-lg font-medium">正念饮食</h3>
            <p className="text-sm text-neutral-600">身体感受记录、生活体验</p>
          </div>
          <div className="rounded-lg border border-neutral-200 bg-white p-6">
            <h3 className="mb-2 text-lg font-medium">AI 工具实践</h3>
            <p className="text-sm text-neutral-600">情绪工具、错题本、自动化</p>
          </div>
          <div className="rounded-lg border border-neutral-200 bg-white p-6">
            <h3 className="mb-2 text-lg font-medium">工作与系统</h3>
            <p className="text-sm text-neutral-600">与人、系统、流程有关的经验</p>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 text-2xl font-medium">长期探索的问题</h2>
        <ul className="list-disc list-inside space-y-2 text-neutral-700">
          <li>如何在高压力环境中保持自我感受与边界</li>
          <li>如何用写作与对话来整理内心</li>
          <li>如何用 AI 做情绪支持、习惯养成与自我关照</li>
          <li>如何从"过度负责"走向更自由的生活方式</li>
        </ul>
      </section>

      <section className="rounded-lg border border-neutral-200 bg-warm-50 p-8">
        <h2 className="mb-4 text-xl font-medium">欢迎交流</h2>
        <p className="text-neutral-700">
          如果你在心理成长、情绪支持工具、正念饮食、AI 工具等话题里看见自己，欢迎写信给我。
        </p>
      </section>
    </div>
  )
}

