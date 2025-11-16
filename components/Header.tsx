'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="border-b border-neutral-200 bg-white">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-xl font-medium text-neutral-900">
            个人网站
          </Link>
          
          {/* 桌面端导航 */}
          <div className="hidden md:flex gap-6">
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

          {/* 移动端菜单按钮 */}
          <button
            className="md:hidden text-neutral-600 hover:text-neutral-900"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="切换菜单"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* 移动端菜单 */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-neutral-200">
            <div className="flex flex-col gap-4 pt-4">
              <Link
                href="/"
                className="text-neutral-600 hover:text-neutral-900"
                onClick={() => setIsMenuOpen(false)}
              >
                首页
              </Link>
              <Link
                href="/about"
                className="text-neutral-600 hover:text-neutral-900"
                onClick={() => setIsMenuOpen(false)}
              >
                关于我
              </Link>
              <Link
                href="/blog"
                className="text-neutral-600 hover:text-neutral-900"
                onClick={() => setIsMenuOpen(false)}
              >
                博客
              </Link>
              <Link
                href="/interests"
                className="text-neutral-600 hover:text-neutral-900"
                onClick={() => setIsMenuOpen(false)}
              >
                兴趣
              </Link>
              <Link
                href="/contact"
                className="text-neutral-600 hover:text-neutral-900"
                onClick={() => setIsMenuOpen(false)}
              >
                联系
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
