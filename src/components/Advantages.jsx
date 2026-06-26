export default function Advantages() {
  const edges = [
    { num: '01', title: '活动策划与执行', desc: '多次主导班级、社团及院级活动，从方案设计、人员分工到现场执行，具备全流程项目管理能力。能在有限资源下高效产出高质量成果。' },
    { num: '02', title: '团队管理与领导力', desc: '同时担任班长、社长、部长三个核心职务，擅长沟通协调、人员调度与冲突解决，能让团队发挥最大效能。' },
    { num: '03', title: '旅游管理专业能力', desc: '系统学习旅游规划与开发、市场营销、经济学等课程，构建了完整的文化旅游理论与实践框架，能独立完成旅游项目策划。' },
    { num: '04', title: '跨领域综合素养', desc: '拥有会展高级设计师、心理咨询师三级、书法艺术等多项资质，善于将不同领域的方法论融会贯通，带来更全面的解决方案。' },
  ]

  return (
    <section id="advantages" className="advantages">
      <div className="wrap">
        <div className="advantages-head reveal">
          <span className="eyebrow">个人优势</span>
          <h2>核心竞争力</h2>
        </div>

        <div className="edge-grid reveal-stagger">
          {edges.map((e, i) => (
            <div className="edge-card" key={i} data-num={e.num}>
              <span className="edge-num">{e.num}</span>
              <h3>{e.title}</h3>
              <p>{e.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
