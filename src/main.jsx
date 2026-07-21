import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const projects = [
  {
    id: '01',
    type: 'LANDSCAPE · DIGITAL TWIN',
    title: '数字山水 · 润泽云舍',
    subtitle: '四维云图织就智美乡居',
    className: 'project-village',
    content: 'competition',
  },
  {
    id: '02',
    type: 'URBAN RESEARCH · AI',
    title: '看见街道的情绪',
    subtitle: '城市街景感知与用户偏好量化研究',
    className: 'project-street',
    content: 'research',
  },
  {
    id: '03',
    type: 'PRODUCT DESIGN · APP',
    title: '小有人脉',
    subtitle: '青年互助与资源连接小程序',
    className: 'project-network',
    content: 'app',
  },
]

const outlooks = [
  ['01', '拥抱科技前沿', '希望进入一家顺应世界发展趋势、重视科技创新的企业，接触前沿技术与新的工作方式，不断拓展自身视野。'],
  ['02', '保持持续学习', '面对快速变化的行业环境，始终保持好奇心和学习能力，主动吸收新知识，不断提升专业素养与综合能力。'],
  ['03', '坚持踏实做事', '愿意从基础工作做起，以认真负责、尽职尽责的态度完成每一项任务，在实践中积累经验、解决问题。'],
  ['04', '创造长期价值', '希望通过稳定投入、持续思考和团队协作，为企业创造实际价值，并逐步成长为可靠、有判断力、能够承担责任的复合型人才。'],
]

const advantages = [
  ['综合能力较强', '兼具研究分析、文字表达、视觉审美、数据处理、项目协调和沟通交流能力，能够适应不同类型的任务。'],
  ['学习和迁移能力强', '面对陌生领域能够快速搜集资料、理解核心逻辑，并将已有方法迁移到新的工作场景中。'],
  ['具备研究能力', '善于提出问题、梳理文献、分析数据和总结规律，能够从大量复杂信息中提炼有价值的结论。'],
  ['具有独立思考能力', '不满足于完成表面任务，更关注事情背后的原因、逻辑和长期影响，能够形成自己的判断和观点。'],
  ['系统性思维突出', '习惯从整体结构出发理解问题，重视不同环节之间的联系，能够搭建框架、拆解任务并有序推进。'],
  ['有韧性和长期主义意识', '能够接受短期进展缓慢，理解真正的能力积累需要持续投入，愿意通过细水长流的方式不断提升自己。'],
  ['阅读积累丰富', '长期保持阅读习惯，关注历史、经济、社会、文化和科普等领域，知识面较广，理解和表达能力较强。'],
  ['执行力与项目推进能力较好', '不仅能够提出想法，也愿意落实具体工作，能够协调任务、跟进进度并推动项目形成实际成果。'],
  ['善于使用新工具解决问题', '熟练使用 ChatGPT、Codex 等人工智能工具，能够将 AI 应用于资料整理、文本分析、数据处理、代码修改和项目推进。'],
  ['审美与表达能力兼备', '接受过系统的设计训练，曾获得国家级设计竞赛二等奖，具备较好的视觉判断、版面表达和内容呈现能力。'],
  ['沟通能力和共情意识较强', '性格外向、待人真诚，能够与不同背景的人交流，在实地调研和团队合作中善于倾听、理解需求并协调关系。'],
]

const media = (filename) => `${import.meta.env.BASE_URL}media/${filename}`
const lightfallColors = ['#A6C8FF', '#5227FF', '#FF9FFC']

function Arrow({ diagonal = false }) {
  return <span className={diagonal ? 'arrow diagonal' : 'arrow'} aria-hidden="true">↗</span>
}

function SpecularButton({ children, className = '', href, onClick, ...props }) {
  const updateShine = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--shine-x', `${((event.clientX - bounds.left) / bounds.width) * 100}%`)
    event.currentTarget.style.setProperty('--shine-y', `${((event.clientY - bounds.top) / bounds.height) * 100}%`)
    event.currentTarget.style.setProperty('--shine-opacity', '1')
  }
  const clearShine = (event) => event.currentTarget.style.setProperty('--shine-opacity', '0')
  const sharedProps = { className: `specular-button ${className}`, onClick, onMouseMove: updateShine, onMouseLeave: clearShine, ...props }

  if (href) return <a href={href} {...sharedProps}><span className="specular-content">{children}</span></a>
  return <button type="button" {...sharedProps}><span className="specular-content">{children}</span></button>
}

