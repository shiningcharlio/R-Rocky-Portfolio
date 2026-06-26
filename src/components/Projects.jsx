import { useState } from 'react'

export default function Projects() {
  const [filter, setFilter] = useState('全部')
  const [modal, setModal] = useState(null)

  const works = [
    {
      title: '旅游虚拟仿真大赛',
      cat: '旅游规划',
      year: '2025',
      desc: '运用专业知识进行旅游场景的虚拟规划与设计，从资源评估到动线规划全程参与，荣获院级二等奖。',
      tags: ['旅游规划', '仿真设计', '团队协作'],
      img: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&q=80',
    },
    {
      title: '正大杯市场调研分析大赛',
      cat: '调研分析',
      year: '2024',
      desc: '参加全国大学生市场调研分析大赛，完成问卷设计、数据采集、统计分析到报告撰写的全流程，获省级三等奖及校级多项荣誉。',
      tags: ['市场调研', '数据分析', '报告撰写'],
      img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
    },
    {
      title: '五柳书协社团运营',
      cat: '社团管理',
      year: '2023—25',
      desc: '作为社长策划并组织多场书法比赛与作品展览，管理社团成员分工，拓展社团影响力，促进校园文化交流与书法艺术传播。',
      tags: ['活动策划', '团队管理', '书法文化'],
      img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1200&q=80',
    },
    {
      title: '"水墨方山"书画创作',
      cat: '创意作品',
      year: '2024',
      desc: '参与"水墨方山，诗画生活"主题书画创作，将旅游文化元素融入艺术表达，获二、三等奖多项。',
      tags: ['书画创作', '文旅融合', '创意表达'],
      img: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=1200&q=80',
    },
  ]

  const cats = ['全部', ...new Set(works.map((w) => w.cat))]
  const filtered = filter === '全部' ? works : works.filter((w) => w.cat === filter)

  return (
    <section id="projects" className="projects">
      <div className="wrap">
        <div className="projects-head reveal">
          <span className="eyebrow">精选项目</span>
          <h2>代表作品</h2>
        </div>

        {/* Filter */}
        <div className="projects-filter reveal">
          {cats.map((c) => (
            <button
              key={c}
              className={`filter-btn ${filter === c ? 'is-active' : ''}`}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="works-grid reveal-stagger">
          {filtered.map((w, i) => (
            <article
              className="work-card"
              key={i}
              onClick={() => setModal(w)}
            >
              <div className="work-image">
                <img src={w.img} alt={w.title} loading="lazy" />
                <span className="work-cat">{w.cat}</span>
                <span className="work-year">{w.year}</span>
              </div>
              <div className="work-info">
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
                <div className="work-tags">
                  {w.tags.map((t, j) => (
                    <span key={j}>{t}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal */}
      {modal && (
        <div className="work-modal" onClick={() => setModal(null)}>
          <div className="work-modal-inner" onClick={(e) => e.stopPropagation()}>
            <button className="work-modal-close" onClick={() => setModal(null)} aria-label="关闭">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
            <div className="work-modal-image">
              <img src={modal.img} alt={modal.title} />
            </div>
            <div className="work-modal-content">
              <span className="eyebrow">{modal.cat} · {modal.year}</span>
              <h3>{modal.title}</h3>
              <p>{modal.desc}</p>
              <div className="work-tags">
                {modal.tags.map((t, j) => (
                  <span key={j}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
