export default function About() {
  const stats = [
    { num: '3', label: '校园领导职务', sub: '班长 · 社长 · 部长' },
    { num: '15+', label: '荣誉与奖项', sub: '省级 · 校级 · 院级' },
    { num: '6', label: '专业资格证书', sub: '会展 · 心理 · 语言' },
    { num: '4年', label: '专业学习', sub: '旅游管理本科' },
  ]

  const skills = ['旅游策划', '活动组织', '书法', '会展设计', '心理咨询', '四六级']

  return (
    <section id="about" className="about">
      <div className="wrap">
        <div className="about-head reveal">
          <span className="eyebrow">关于我</span>
          <h2>个人经历</h2>
        </div>

        <div className="about-grid">
          {/* Left — Profile card */}
          <aside className="about-aside reveal-stagger">
            <div className="about-card">
              <div className="about-avatar">R</div>
              <h3 className="about-name">R.rocky</h3>
              <p className="about-role">旅游管理 · 南京晓庄学院</p>
              <div className="about-status">
                <span className="about-status-dot" />
                可联系合作
              </div>
            </div>

            <div className="about-info">
              {[
                { k: '专业', v: '旅游管理' },
                { k: '院校', v: '南京晓庄学院' },
                { k: '所在地', v: '江苏 · 南京' },
                { k: '方向', v: '文旅策划' },
              ].map((r) => (
                <div className="about-info-row" key={r.k}>
                  <span className="about-info-key">{r.k}</span>
                  <span className="about-info-val">{r.v}</span>
                </div>
              ))}
            </div>

            <div className="about-tags">
              {skills.map((t) => (
                <span className="about-tag" key={t}>{t}</span>
              ))}
            </div>
          </aside>

          {/* Right — Bio & Stats */}
          <div className="about-main reveal-stagger">
            <div className="about-bio">
              <p>
                就读于<strong>南京晓庄学院旅游与社会管理学院</strong>旅游管理专业，
                系统学习了旅游规划与开发、旅游市场营销、旅游经济学、旅游电子商务等核心课程，
                建立了完整的文化旅游知识体系。
              </p>
              <p>
                在校期间同时担任<strong>班长、五柳书协社团社长、院级办公室部部长</strong>三个核心职务，
                积累了丰富的活动策划、团队管理与跨部门协作经验。
                持有会展高级设计师、心理咨询师三级、大学英语四六级等多项专业资格证书，
                注重全面发展与跨界融合。
              </p>
            </div>

            <div className="about-stats">
              {stats.map((s) => (
                <div className="about-stat" key={s.label}>
                  <div className="about-stat-num">{s.num}</div>
                  <div className="about-stat-label">{s.label}</div>
                  <div className="about-stat-sub">{s.sub}</div>
                </div>
              ))}
            </div>

            <div className="about-timeline">
              <span className="eyebrow">校园经历</span>
              <div className="about-timeline-list">
                {[
                  { role: '班长', tag: '班级管理', desc: '负责班级日常管理，组织班会、团建等活动，协调同学关系，提升团队协作氛围与凝聚力。' },
                  { role: '五柳书协社团社长', tag: '社团运营', desc: '策划并组织书法比赛、作品展览等社团活动，管理成员分工，拓展社团影响力，促进校园文化交流。' },
                  { role: '院级办公室部部长', tag: '行政统筹', desc: '统筹部门工作，协调院内活动安排与文件整理，负责跨部门沟通协作，提升行政统筹能力。' },
                ].map((t, i) => (
                  <div className="about-timeline-item" key={i}>
                    <div className="about-timeline-idx">0{i + 1}</div>
                    <div className="about-timeline-body">
                      <div className="about-timeline-row">
                        <h4>{t.role}</h4>
                        <span className="about-timeline-tag">{t.tag}</span>
                      </div>
                      <p>{t.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