function Grain() {
  return <div className="grain" aria-hidden="true" />
}

function HeroAtmosphere() {
  return <><div className="cloud-drift" aria-hidden="true"><span /><span /></div><div className="water-motion" aria-hidden="true"><span /><span /></div></>
}

function Lightfall({ colors = ['#A6C8FF', '#5227FF', '#FF9FFC'], speed = 0.5, streakCount = 2, glow = 1, density = 0.6, twinkle = 1, mouseInteraction = true, mouseStrength = 0.5, mouseRadius = 1, color1, color2, color3 }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d', { alpha: true })
    if (!canvas || !context) return undefined

    const palette = [color1, color2, color3, ...colors].filter(Boolean)
    const pointer = { x: 0.5, y: 0.42, active: false }
    let width = 0
    let height = 0
    let dpr = 1
    let visible = true
    let frameId = 0
    let lastTime = 0
    let streaks = []

    const createStreak = (index) => ({
      x: (index + 1) / (streakCount + 1),
      y: -0.16 - Math.random() * 0.34,
      length: 0.25 + Math.random() * 0.22,
      width: 0.55 + Math.random() * 0.65,
      drift: (Math.random() - 0.5) * 0.12,
      color: palette[index % palette.length],
      phase: Math.random() * Math.PI * 2,
    })

    const reset = () => { streaks = Array.from({ length: Math.max(2, Math.round(streakCount * density * 2)) }, (_, index) => createStreak(index)) }
    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = Math.max(1, Math.round(bounds.width))
      height = Math.max(1, Math.round(bounds.height))
      canvas.width = width * dpr
      canvas.height = height * dpr
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      reset()
    }

    const paint = (time) => {
      frameId = 0
      if (!visible) return
      const elapsed = Math.min(40, time - lastTime || 16)
      lastTime = time
      context.clearRect(0, 0, width, height)
      context.save()
      context.globalCompositeOperation = 'screen'
      streaks.forEach((streak, index) => {
        streak.y += elapsed * 0.000012 * Math.max(.2, speed)
        if (streak.y > 1.22) streaks[index] = createStreak(index)
        const active = streaks[index]
        const pullX = pointer.active ? (pointer.x - active.x) * 0.07 * mouseStrength * mouseRadius : 0
        const x = (active.x + Math.sin(time * 0.00022 + active.phase) * active.drift + pullX) * width
        const y = active.y * height
        const length = active.length * height
        const beamWidth = active.width * glow
        const alpha = 0.11 + Math.sin(time * 0.0012 + active.phase) * 0.035 * twinkle
        const gradient = context.createLinearGradient(x, y, x + beamWidth * 38, y + length)
        gradient.addColorStop(0, 'transparent')
        gradient.addColorStop(.38, `${active.color}${Math.round(Math.max(.08, alpha) * 255).toString(16).padStart(2, '0')}`)
        gradient.addColorStop(.5, `${active.color}${Math.round(Math.max(.12, alpha * 1.4) * 255).toString(16).padStart(2, '0')}`)
        gradient.addColorStop(1, 'transparent')
        context.fillStyle = gradient
        context.beginPath()
        context.moveTo(x - beamWidth, y)
        context.lineTo(x + beamWidth * 3, y)
        context.lineTo(x + beamWidth * 40, y + length)
        context.lineTo(x + beamWidth * 24, y + length)
        context.closePath()
        context.fill()
      })
      context.restore()
      frameId = window.requestAnimationFrame(paint)
    }

    const onPointerMove = (event) => {
      if (!mouseInteraction) return
      const bounds = canvas.getBoundingClientRect()
      pointer.x = (event.clientX - bounds.left) / bounds.width
      pointer.y = (event.clientY - bounds.top) / bounds.height
      pointer.active = true
    }
    const onPointerLeave = () => { pointer.active = false }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !frameId) frameId = window.requestAnimationFrame(paint)
    }, { threshold: 0.01 })

    resize()
    observer.observe(canvas)
    window.addEventListener('resize', resize, { passive: true })
    canvas.addEventListener('pointermove', onPointerMove, { passive: true })
    canvas.addEventListener('pointerleave', onPointerLeave, { passive: true })
    frameId = window.requestAnimationFrame(paint)
    return () => {
      window.cancelAnimationFrame(frameId)
      observer.disconnect()
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [colors, speed, streakCount, glow, density, twinkle, mouseInteraction, mouseStrength, mouseRadius, color1, color2, color3])

  return <canvas ref={canvasRef} className="lightfall" aria-hidden="true" />
}

