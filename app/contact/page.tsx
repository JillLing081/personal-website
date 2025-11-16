export default function Contact() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="mb-12 text-4xl font-light">联系方式</h1>

      <section className="mb-12 max-w-2xl">
        <p className="mb-6 text-lg text-neutral-700 leading-relaxed">
          如果你在心理成长、情绪支持工具想法、AI 工具实践、合作可能等话题上想交流，欢迎写信给我。
        </p>
        <p className="text-neutral-700 leading-relaxed">
          希望我们的交流是轻松、真诚的。
        </p>
      </section>

      <section className="mb-12 rounded-lg border border-neutral-200 bg-white p-8">
        <h2 className="mb-4 text-2xl font-medium">邮箱</h2>
        <p className="mb-4 text-lg">
          <a
            href="mailto:your-email@example.com"
            className="text-warm-300 hover:text-warm-400 underline"
          >
            your-email@example.com
          </a>
        </p>
        <p className="text-sm text-neutral-600">
          小提示：可以简单介绍自己是谁、想聊什么、在哪里看到这个网站。
        </p>
      </section>

      <section className="rounded-lg border border-neutral-200 bg-warm-50 p-8">
        <h2 className="mb-4 text-xl font-medium">心理咨询预约</h2>
        <p className="text-neutral-700">
          [此区域预留，后续可扩展为预约表单或说明文字]
        </p>
      </section>
    </div>
  )
}

