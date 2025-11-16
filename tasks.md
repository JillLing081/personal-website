# Tasks - 个人网站

## Phase 0: 初始化

### T0.1 创建 Next.js 项目

- 在项目根目录执行命令：`npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*"`

- 当提示是否覆盖当前目录时，选择 `Y`

- 等待依赖安装完成

验收：

- [ ] 项目目录中出现 `package.json` 文件

- [ ] 项目目录中出现 `next.config.js` 或 `next.config.mjs` 文件

- [ ] 执行 `npm run dev` 后，浏览器访问 `http://localhost:3000` 能看到 Next.js 默认页面

---

### T0.2 配置 Tailwind CSS 主题

- 打开 `tailwind.config.ts` 文件

- 在 `theme.extend` 中添加自定义颜色配置：

```typescript
theme: {
  extend: {
    colors: {
      neutral: {
        50: '#fafafa',
        100: '#f5f5f5',
        200: '#e5e5e5',
        300: '#d4d4d4',
      },
      warm: {
        50: '#fef9f3',
        100: '#fef3e7',
        200: '#fde4c4',
        300: '#fbd5a1',
      },
    },
  },
}
```

- 保存文件

验收：

- [ ] `tailwind.config.ts` 文件包含自定义颜色配置

- [ ] 项目可以正常启动，无编译错误

---

### T0.3 创建项目目录结构

- 在项目根目录创建以下文件夹：

  - `app`（如果不存在）

  - `app/about`（关于我页面）

  - `app/blog`（博客列表页）

  - `app/blog/[slug]`（博客详情页，动态路由）

  - `app/interests`（兴趣展示页面）

  - `app/contact`（联系方式页面）

  - `components`（组件文件夹）

  - `data`（数据文件夹，存放文章数据）

- 创建文件：`components/Header.tsx`、`components/Footer.tsx`

验收：

- [ ] 所有文件夹已创建

- [ ] 所有组件文件已创建（可以为空文件）

---

## Phase 1: 基础布局

### T1.1 创建导航栏组件

- 创建文件 `components/Header.tsx`，内容如下：

```typescript
import Link from 'next/link'

export default function Header() {
  return (
    <header className="border-b border-neutral-200 bg-white">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-xl font-medium text-neutral-900">
            个人网站
          </Link>
          <div className="flex gap-6">
            <Link href="/" className="text-neutral-600 hover:text-neutral-900">
              首页
            </Link>
            <Link href="/about" className="text-neutral-600 hover:text-neutral-900">
              关于我
            </Link>
            <Link href="/blog" className="text-neutral-600 hover:text-neutral-900">
              博客
            </Link>
            <Link href="/interests" className="text-neutral-600 hover:text-neutral-900">
              兴趣
            </Link>
            <Link href="/contact" className="text-neutral-600 hover:text-neutral-900">
              联系
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}
```

验收：

- [ ] `components/Header.tsx` 文件存在且包含导航链接

- [ ] 组件可以正常导入，无 TypeScript 错误

---

### T1.2 创建页脚组件

- 创建文件 `components/Footer.tsx`，内容如下：

```typescript
export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50 py-8">
      <div className="container mx-auto px-4 text-center text-sm text-neutral-600">
        <p>© 2025 个人网站. 保留所有权利。</p>
      </div>
    </footer>
  )
}
```

验收：

- [ ] `components/Footer.tsx` 文件存在

- [ ] 组件可以正常导入，无 TypeScript 错误

---

### T1.3 创建全局布局

- 打开 `app/layout.tsx` 文件

- 替换内容为：

```typescript
import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import './globals.css'

export const metadata: Metadata = {
  title: '个人网站',
  description: '个人博客与写作空间',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-white text-neutral-900">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
```

验收：

- [ ] `app/layout.tsx` 包含 Header 和 Footer 组件

- [ ] 访问 `http://localhost:3000` 能看到导航栏和页脚

- [ ] 页面无布局错误

---

## Phase 2: 首页和关于我页面

### T2.1 创建首页

- 打开 `app/page.tsx` 文件

- 替换内容为：

```typescript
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
```

验收：

- [ ] 访问 `http://localhost:3000` 能看到首页内容

- [ ] 所有区块（欢迎区、照片、精选内容、价值主张、导航引导）都显示正常

- [ ] 页面无错误信息

---

### T2.2 创建关于我页面

- 创建文件 `app/about/page.tsx`，内容如下：

```typescript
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
```

验收：

- [ ] 访问 `http://localhost:3000/about` 能看到关于我页面

- [ ] 所有模块（自我介绍、个人故事、兴趣方向、长期探索、欢迎交流）都显示正常

- [ ] 从首页点击"了解更多关于我"能正确跳转

---

## Phase 3: 博客功能

### T3.1 创建文章数据文件

- 创建文件 `data/posts.json`，内容如下：