function CompetitionPanels() {
  return (
    <>
      <div className="project-panel project-panel-cover">
        <span>01 / 02</span>
        <p>第三届中国研究生<br />“美丽中国”创新设计大赛</p>
        <strong>国家级<br />二等奖</strong>
      </div>
      <figure className="project-image-panel">
        <img src={media('competition/competition-board-01.webp')} alt="数字山水润泽云舍竞赛展板一" loading="lazy" decoding="async" />
        <figcaption>设计分析 · 总体平面 · 云舍村发展愿景</figcaption>
      </figure>
      <figure className="project-image-panel">
        <img src={media('competition/competition-board-02.webp')} alt="数字山水润泽云舍竞赛展板二" loading="lazy" decoding="async" />
        <figcaption>空间节点 · 数字赋能 · 智美乡居表达</figcaption>
      </figure>
    </>
  )
}

function ResearchPanels() {
  return (
    <>
      <div className="project-panel research-summary">
        <span>RESEARCH SNAPSHOT</span>
        <h3>基于街景感知的城市湿地感知价值量化研究</h3>
        <p>以苏州市姑苏区为例，沿“视觉刺激—主观感知—湿地感知价值”的 S–O–R 路径展开研究。</p>
        <div className="research-metrics"><b>12,050<small>采样点</small></b><b>96,400<small>原始街景</small></b><b>10,761<small>有效样本</small></b></div>
      </div>
      <figure className="project-image-panel research-figure">
        <img src={media('paper/image1.webp')} alt="论文研究区域与街景采样流程" loading="lazy" decoding="async" />
        <figcaption>研究区域、街景采样与图像预处理流程</figcaption>
      </figure>
      <figure className="project-image-panel research-figure compact">
        <img src={media('paper/image4.webp')} alt="街景语义分割与感知价值预测方法" loading="lazy" decoding="async" />
        <figcaption>SegFormer-B2 语义分割 + CLIP KNN 感知预测</figcaption>
      </figure>
      <figure className="project-image-panel research-figure">
        <img src={media('paper/image9.webp')} alt="SHAP街景要素影响分析" loading="lazy" decoding="async" />
        <figcaption>SHAP 解析：植被是最稳定的正向影响因子</figcaption>
      </figure>
    </>
  )
}

function PhoneFrame({ children, label }) {
  return <div className="phone-frame"><div className="phone-speaker" /><div className="phone-screen" aria-label={label}>{children}</div></div>
}

function AppPanels() {
  return (
    <>
      <div className="project-panel app-panel app-welcome">
        <span>WELCOME PAGE</span>
        <PhoneFrame label="小有人脉欢迎页">
          <div className="mini-welcome-art"><i>我想找人<br />请教</i><div className="mini-person one" /><div className="mini-person two" /><i>我刚好<br />懂一点</i></div>
          <h3>欢迎来到<br />小有人脉</h3><p>让附近懂行的人，帮你少走弯路</p>
          <button>登录 / 注册</button>
        </PhoneFrame>
      </div>
      <div className="project-panel app-panel app-home">
        <span>HOME FEED</span>
        <PhoneFrame label="小有人脉首页">
          <div className="mini-app-title"><b>杭州⌄</b><strong>小有人脉</strong></div>
          <div className="mini-search">⌕ 搜索自律、羽毛球、骑行</div>
          <div className="mini-banner"><b>找到懂的人</b><small>让经验、陪伴和小帮助更容易发生</small><em>同城互助　经验分享　安全沟通</em></div>
          <p className="mini-section-title">热门分类 <small>点一下快速筛选</small></p>
          <div className="mini-categories"><span>🏸<small>运动</small></span><span>📷<small>摄影</small></span><span>🎸<small>音乐</small></span><span>🌿<small>生活</small></span></div>
          <div className="mini-post"><i>需求</i><b>一起练习街头摄影</b><small>西湖区 · 3 人感兴趣</small></div>
          <div className="mini-tabbar"><span>⌂<small>首页</small></span><span>◌<small>信息</small></span><span>＋<small>发布</small></span><span>◷<small>进度</small></span><span>◉<small>我的</small></span></div>
        </PhoneFrame>
      </div>
      <div className="project-panel app-panel app-flow">
        <span>PUBLISH & PROGRESS</span>
        <PhoneFrame label="小有人脉发布与进度页面">
          <h3 className="mini-page-title">你想发布什么？</h3>
          <div className="mini-option"><b>🙋</b><p><strong>我需要帮助</strong><small>发布一个需求，寻找合适的人</small></p></div>
          <div className="mini-option"><b>💡</b><p><strong>我有经验可以分享</strong><small>展示自己的经验，帮助别人入门</small></p></div>
          <div className="mini-progress"><b>帮助进度</b><small>所有接取的帮助、发出的求助都在这里</small><i><em>已匹配</em><em>沟通中</em><em>已完成</em></i></div>
        </PhoneFrame>
      </div>
    </>
  )
}

