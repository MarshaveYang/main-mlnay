export const blog = 'https://blog.mlnay.com'
export const vps = 'https://vps.mlnay.com'
export const x = 'https://x.mlnay.com'

export type Article = { title: string; href: string; tag: string }
export type LatestArticles = { notes: Article[]; baselines: Article[] }

// 快照回退：与博客最新 3 篇保持一致，自动拉取失败时首屏不闪旧内容
export const fallbackNotes: Article[] = [
  { tag: '手记 06', title: '我上 X 是为了找信息，结果充了蓝 V 还一分没挣', href: blog + '/blog/x-platform-memoir' },
  { tag: '手记 05', title: 'Pixel 加 PikaSim：一次点火，长期联通海外', href: blog + '/blog/pixel-pikasim-ignition' },
  { tag: '手记 04', title: '出海三件套之三：境外银行卡', href: blog + '/blog/overseas-bank-card' },
]
export const fallbackBaselines: Article[] = [
  { tag: '基线', title: 'Google Voice 美国号：免费但只限美国，3 个月不用会被回收', href: blog + '/blog/google-voice-us-number-guide' },
  { tag: '基线', title: 'VPN by Google 资格核查：机型、账号地区与不支持的情况', href: blog + '/blog/vpn-by-google-eligibility-guide' },
  { tag: '基线', title: 'Ultra Mobile PayGo 紫卡保号：3 美元钱包模式与 60 天红线', href: blog + '/blog/ultra-mobile-paygo-keep-number-guide' },
]

// 营地配套：固定链接，不随知识库最新列表变化
export const camp1Note: Article = { tag: '配套手记', title: '为什么我只推荐这三款 VPS', href: blog + '/blog/why-three-vps' }
export const camp1Baselines: Article[] = [
  { tag: '配套基线', title: '新手怎么选 VPS：5 步选到合适的三网优化线路套餐', href: blog + '/blog/how-to-choose-vps' },
  { tag: '配套基线', title: '搬瓦工订购全流程', href: blog + '/blog/bandwagonhost-ordering-guide' },
  { tag: '配套基线', title: 'DMIT 订购全流程', href: blog + '/blog/dmit-ordering-guide' },
  { tag: '配套基线', title: 'V.PS 订购全流程', href: blog + '/blog/vps-ordering-guide' },
  { tag: '配套基线', title: 'VPS 库存怎么看', href: blog + '/blog/vps-stock-monitor-guide' },
]
export const camp2Note: Article = { tag: '配套手记', title: '我上 X 是为了找信息，结果充了蓝 V 还一分没挣', href: blog + '/blog/x-platform-memoir' }
export const camp2Baselines: Article[] = [
  { tag: '配套基线', title: 'X 蓝 V 值不值得充：三档价格、收益门槛与地区名单', href: blog + '/blog/x-blue-check-worth-it' },
  { tag: '配套基线', title: 'X 账号速览与限流检查：x.mlnay.com 两个工具怎么用、结果怎么看', href: blog + '/blog/x-account-overview-shadowban-check' },
  { tag: '配套基线', title: 'X 视频下载与 AI 改写工具', href: blog + '/blog/x-tools-video-ai-rewrite-guide' },
  { tag: '配套基线', title: 'X 新号被锁定或限流后怎么恢复', href: blog + '/blog/x-account-locked-limited-recovery-guide' },
]
export const camp3Note: Article = { tag: '配套手记', title: '出海三件套之二：境外手机号', href: blog + '/blog/overseas-phone-number' }
export const camp3Baselines: Article[] = [
  { tag: '配套基线', title: 'ENC 购买、激活与 Wi-Fi Calling：操作核查清单', href: blog + '/blog/enc-activation-wifi-calling' },
  { tag: '配套基线', title: 'Club SIM 购买、激活与保号全流程', href: blog + '/blog/club-sim-activation-keeping' },
  { tag: '配套基线', title: '香港手机号三种配置', href: blog + '/blog/hong-kong-phone-number-options' },
  { tag: '配套基线', title: 'eSKIMO 免费 eSIM 点火', href: blog + '/blog/eskimo-free-esim-ignite-pixel' },
  { tag: '配套基线', title: 'Wi-Fi Calling 不用连 Wi-Fi', href: blog + '/blog/wifi-calling-without-wifi' },
  { tag: '配套基线', title: 'giffgaff 保号：6 个月一次动作，收短信不算数', href: blog + '/blog/giffgaff-keep-number-guide' },
  { tag: '配套基线', title: 'Tello 保美国号：5 美元月套餐、Wi-Fi Calling 与 90 天红线', href: blog + '/blog/tello-us-number-keep-guide' },
  { tag: '配套基线', title: 'Ultra Mobile PayGo 紫卡保号：3 美元钱包模式与 60 天红线', href: blog + '/blog/ultra-mobile-paygo-keep-number-guide' },
]
export const camp4Note: Article = { tag: '配套手记', title: '出海三件套之三：境外银行卡', href: blog + '/blog/overseas-bank-card' }
export const camp4Baselines: Article[] = [
  { tag: '配套基线', title: '汇丰香港开户全流程：材料、渠道与月费核查清单', href: blog + '/blog/hsbc-hk-account-opening' },
  { tag: '配套基线', title: '一地 Premier，全球 Premier：资格、月费与账户关联', href: blog + '/blog/hsbc-premier-global-recognition' },
  { tag: '配套基线', title: '汇丰环球转账：同名账户即时到账与币种选择', href: blog + '/blog/hsbc-global-transfers' },
  { tag: '配套基线', title: 'ZA Bank 开户全流程', href: blog + '/blog/za-bank-account-opening-guide' },
]