```json
[
  {
    "id": "1",
    "title": "关于情绪觉察的思考",
    "excerpt": "情绪是我们内心最真实的反馈，学会觉察情绪是自我成长的第一步。",
    "content": "# 关于情绪觉察的思考\n\n情绪是我们内心最真实的反馈，学会觉察情绪是自我成长的第一步。\n\n## 什么是情绪觉察\n\n情绪觉察是指我们能够意识到自己当前的情绪状态，理解情绪的来源，而不是被情绪所控制。\n\n## 如何练习\n\n1. 每天花几分钟静下来，感受自己的情绪\n2. 用文字记录情绪的变化\n3. 尝试理解情绪背后的需求\n\n通过持续的练习，我们可以更好地与自己的情绪相处。",
    "tags": ["情绪", "自我觉察"],
    "date": "2025-01-15"
  },
  {
    "id": "2",
    "title": "AI 工具在情绪支持中的应用",
    "excerpt": "探索如何用 AI 工具来辅助情绪管理和自我关照。",
    "content": "# AI 工具在情绪支持中的应用\n\n探索如何用 AI 工具来辅助情绪管理和自我关照。\n\n## 为什么需要 AI 工具\n\n在日常生活中，我们可能无法随时找到人倾诉，而 AI 工具可以提供一个随时可用的支持空间。\n\n## 实践案例\n\n我尝试用 AI 工具来：\n\n- 记录和分析情绪变化\n- 提供即时的情绪支持对话\n- 生成个性化的自我关照建议\n\n## 注意事项\n\nAI 工具不能替代专业的心理咨询，但在日常情绪管理中可以作为辅助工具。",
    "tags": ["AI 工具", "情绪支持"],
    "date": "2025-01-10"
  },
  {
    "id": "3",
    "title": "正念饮食的实践体验",
    "excerpt": "通过正念饮食，重新建立与食物的关系，感受身体的真实需求。",
    "content": "# 正念饮食的实践体验\n\n通过正念饮食，重新建立与食物的关系，感受身体的真实需求。\n\n## 什么是正念饮食\n\n正念饮食是指在进食时保持觉知，感受食物的味道、质地，以及身体对食物的反应。\n\n## 我的实践\n\n我开始尝试：\n\n1. 放慢进食速度\n2. 感受每一口食物的味道\n3. 记录身体的感受和反应\n\n## 收获\n\n通过正念饮食，我更好地理解了身体的需求，也减少了情绪性进食的情况。",
    "tags": ["正念饮食", "生活体验"],
    "date": "2025-01-05"
  }
]
```

验收：

- [ ] `data/posts.json` 文件存在

- [ ] JSON 格式正确，包含至少 3 篇文章数据

- [ ] 每篇文章都有 id、title、excerpt、content、tags、date 字段

---

### T3.2 创建博客列表页

- 创建文件 `app/blog/page.tsx`，内容如下：

```typescript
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
```

验收：

- [ ] 访问 `http://localhost:3000/blog` 能看到博客列表页

- [ ] 显示至少 3 篇文章卡片

- [ ] 每张卡片显示标题、摘要、标签、发布时间

- [ ] 点击卡片可以跳转（虽然详情页还未创建）

---

### T3.3 创建博客详情页

- 创建文件 `app/blog/[slug]/page.tsx`，内容如下：

```typescript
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
```

验收：

- [ ] 访问 `http://localhost:3000/blog/1` 能看到文章详情页

- [ ] 显示文章标题、日期、标签、正文内容

- [ ] 从博客列表页点击文章能正确跳转到详情页

- [ ] "返回博客列表"链接能正常工作

---

## Phase 4: 兴趣展示和联系方式页面

### T4.1 创建兴趣展示页面

- 创建文件 `app/interests/page.tsx`，内容如下：

```typescript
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
```

验收：

- [ ] 访问 `http://localhost:3000/interests` 能看到兴趣展示页面

- [ ] 时间线部分显示至少 3 个年份节点

- [ ] 兴趣主题卡片显示正常

- [ ] 小项目列表显示正常

---

### T4.2 创建联系方式页面

- 创建文件 `app/contact/page.tsx`，内容如下：

```typescript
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
```

验收：

- [ ] 访问 `http://localhost:3000/contact` 能看到联系方式页面

- [ ] 邮箱地址显示正常（可以替换为真实邮箱）

- [ ] 心理咨询预约区域显示为占位内容

- [ ] 从首页点击"想和我聊聊"能正确跳转

---

## Phase 5: 响应式优化和部署

### T5.1 优化响应式布局

- 检查所有页面的响应式断点：

  - 手机端（< 768px）：单列布局，文字大小适中

  - 平板端（768px - 1024px）：两列布局

  - 桌面端（> 1024px）：多列布局

- 优化导航栏：在 `components/Header.tsx` 中添加移动端菜单（可选，如果时间允许）

- 测试所有页面在不同屏幕尺寸下的显示效果

验收：

- [ ] 在浏览器开发者工具中，切换到手机视图（375px），所有页面显示正常

- [ ] 在平板视图（768px）下，布局合理

- [ ] 在桌面视图（1920px）下，布局美观

- [ ] 无内容溢出或布局错乱

---

### T5.2 配置 Vercel 部署

- 在项目根目录创建文件 `.gitignore`（如果不存在），确保包含：

```
node_modules
.next
.env*.local
```

- 在 GitHub 创建新仓库（如果还没有）

- 执行以下命令初始化 Git 并推送代码：

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin [你的GitHub仓库地址]
git push -u origin main
```

- 访问 [vercel.com](https://vercel.com)，使用 GitHub 账号登录

- 点击 "New Project"，选择你的仓库

- 保持默认设置，点击 "Deploy"

验收：

- [ ] 代码已推送到 GitHub

- [ ] Vercel 项目创建成功

- [ ] 部署完成后，访问 Vercel 提供的域名，网站能正常显示

- [ ] 所有页面都能正常访问

---

### T5.3 最终检查

- 检查所有页面的链接是否正常工作

- 检查所有占位内容是否已填充

- 检查页面加载速度（应在 3 秒内）

- 在不同设备上测试网站（手机、平板、电脑）

验收：

- [ ] 所有 5 个页面（首页、关于我、博客、兴趣展示、联系方式）可正常访问

- [ ] 导航栏在所有页面正常工作

- [ ] 博客列表页显示至少 3 篇文章，点击可跳转到详情页

- [ ] 时间线页面显示至少 3 个年份节点

- [ ] 所有占位内容已填充，无空白页面

- [ ] 网站在手机、平板、桌面端显示正常