function ProjectPanels({ type }) {
  if (type === 'competition') return <CompetitionPanels />
  if (type === 'research') return <ResearchPanels />
  return <AppPanels />
}

function AdvantageMarquee({ items, reverse = false, index }) {
  const repeated = Array.from({ length: 4 }, () => items).flat()
  return (
    <div className={`advantage-marquee${reverse ? ' reverse' : ''}`}>
      <div className="advantage-track">
        {repeated.map(([title, detail], itemIndex) => (
          <article className="advantage-pill" key={`${title}-${itemIndex}`}>
            <span>{String((itemIndex % items.length) + 1).padStart(2, '0')}</span>
            <div><h2>{title}</h2><p>{detail}</p></div>
            <i>{index + 1}</i>
          </article>
        ))}
      </div>
    </div>
  )
}

function AdvantageSection() {
  const rows = [advantages.slice(0, 4), advantages.slice(4, 8), advantages.slice(8)]
  return (
    <section className="advantage-page motion-section" id="strengths">
      <Grain />
      <section className="advantage-intro shell">
        <p className="advantage-kicker">01 &nbsp; PERSONAL ADVANTAGES</p>
        <div><p className="advantage-overline">MY WORKING CHARACTER</p><h1>能力不止于<br /><i>完成任务。</i></h1></div>
        <p className="advantage-lead">在研究、设计和项目实践中，持续将理解力、执行力与长期主义沉淀为可靠的工作方法。</p>
      </section>
      <section className="advantage-streams" aria-label="个人优势弹幕">
        {rows.map((row, index) => <AdvantageMarquee key={index} items={row} index={index} reverse={index % 2 === 1} />)}
      </section>
      <div className="advantage-footer shell"><span>11 ADVANTAGES / ONE DIRECTION</span><a href="#future">查看个人展望 <Arrow diagonal /></a></div>
    </section>
  )
}

