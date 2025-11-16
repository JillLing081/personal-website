export default function Interests() {
  const timeline = [
    {
      year: '2025',
      content: '开始搭建个人网站；继续打磨情绪即时支持工具',
    },
    {
      year: '2024',
      content: '开始系统学习心理咨询；尝试正念饮食记录系统',
    },
    {
      year: '2023',
      content: '制作错题本工具；开始深入使用 AI 辅助工作',
    },
  ]

  const interests = [
    { emoji: '🌱', title: '情绪与自我觉察', desc: '探索情绪管理和自我成长的方法' },
    { emoji: '🍽', title: '正念饮食与身体感受', desc: '通过正念建立与食物的健康关系' },
    { emoji: '🤖', title: 'AI 工具与个人产品', desc: '用 AI 工具提升生活和工作效率' },
    { emoji: '📘', title: '学习与阅读', desc: '持续学习心理、技术、生活相关的内容' },
    { emoji: '🌈', title: '生活与自我成长', desc: '记录生活中的真实时刻和成长历程' },
  ]

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="mb-12 text-4xl font-light">兴趣展示</h1>

      <section className="mb-16">
        <h2 className="mb-8 text-2xl font-medium">时间线：我的一些节点</h2>
        <div className="space-y-8">
          {timeline.map((item) => (
            <div key={item.year} className="flex gap-8">
              <div className="text-2xl font-medium text-neutral-400">{item.year}</div>
              <div className="flex-1 border-l-2 border-neutral-200 pl-8 pb-8">
                <p className="text-neutral-700">{item.content}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-16">
        <h2 className="mb-8 text-2xl font-medium">我在探索这些主题</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {interests.map((interest) => (
            <div
              key={interest.title}
              className="rounded-lg border border-neutral-200 bg-white p-6"
            >
              <div className="mb-3 text-3xl">{interest.emoji}</div>
              <h3 className="mb-2 text-lg font-medium">{interest.title}</h3>
              <p className="text-sm text-neutral-600">{interest.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-8 text-2xl font-medium">小项目</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-neutral-200 bg-white p-6">
            <h3 className="mb-2 text-lg font-medium">情绪即时支持工具</h3>
            <p className="text-sm text-neutral-600">一个帮助用户记录和分析情绪的工具原型</p>
          </div>
          <div className="rounded-lg border border-neutral-200 bg-white p-6">
            <h3 className="mb-2 text-lg font-medium">正念饮食系统</h3>
            <p className="text-sm text-neutral-600">记录饮食感受和身体反应的系统</p>
          </div>
          <div className="rounded-lg border border-neutral-200 bg-white p-6">
            <h3 className="mb-2 text-lg font-medium">错题本工具</h3>
            <p className="text-sm text-neutral-600">帮助整理和复习错题的学习工具</p>
          </div>
        </div>
      </section>
    </div>
  )
}