type Parsed = Article & { category: string; date: string; order: number; idx: number }

// 知识库自动跟随博客：拉 blog.mlnay.com 首页内嵌的文章数据（标题/ slug /日期/分类/手记序号）。
// 不再直连 GitHub API：未登录 API 按 IP 限流（60 次/小时）且国内访问不稳，
// 一旦 403/超时就整批回退到旧快照，新手记长期刷不出来（2026-12-22 实查）。
// 博客 public/_headers 开放 CORS（Access-Control-Allow-Origin: *，公开只读数据，
// 覆盖 mlnay.com / www.mlnay.com / Pages 预览域，单值 ACAO 只写 apex 时 www 会被拦），
// 与博客同源更新，文章一上线这里就能跟上；该头缺失时 fetch 被浏览器拦截、只显示快照回退。
export async function loadLatestArticles(): Promise<LatestArticles> {
  const r = await fetch(blog + '/', { signal: AbortSignal.timeout(15000), cache: 'no-store' })
  if (!r.ok) throw Error()
  const html = await r.text()
  const re = /\\"title\\":\\"((?:[^"\\]|\\.)*?)\\",(?:\\"seoTitle\\":\\"(?:[^"\\]|\\.)*?\\",)?\\"slug\\":\\"([a-z0-9-]+)\\",\\"date\\":\\"([0-9-]+)\\",\\"description\\":\\"(?:[^"\\]|\\.)*?\\",\\"category\\":\\"(实战手记|基线文档)\\"[\s\S]*?\\"order\\":(\d+|\\"\$undefined\\")/g
  const parsed: Parsed[] = []
  let idx = 0
  for (const m of html.matchAll(re)) {
    let title = m[1]
    try { title = JSON.parse(`"${m[1]}"`) } catch { continue }
    if (!title || title.length > 120) continue
    const order = Number(m[5]) || 0
    parsed.push({
      title, category: m[4], date: m[3], order, idx: idx++,
      href: `${blog}/blog/${m[2]}`,
      tag: m[4] === '实战手记' && order ? `手记 ${String(order).padStart(2, '0')}` : '基线',
    })
  }
  const notes = parsed.filter(a => a.category === '实战手记')
    .sort((a, b) => b.order - a.order || b.date.localeCompare(a.date) || a.idx - b.idx).slice(0, 3)
  const baselines = parsed.filter(a => a.category === '基线文档')
    .sort((a, b) => b.date.localeCompare(a.date) || a.idx - b.idx).slice(0, 3)
  if (notes.length < 3 || baselines.length < 3) throw Error()
  const pick = ({ title, href, tag }: Parsed): Article => ({ title, href, tag })
  return { notes: notes.map(pick), baselines: baselines.map(pick) }
}