function App() {
  const [isNavPinned, setIsNavPinned] = useState(false)

  useEffect(() => {
    let frameId = 0
    const updateNav = () => {
      frameId = 0
      const shouldPin = window.scrollY >= window.innerHeight * 0.72
      setIsNavPinned((current) => current === shouldPin ? current : shouldPin)
    }
    const onScroll = () => {
      if (!frameId) frameId = window.requestAnimationFrame(updateNav)
    }
    updateNav()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    const hero = document.querySelector('.hero')
    const sections = [...document.querySelectorAll('.motion-section')]
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    root.classList.add('motion-ready')

    if (reducedMotion) {
      hero?.classList.add('is-opening')
      sections.forEach((section) => section.classList.add('is-revealed'))
      return () => root.classList.remove('motion-ready')
    }

    const openingFrame = window.requestAnimationFrame(() => hero?.classList.add('is-opening'))
    const heroObserver = new IntersectionObserver(([entry]) => {
      hero?.classList.toggle('is-in-view', entry.isIntersecting)
    }, { threshold: 0.01 })
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-revealed')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.16, rootMargin: '0px 0px -8% 0px' })

    sections.forEach((section) => observer.observe(section))
    if (hero) heroObserver.observe(hero)
    return () => {
      window.cancelAnimationFrame(openingFrame)
      observer.disconnect()
      heroObserver.disconnect()
      root.classList.remove('motion-ready')
    }
  }, [])

  return (
    <main>
      <section className="hero" id="top">
        <img className="hero-video" src={media('hero-shanshui-lake-v2.webp')} alt="群山环抱的湖泊景观" fetchPriority="high" decoding="async" />
        <div className="hero-overlay" />
        <HeroAtmosphere />
        <Lightfall
          colors={lightfallColors}
          backgroundColor="#06B6D4"
          speed={0.5}
          streakCount={2}
          streakWidth={1}
          streakLength={1}
          glow={1}
          density={0.6}
          twinkle={1}
          zoom={3}
          backgroundGlow={0.5}
          opacity={1}
          mouseInteraction
          mouseStrength={0.5}
          mouseRadius={1}
          color1="#A6C8FF"
          color2="#10B981"
          color3="#06B6D4"
        />
        <Grain />
        <nav className={`nav shell${isNavPinned ? ' is-pinned' : ''}`}>
          <a className="brand" href="#top"><span className="brand-mark">LZ</span><span className="brand-name">LIN ZIYANG</span></a>
          <div className="nav-links">
            <a href="#about">个人简介</a>
            <a href="#strengths">个人优势</a>
            <a href="#projects">项目经历</a>
            <a href="#future">个人展望</a>
          </div>
          <SpecularButton className="nav-contact" href="mailto:2368698357@qq.com">联系我 <Arrow /></SpecularButton>
        </nav>
        <div className="hero-content shell">
          <p className="eyebrow">风景园林设计 × 空间感知研究</p>
          <h1><span>让空间</span><i>被感知。</i></h1>
          <p className="hero-description">以景观、数据与数字工具，探索自然、人群与城市之间<br />更具感知力的连接方式。</p>
          <div className="hero-chips" aria-label="个人能力标签">
              <div className="metric-award"><strong>国家级</strong><span>设计研究奖项</span></div>
            <div><strong>1,000<span>+</span></strong><span>用户感知<br />评价记录</span></div>
              <div><strong>1万<span>+</span></strong><span>街景样本<br />评分研究</span></div>
          </div>
          <div className="hero-bottom">
            <p>LANDSCAPE ARCHITECTURE<br />RESEARCH · DIGITAL EXPRESSION</p>
            <SpecularButton href="#projects" className="round-link"><span>SCROLL<br />TO VIEW</span><Arrow diagonal /></SpecularButton>
          </div>
        </div>
        <div className="hero-index">01 <span>/</span> 05</div>
      </section>

      <section className="intro section shell motion-section" id="about">
        <div className="intro-watermark motion-heading" aria-hidden="true">ABOUT<br />ME</div>
        <div className="section-kicker motion-kicker"><span>01</span> PROFILE</div>
        <div className="intro-grid">
          <div className="profile-visual motion-card">
            <img className="motion-media" src={media('lin-ziyang-portrait.webp')} alt="林子旸" loading="lazy" decoding="async" />
            <div className="portrait-overlay" />
            <p className="portrait-caption">LIN<br />ZIYANG</p>
            <div className="portrait-tag">LANDSCAPE<br />DESIGNER</div>
          </div>
          <div className="intro-copy motion-card">
            <div>
              <p className="about-label">ABOUT LIN ZIYANG</p>
              <p className="intro-lead">Hi, I am <span>林子旸</span>!</p>
              <p className="intro-text">具备较强的资料整理、沟通协作和项目执行能力，曾获国家级设计竞赛二等奖，并熟练使用 ChatGPT、Codex 等 AI 工具辅助工作，制作了微信小程序 - 小有人脉。</p>
            </div>
            <div className="profile-board">
              <div><b>设计定位</b><span>风景园林 × 数字化表达</span></div>
              <div><b>工作方式</b><span>资料整理 × 协作执行 × AI 辅助</span></div>
              <div><b>项目实践</b><span>乡村空间营造与小程序产品设计</span></div>
              <div><b>核心工具</b><span>ChatGPT · Codex · PS · CAD</span></div>
            </div>
            <div className="about-numbers">
              <div><strong>01</strong><span>国家级<br />设计竞赛二等奖</span></div>
              <div><strong>AI</strong><span>ChatGPT · Codex<br />辅助工作流</span></div>
              <div><strong>APP</strong><span>小有人脉<br />微信小程序</span></div>
            </div>
          </div>
        </div>
      </section>

      <AdvantageSection />

      <section className="projects section motion-section" id="projects">
        <div className="shell projects-heading">
          <div className="section-kicker motion-kicker"><span>02</span> SELECTED WORK</div>
          <p>以研究驱动表达，<br />让创意回应真实。</p>
        </div>
        <div className="project-list shell">
          {projects.map((project, index) => (
            <article className={`project-card motion-card ${project.className}`} key={project.id} style={{ '--motion-delay': `${index * 0.14}s` }}>
              <div className="project-art motion-media" />
              <div className="project-shade" />
              <div className="project-scroll" tabIndex="0" aria-label={`${project.title} 项目展板滚动区域`}>
                <ProjectPanels type={project.content} />
              </div>
              <div className="project-top"><span>{project.type}</span><span>{project.id} / 03</span></div>
              <div className="project-info"><h2>{project.title}</h2><p>{project.subtitle}</p></div>
              <SpecularButton className="project-open" aria-label={`查看 ${project.title}`}><Arrow diagonal /></SpecularButton>
              {index === 0 && <div className="award">NATIONAL<br />SECOND PRIZE</div>}
            </article>
          ))}
        </div>
      </section>

      <section className="strengths section shell motion-section" id="future">
        <div className="strengths-heading">
          <div className="section-kicker motion-kicker"><span>03</span> FUTURE OUTLOOK</div>
          <h2>个人展望：<br /><span>立足前沿，踏实成长。</span></h2>
        </div>
        <p className="future-lead">我希望未来能够进入一家顺应世界发展趋势、重视科技创新与长期价值的企业，在快速变化的行业环境中持续学习、开阔视野，并将个人能力投入真实的项目与业务实践。我期待与优秀的人共同工作，接触前沿技术和新的工作方式，同时始终保持认真负责、脚踏实地的态度，从基础任务做起，尽职尽责完成每一项工作。我相信真正的成长来源于长期积累，希望通过持续学习、主动思考和稳定执行，在为团队创造实际价值的同时，逐步成长为一名可靠、有判断力且能够承担责任的复合型人才。</p>
        <div className="strength-grid">
          {outlooks.map(([number, title, detail]) => (
            <article className="strength-card motion-card" key={number} style={{ '--motion-delay': `${Number(number) * 0.1}s` }}>
              <span className="strength-number">{number}</span>
              <div className="strength-symbol">✦</div>
              <h3>{title}</h3>
              <p>{detail}</p>
              <Arrow diagonal />
            </article>
          ))}
        </div>
      </section>

      <section className="contact motion-section" id="contact">
        <Grain />
        <div className="contact-radiance" />
        <div className="shell contact-inner">
          <div className="section-kicker motion-kicker"><span>04</span> CONTACT</div>
          <p className="contact-pre">期待与您并肩前行</p>
          <a className="contact-email" href="mailto:2368698357@qq.com">如果您正在寻找一位学习能力强、执行踏实、善于研究与沟通，并能够熟练运用 AI 工具解决实际问题的年轻人，我愿意以认真负责的态度加入团队，从每一项具体工作做起，用持续投入和实际成果证明自己的价值。</a>
          <div className="contact-bottom motion-card">
            <div><p>EMAIL</p><a href="mailto:2368698357@qq.com">2368698357@qq.com</a></div>
            <div><p>PHONE</p><a href="tel:13357205112">133 5720 5112</a></div>
            <div><p>LOCATION</p><span>CHANGSHA, CHINA</span></div>
            <a className="back-top" href="#top">BACK TO TOP ↑</a>
          </div>
        </div>
      </section>
    </main>
  )
}

if (window.location.pathname.toLowerCase().endsWith('strengths.html')) {
  window.location.replace(window.location.href.replace(/strengths\.html(?:#.*)?$/i, 'index.html#strengths'))
} else {
  createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
}
