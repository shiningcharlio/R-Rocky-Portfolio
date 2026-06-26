import { useState, useEffect } from 'react'

export default function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <section id="hero" className="hero">
      {/* Background particles */}
      <div className="hero-particles">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="hero-particle"
            style={{
              left: `${(i * 5.3 + 8) % 100}%`,
              top: `${(i * 7.7 + 5) % 100}%`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${12 + (i % 5) * 3}s`,
              width: `${2 + (i % 3)}px`,
              height: `${2 + (i % 3)}px`,
            }}
          />
        ))}
      </div>

      <div className="wrap hero-content">
        <span
          className={`hero-eyebrow ${mounted ? 'is-in' : ''}`}
          style={{ transitionDelay: '100ms' }}
        >
          <span className="hero-eyebrow-dot" />
          个人作品集 · 2026
        </span>

        <h1 className={`hero-title ${mounted ? 'is-in' : ''}`} style={{ transitionDelay: '200ms' }}>
          以文化为根<br />
          用<span className="text-accent">策划与行动</span><br />
          重新定义旅游体验
        </h1>

        <p className={`hero-sub ${mounted ? 'is-in' : ''}`} style={{ transitionDelay: '400ms' }}>
          R.rocky · 南京晓庄学院旅游管理专业<br />
          擅长活动策划、团队管理与创意设计<br />
          热衷于探索文旅融合的无限可能
        </p>

        <div className={`hero-actions ${mounted ? 'is-in' : ''}`} style={{ transitionDelay: '550ms' }}>
          <button className="btn btn-primary" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
            查看作品
          </button>
          <button className="btn btn-ghost" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            联系我
          </button>
        </div>
      </div>

      <button
        className="hero-scroll"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        aria-label="向下滚动"
      >
        <span className="hero-scroll-text">向下探索</span>
        <span className="hero-scroll-line" />
      </button>
    </section>
  )
}
