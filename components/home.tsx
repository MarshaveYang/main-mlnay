'use client'
import { useEffect, useRef, useState } from 'react'
import useSWR from 'swr'
import {
  ArrowRight, ArrowUpRight, BookOpen, ChevronRight, Flag, Layers, Moon, Mountain, Route, Sun, Wrench,
} from 'lucide-react'
import {
  blog, camp1Baselines, camp1Note, camp2Baselines, camp2Note, camp3Baselines, camp3Note, camp4Baselines, camp4Note,
  fallbackBaselines, fallbackNotes, loadLatestArticles, vps, x,
} from '@/lib/catalog'

function Out({ href, children, className, sponsored }: { href: string; children: React.ReactNode; className?: string; sponsored?: boolean }) {
  return <a href={href} className={className} target="_blank" rel={sponsored ? 'sponsored noopener noreferrer' : 'noopener noreferrer'}>{children}</a>
}

/* ---------- 主题切换 ---------- */
function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
  }, [])
  const pick = (t: 'light' | 'dark') => {
    setTheme(t)
    document.documentElement.dataset.theme = t
    try { localStorage.setItem('mlnay-theme', t) } catch {}
  }
  return (
    <div className="theme-toggle" role="group" aria-label="白天 / 黑夜">
      <button type="button" aria-label="白天" aria-pressed={theme === 'light'} onClick={() => pick('light')} style={{ all: 'unset', cursor: 'pointer' }}>
        <i className={theme === 'light' ? 'on' : ''}><Sun /></i>
      </button>
      <button type="button" aria-label="黑夜" aria-pressed={theme === 'dark'} onClick={() => pick('dark')} style={{ all: 'unset', cursor: 'pointer' }}>
        <i className={theme === 'dark' ? 'on' : ''}><Moon /></i>
      </button>
    </div>
  )
}

/* ---------- 首屏宣传片 ---------- */
function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!v.src) v.src = '/promo.mp4'
        v.play().catch(() => {})
      } else {
        v.pause()
      }
    }, { threshold: 0.2 })
    io.observe(v)
    return () => io.disconnect()
  }, [])
  if (failed) {
    return <img className="hero-img" src="/window.jpg" width="900" height="534"
      alt="星光下的雪山主峰与层层森林，像从营地的方窗向外望去" fetchPriority="high" />
  }
  return (
    <video ref={ref} className="hero-img" width="960" height="540"
      poster="/promo-poster.jpg" muted loop playsInline preload="none"
      aria-label="登机牌盖章没来呢，人还没来，准备先到。先爬山，再出海"
      onError={() => setFailed(true)} />
  )
}

/* ---------- 卡片文字 ---------- */
type CardProps = {
  label?: string; title: string; desc: string; href?: string
  status?: { text: string; out?: boolean }
  metaLeft?: React.ReactNode; go?: string; dim?: boolean; sponsored?: boolean
}
function TextCard({ label, title, desc, href, status, metaLeft, go, dim, sponsored }: CardProps) {
  const body = <>
    {(label || status) && (
      <div className="label">
        <span>{label}</span>
        {status && <span className={status.out ? 'status out' : 'status'}><i />{status.text}</span>}
      </div>
    )}
    <h3>{title}</h3>
    <p className="desc">{desc}</p>
    {(metaLeft || go) && (
      <div className="meta">
        <span>{metaLeft}</span>
        {go && <span className="go">{go}<ArrowUpRight /></span>}
      </div>
    )}
  </>
  const cls = ['card', dim && 'dim', !label && !metaLeft && !go && 'compact'].filter(Boolean).join(' ')
  return href
    ? <Out href={href} className={cls} sponsored={sponsored}>{body}</Out>
    : <article className={cls}>{body}</article>
}

/* ---------- 文章行 ---------- */
function ArticleRow({ tag, title, sub, href }: { tag: string; title: string; sub: string; href?: string }) {
  const body = <>
    <span className="tag">{tag}</span>
    <span className="t">{title}<small>{sub}</small></span>
    {href && <ChevronRight />}
  </>
  return <li>{href ? <Out href={href} className="row">{body}</Out> : <div className="row dim">{body}</div>}</li>
}
const PendingRow = ({ tag, title }: { tag: string; title: string }) =>
  <ArticleRow tag={tag} title={title} sub="没来呢" />

