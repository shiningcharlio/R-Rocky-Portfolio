export default function Contact() {
  const links = [
    { label: '邮箱', value: 'hello@rrocky.com', href: 'mailto:hello@rrocky.com', icon: 'mail' },
    { label: '所在地', value: '江苏 · 南京', href: null, icon: 'pin' },
    { label: '电话', value: '可邮件索取', href: null, icon: 'phone' },
    { label: '回复时间', value: '通常24小时内', href: null, icon: 'clock' },
  ]

  const socials = [
    { label: 'GitHub', href: 'https://github.com', icon: 'github' },
    { label: '微信', href: '#', icon: 'wechat' },
    { label: '小红书', href: '#', icon: 'redbook' },
  ]

  return (
    <section id="contact" className="contact">
      <div className="wrap contact-inner reveal">
        <span className="eyebrow">联系我</span>

        <h2 className="contact-title">
          期待与您<br />
          <span className="text-accent">携手共创</span><br />
          下一段旅程
        </h2>

        <p className="contact-sub">
          无论是项目合作、活动策划，还是关于旅游与文化的交流，欢迎随时与我取得联系。
        </p>

        <div className="contact-cta">
          <a href="mailto:hello@rrocky.com" className="btn btn-primary">发送邮件</a>
        </div>

        <div className="contact-socials">
          {socials.map((s) => (
            <a key={s.label} className="contact-social" href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" aria-label={s.label}>
              {s.icon === 'github' && (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                </svg>
              )}
              {s.icon === 'wechat' && (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .55-.012.821-.034-.175-.589-.27-1.207-.27-1.844 0-3.797 3.288-6.873 7.34-6.873.27 0 .536.014.798.04C16.43 4.388 12.86 2.188 8.69 2.188zm-2.85 1.85c.6 0 1.083.484 1.083 1.083 0 .6-.484 1.083-1.083 1.083a1.082 1.082 0 1 1 0-2.166zm5.7 0c.6 0 1.083.484 1.083 1.083 0 .6-.484 1.083-1.083 1.083a1.082 1.082 0 1 1 0-2.166zm9.574 4.9c-3.498 0-6.33 2.624-6.33 5.86 0 1.86.974 3.522 2.498 4.604a.49.49 0 0 1 .177.552l-.323 1.226c-.016.058-.04.117-.04.176 0 .136.108.243.243.243a.27.27 0 0 0 .14-.046l1.583-.927a.722.722 0 0 1 .597-.08 8.354 8.354 0 0 0 2.355.336c3.498 0 6.33-2.624 6.33-5.86 0-3.235-2.832-5.86-6.33-5.86zm-2.1 3.375c.5 0 .905.405.905.905 0 .5-.405.905-.905.905a.903.903 0 1 1 0-1.81zm4.2 0c.5 0 .905.405.905.905 0 .5-.405.905-.905.905a.903.903 0 1 1 0-1.81z"/>
                </svg>
              )}
              {s.icon === 'redbook' && (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
                </svg>
              )}
            </a>
          ))}
        </div>

        <div className="contact-links">
          {links.map((l) => (
            <a
              key={l.label}
              className="contact-link"
              href={l.href || undefined}
            >
              <div className="contact-link-icon">
                {l.icon === 'mail' && (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                )}
                {l.icon === 'pin' && (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                )}
                {l.icon === 'phone' && (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                )}
                {l.icon === 'clock' && (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                )}
              </div>
              <div className="contact-link-body">
                <span className="contact-link-label">{l.label}</span>
                <span className="contact-link-value">{l.value}</span>
              </div>
            </a>
          ))}
        </div>

        <div className="contact-foot">
          <span className="contact-foot-logo">R.rocky</span>
          <span className="contact-foot-copy">© 2026 版权所有</span>
          <span className="contact-foot-school">南京晓庄学院 · 旅游管理</span>
        </div>
      </div>

      {/* Floating back-to-top */}
      <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="返回顶部">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="19" x2="12" y2="5"/>
          <polyline points="5 12 12 5 19 12"/>
        </svg>
      </button>
    </section>
  )
}