/* ---------- 行式推荐：左名称+说明，右浅色按钮（外部/推荐链接） ---------- */
function BrandRow({ name, desc, href, sponsored }: { name: string; desc: string; href: string; sponsored?: boolean }) {
  return (
    <div className="brand-row">
      <div className="brand-main">
        <h3>{name}</h3>
        <p className="desc">{desc}</p>
      </div>
      <Out href={href} className="btn light" sponsored={sponsored}>去官网<ArrowUpRight /></Out>
    </div>
  )
}


/* ---------- FAQ：各营地配套行后折叠展开 ---------- */
const faqs: Record<string, [string, string][]> = {
  camp1: [
    ['为什么不用现成的机场或 VPN，要自己搭服务器？', '机场和 VPN 不够稳，出海要有自己的服务器。选型理由见手记 02《为什么我只推荐这三款 VPS》。'],
    ['新手选 VPS 先看什么？', '先看线路和机房，再看配置：电信、联通、移动三网都要照顾到，配置别低于 2 核 2G。步骤见基线《新手怎么选 VPS：5 步选到合适的三网优化线路套餐》。'],
    ['CN2 GIA、9929、CMIN2 是什么意思？', '是三家运营商的优化线路标记，分别对应电信、联通、移动。怎么读见基线《三网线路 CN2 GIA / 9929 / CMIN2 怎么看》。'],
    ['看中的套餐没货怎么办？', '热门套餐经常缺货，先用本站的 VPS 库存监控盯着，补货再下单；下单前必查项见基线《抢补货避坑清单：热门 VPS 缺货时，下单前必查的 8 件事》。'],
    ['主站写的价格准吗？', '价格和库存变化快。库存监控每 30 分钟检查一次，页面显示最近一次成功检查的结果；库存、续费价与最终费用以商家结算页为准。'],
  ],
  camp2: [
    ['X 工具收费吗？要登录吗？', '免费、无需登录，慕岚奈自己也在用。入口在 x.mlnay.com。'],
    ['工具能做什么？', '视频下载、蓝V海报、图片水印、AI 改写、账号速览、限流检查，后续还会加。'],
    ['AI 改写为什么有次数限制？', '用的是免费额度，限次是为了让更多人能用；额度用完可以复制提示词去别处改。'],
  ],
  camp3: [
    ['ENC 和 Club SIM 怎么选？', 'ENC 是美国实体卡，适合美国方向和 Wi-Fi Calling；Club SIM 是香港保号，年费低，适合亚洲方向。亲身对比见手记 03《出海三件套之二：境外手机号》。'],
    ['ENC 激活有什么坑？', '激活邮编决定税率，激活后改不了；Wi-Fi Calling 要账户侧和手机侧都打开。完整核查清单见基线《ENC 购买、激活与 Wi-Fi Calling：操作核查清单》：https://blog.mlnay.com/blog/enc-activation-wifi-calling'],
    ['链接含推荐吗？', 'ENC 含推荐链接，通过链接购买本站可能获得佣金，价格以商家结算页为准；Club SIM 是官网直达，没有推荐链接。'],
  ],
  camp4: [
    ['为什么银行卡排在手机卡后面？', '有了境外手机号，才方便申请和验证海外的银行卡，所以路线是先手机卡、再银行卡。'],
    ['现在推荐哪家？', '目前只放汇丰香港账户的官网入口；亲测经历见手记 04《出海三件套之三：境外银行卡》：https://blog.mlnay.com/blog/overseas-bank-card。配套基线：汇丰香港开户、一地 Premier 全球 Premier、汇丰环球转账、ZA Bank 开户全流程，见上方配套行。'],
  ],
  camp5: [
    ['这一站为什么是「没来呢」？', '这一站还没建好，先把前面四站搭起来。这里只记录慕岚奈自己的过程，不做身份办理教学。'],
  ],
  site: [
    ['这个站收费吗？要注册吗？', '免费、无需登录。开源工具免费，规则从零搭建，安全帽请自备。'],
    ['手记和基线文档有什么区别？', '实战手记是真人亲测，可以推荐商家和产品；基线文档由 Muse 按公开资料整理，客观口径，不含个人推荐。'],
    ['为什么路线是服务器 → X 平台 → 手机卡 → 银行卡？', '先有自己的服务器联通海外，再去 X 获取全球信息，然后用境外手机号和境外真实产生联系，最后申请银行卡。顺序是慕岚奈的方法论，不必照抄。'],
  ],
}
function Faq({ items }: { items: [string, string][] }) {
  return (
    <div className="faq">
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  )
}
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: Object.values(faqs).flat().map(([q, a]) => ({
    '@type': 'Question', name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

/* ---------- 营地骨架 ---------- */
function Camp({ id, no, alt, name, reason, children }: {
  id: string; no: string; alt: string; name: string; reason: string; children: React.ReactNode
}) {
  return (
    <section className="block" id={id} data-alt={alt} data-name={`${no}营地`}>
      <p className="kicker">{no}营地 · 海拔 {Number(alt).toLocaleString()} 米</p>
      <h2 className="camp-title"><span className="climb-dot" aria-hidden="true" />{name}</h2>
      <p className="reason">{reason}</p>
      {children}
    </section>
  )
}

/* ---------- 一号营地 VPS 数据 ---------- */
type Plan = { providerCN: string; planName: string; locationCN: string; priceOriginal: string; priceMonthlyCNY: number; affiliateLink: string; inStock: boolean | null; cpu?: number; ram?: string; checkedAt?: string }
type Feed = { plans: Plan[]; checked: string | null }
const picks: [string, string][] = [['搬瓦工', 'E-Commerce VPS · 3C/2G/40G'], ['DMIT', 'LAX.AS3.Pro.Pocket'], ['V.PS', 'San Jose Essential']]
// 兜底快照：2026-12-28 对照库存监控 feed 核实，三款原始价与折合人民币未变
const fallback: Feed = {
  checked: '2026-12-28',
  plans: ([
    ['搬瓦工', 'E-Commerce VPS · 3C/2G/40G', '多机房', '$89.99/季', 200.1, 'https://bwh81.net/aff.php?aff=85847&pid=88', 3, '2G'],
    ['DMIT', 'LAX.AS3.Pro.Pocket', '美国-洛杉矶', '$17.90/月', 119.4, 'https://www.dmit.io/aff.php?aff=30071&pid=254', 2, '2G'],
    ['V.PS', 'San Jose Essential', '美国-圣何塞', '€9.95/月', 71.6, 'https://aff.af/8TLR', 2, '2G'],
  ] as const).map(([p, n, l, o, v, a, cpu, ram]) => ({
    providerCN: p, planName: n, locationCN: l, priceOriginal: o,
    priceMonthlyCNY: v, affiliateLink: a, inStock: null, cpu, ram,
  })),
}
async function load(url: string): Promise<Feed> {
  const r = await fetch(url, { signal: AbortSignal.timeout(10000) })
  if (!r.ok) throw Error()
  const { plans, updatedAt } = await r.json()
  if (!Array.isArray(plans)) throw Error()
  const valid = plans.filter((p: Plan) =>
    typeof p?.providerCN === 'string' && typeof p.planName === 'string' &&
    typeof p.locationCN === 'string' && typeof p.priceOriginal === 'string' &&
    Number.isFinite(p.priceMonthlyCNY) && /^https:\/\//i.test(p.affiliateLink))
    .map((p: Plan) => ({ ...p, inStock: typeof p.inStock === 'boolean' ? p.inStock : null }))
  const checked = [updatedAt, ...valid.map(p => p.checkedAt)]
    .find(t => typeof t === 'string' && !Number.isNaN(Date.parse(t))) ?? null
  return { plans: valid, checked }
}

function ServerCamp() {
  const { data, error } = useSWR('https://mlnay-vps-monitor.marshaveyang.workers.dev/api/vps', load, { refreshInterval: 1800000 })
  const feed = data ?? fallback
  // 二次刷新失败时 SWR 保留旧 data 并置 error：旧库存只能标历史状态，
  // 明确提示更新失败并保留上次成功检查的真实时间；恢复成功后 error 清除，警告自动撤销。
  const stale = !!data && !!error
  const checkedText = data?.checked
    ? new Date(data.checked).toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai', hour12: false, month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })
    : null
  const stockNote = data
    ? stale
      ? `更新失败，以下为上次结果${checkedText ? `（最近检查 ${checkedText}）` : ''}；库存、续费价与最终费用以商家结算页为准。`
      : `每 30 分钟检查一次${checkedText ? `，最近检查 ${checkedText}` : ''}；库存、续费价与最终费用以商家结算页为准。`
    : `${error ? '库存未知' : '查询中'}，价格为 ${fallback.checked} 快照；库存、续费价与最终费用以商家结算页为准。`
  const selected = picks.flatMap(([provider, name]) =>
    feed.plans.find(p => p.providerCN === provider && p.planName === name) ?? [])
  return (
    <Camp id="camp1" no="一号" alt="1000" name="服务器" reason="机场和 VPN 不够稳，出海要有自己的服务器。">
      <div className="cards trio">
        {selected.map(p => (
          <TextCard key={p.providerCN}
            label={`服务器 · ${p.providerCN}`}
            title={p.planName}
            desc={p.cpu && p.ram ? `${p.locationCN} · ${p.cpu}C/${p.ram}` : p.locationCN}
            href={p.affiliateLink}
            sponsored
            status={{ text: data ? (p.inStock === null ? '库存未知' : `${stale ? '历史' : ''}${p.inStock ? '有货' : '缺货'}`) : error ? '库存未知' : '查询中', out: !!data && p.inStock === false }}
            dim={!!data && p.inStock === false}
            metaLeft={<><span className="price num">{p.priceOriginal}</span> 约 ¥{Math.round(p.priceMonthlyCNY)}/月</>}
            go={`去 ${p.providerCN} 官网`} />
        ))}
      </div>
      <p className="fine">{stockNote}</p>
      <p className="fine">含推荐链接，通过链接购买本站可能获得佣金，价格以商家结算页为准。</p>
      <Out href={vps} className="btn primary">监控 VPS 库存<ArrowRight /></Out>
      <p className="btn-note">热门套餐经常缺货，慕岚奈做了库存监控。</p>
      <ul className="rows">
        <ArticleRow tag="配套手记" title={camp1Note.title} sub="YANG" href={camp1Note.href} />
        {camp1Baselines.map(a => (
          <ArticleRow key={a.href} tag="配套基线" title={a.title} sub="Muse" href={a.href} />
        ))}
      </ul>
      <Faq items={faqs.camp1} />
    </Camp>
  )
}

/* ---------- 路线 / 底栏 ---------- */
const stations = [
  { label: '大本营', href: '#basecamp', alt: 500 },
  { label: '一号营地', href: '#camp1', alt: 1000 },
  { label: '二号营地', href: '#camp2', alt: 1500 },
  { label: '三号营地', href: '#camp3', alt: 2000 },
  { label: '四号营地', href: '#camp4', alt: 2500 },
  { label: '五号营地', href: '#camp5', alt: 3000 },
  { label: '海外目标', href: '#about', alt: 3500 },
]
const tabs = [
  { label: '路线', href: '#route', icon: Route, match: ['route'] },
  { label: '知识库', href: '#basecamp', icon: BookOpen, match: ['basecamp'] },
  { label: '脚手架', href: '#scaffold', icon: Layers, match: ['camp1', 'camp2', 'camp3', 'camp4', 'camp5'] },
  { label: '关于', href: '#about', icon: Flag, match: ['about'] },
]

function BottomBar() {
  const [active, setActive] = useState('route')
  const [readout, setReadout] = useState('海拔 0 m · 大本营')
  useEffect(() => {
    const ids = ['route', 'basecamp', 'camp1', 'camp2', 'camp3', 'camp4', 'camp5', 'about']
    const alts: Record<string, number> = { route: 0, basecamp: 500, camp1: 1000, camp2: 1500, camp3: 2000, camp4: 2500, camp5: 3000, about: 3500 }
    const names: Record<string, string> = { route: '大本营', basecamp: '大本营', camp1: '一号营地', camp2: '二号营地', camp3: '三号营地', camp4: '四号营地', camp5: '五号营地', about: '海外目标' }
    const onScroll = () => {
      const probe = window.scrollY + window.innerHeight * 0.4
      let current = 'route'
      const tops = ids.map(id => {
        const el = document.getElementById(id)
        return { id, top: el ? el.offsetTop : Infinity }
      })
      for (let i = 0; i < tops.length; i++) {
        if (probe >= tops[i].top) current = tops[i].id
      }
      setActive(current)
      // 海拔在相邻站点间连续插值，与站点刻度同源
      const idx = tops.findIndex(t => t.id === current)
      const cur = tops[idx], next = tops[idx + 1]
      let alt = alts[current]
      if (next && next.top > cur.top) {
        const ratio = Math.min(1, Math.max(0, (probe - cur.top) / (next.top - cur.top)))
        alt = Math.round(alts[current] + (alts[next.id] - alts[current]) * ratio)
      }
      setReadout(`海拔 ${alt.toLocaleString()} m · ${names[current]}`)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [])
  return (
    <nav className="bottombar" aria-label="底栏导航">
      <p className="altitude num">{readout}</p>
      <div className="tabs">
        {tabs.map(t => {
          const on = t.match.includes(active)
          const Icon = t.icon
          return (
            <a key={t.label} href={t.href} className={on ? 'on' : ''} aria-current={on ? 'true' : undefined}>
              <Icon />{t.label}
            </a>
          )
        })}
      </div>
    </nav>
  )
}

/* ---------- 页面 ---------- */
export default function Home() {
  const { data } = useSWR('blog-latest-articles', loadLatestArticles, {
    fallbackData: { notes: fallbackNotes, baselines: fallbackBaselines },
    refreshInterval: 1800000,
  })
  const latest = data ?? { notes: fallbackNotes, baselines: fallbackBaselines }
  useEffect(() => {
    const dots = Array.from(document.querySelectorAll('.climb-dot'))
    const onScroll = () => {
      const probe = window.innerHeight * 0.4
      dots.forEach(d => d.classList.toggle('reached', d.getBoundingClientRect().top <= probe))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [])
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <header className="topbar">
        <div className="wrap topbar-in">
          <a href="#top" className="brand">
            <img src="/logo-mark.png" width="28" height="28" alt="" />
            <b>mlnay</b><span>· 慕岚奈</span>
          </a>
          <ThemeToggle />
        </div>
      </header>

      <main className="wrap climb">
        <section className="hero" id="top">
          <HeroVideo />
          <h1>别人出海先订机票，<br /><em>我先搭脚手架。</em></h1>
          <p className="sub">免费的出海知识库与脚手架，无需登录。</p>
          <a href="#camp1" className="btn primary">从一号营地开始<ArrowRight /></a>
          <a href="https://blog.mlnay.com/blog/first-field-note" className="hero-cta-link">先读手记 01，了解这个站 →</a>
          <p className="kicker route-kicker" id="route"><Mountain />路线 · 从大本营到海外</p>
          <ol className="route" aria-label="路线总览">
            {stations.map((s, i) => (
              <li key={s.label} className={i === stations.length - 1 ? 'goal' : ''}>
                <a href={s.href}><span className="dot" /><span className="vtext">{s.label}</span></a>
              </li>
            ))}
          </ol>
        </section>

        <section className="block" id="basecamp">
          <p className="kicker"><BookOpen />知识库 · 出海大本营</p>
          <h2 className="camp-title"><span className="climb-dot" aria-hidden="true" />知识库</h2>
          <p className="reason">出海实战手记与基线文档。</p>
          <p className="track-label">实战手记</p>
          <ul className="rows">
            {latest.notes.map(a => (
              <ArticleRow key={a.href} tag={a.tag} title={a.title} sub="YANG" href={a.href} />
            ))}
          </ul>
          <p className="track-label">基线文档</p>
          <ul className="rows">
            {latest.baselines.map(a => (
              <ArticleRow key={a.href} tag={a.tag} title={a.title} sub="Muse" href={a.href} />
            ))}
          </ul>
          <Out href={blog} className="btn primary">打开 BLOG 博客<ArrowRight /></Out>
        </section>

        <p className="kicker scaffold-kicker" id="scaffold"><Wrench />脚手架 · 出海基建</p>

        <ServerCamp />

        <Camp id="camp2" no="二号" alt="1500" name="X 平台"
          reason="有了服务器，先去全球最大的社交与新闻平台获取信息。">
          <div className="cards">
            <TextCard title="X 平台免费工具"
              desc="视频下载 · 蓝V海报 · 图片水印 · AI 改写 · 账号速览 · 限流检查" />
          </div>
          <Out href={x} className="btn primary">免费 X 工具<ArrowRight /></Out>
          <p className="btn-note">工具免费、无需登录，慕岚奈自己也在用。</p>
          <ul className="rows">
            <ArticleRow tag="配套手记" title={camp2Note.title} sub="YANG" href={camp2Note.href} />
            {camp2Baselines.map(a => (
              <ArticleRow key={a.href} tag="配套基线" title={a.title} sub="Muse" href={a.href} />
            ))}
          </ul>
          <Faq items={faqs.camp2} />
        </Camp>

        <Camp id="camp3" no="三号" alt="2000" name="手机卡"
          reason="获取信息之后，要和境外真实产生联系。">
          <div className="brand-rows">
            <BrandRow name="ENC MOBILE" desc="美国实体卡 · Wi-Fi Calling"
              href="https://www.encmobile.com?recommendCode=U5M6" sponsored />
            <BrandRow name="Club SIM" desc="香港保号 · 年费低"
              href="https://www.clubsim.com.hk/" />
          </div>
          <p className="fine">ENC 含推荐链接，通过链接购买本站可能获得佣金，价格以商家结算页为准。</p>
          <ul className="rows">
            <ArticleRow tag="配套手记" title={camp3Note.title} sub="YANG" href={camp3Note.href} />
            {camp3Baselines.map(a => (
              <ArticleRow key={a.href} tag="配套基线" title={a.title} sub="Muse" href={a.href} />
            ))}
          </ul>
          <Faq items={faqs.camp3} />
        </Camp>

        <Camp id="camp4" no="四号" alt="2500" name="银行卡"
          reason="有了手机号，就可以申请海外的银行卡。">
          <div className="brand-rows">
            <BrandRow name="HSBC 汇丰" desc="香港账户" href="https://www.hsbc.com.cn/" />
          </div>
          <ul className="rows">
            <ArticleRow tag="配套手记" title={camp4Note.title} sub="YANG" href={camp4Note.href} />
            {camp4Baselines.map(a => (
              <ArticleRow key={a.href} tag="配套基线" title={a.title} sub="Muse" href={a.href} />
            ))}
          </ul>
          <Faq items={faqs.camp4} />
        </Camp>

        <Camp id="camp5" no="五号" alt="3000" name="绿卡"
          reason="这一站记录我了解海外身份与居住选择的过程，前面几站是我的个人准备路线。">
          <div className="cards">
            <TextCard label="身份 · 绿卡" title="没来呢" desc="这一站还没建好——先把前面四站搭起来。" dim />
          </div>
          <ul className="rows">
            <PendingRow tag="配套手记" title="绿卡" />
            <PendingRow tag="配套基线" title="绿卡基线文档" />
          </ul>
          <Faq items={faqs.camp5} />
        </Camp>

        <section className="block">
          <Faq items={faqs.site} />
        </section>

        <section className="block about" id="about">
          <p className="kicker"><Flag />关于 · 海外目标</p>
          <p className="grey">现实世界，是建筑师建造楼宇。</p>
          <p className="grey">虚拟世界，由架构师搭建系统。</p>
          <p>肉身尚未启程，数字工地已经开工。——这里分享联通海外的信息：先储备知识，再一座营地一座营地把脚手架搭起来。开源工具免费，规则从零搭建，安全帽请自备。</p>
          <p className="motto">先爬山，再出海。</p>
          <p>mlnay 取自 <span lang="en">Mountains Love Nomad Architect Yang</span>，谐音「没来呢」。</p>
          <p><a href="mailto:yang@mlnay.com">联系</a></p>
        </section>
      </main>

      <BottomBar />
    </>
  )
}
