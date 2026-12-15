export const blog = 'https://blog.mlnay.com'
export const vps = 'https://vps.mlnay.com'
export const x = 'https://x.mlnay.com'

export type Article = { title: string; href: string; tag: string }
export type LatestArticles = { notes: Article[]; baselines: Article[] }

// 快照回退：与博客最新 3 篇保持一致，自动拉取失败时首屏不闪旧内容
export const fallbackNotes: Article[] = [
  { tag: '手记 05', title: 'Pixel 加 PikaSim：一次点火，长期联通海外', href: blog + '/blog/pixel-pikasim-ignition' },
  { tag: '手记 04', title: '出海三件套之三：境外银行卡', href: blog + '/blog/overseas-bank-card' },
  { tag: '手记 03', title: '出海三件套之二：境外手机号', href: blog + '/blog/overseas-phone-number' },
]
export const fallbackBaselines: Article[] = [
  { tag: '基线', title: 'Club SIM 购买、激活与保号全流程', href: blog + '/blog/club-sim-activation-keeping' },
  { tag: '基线', title: 'VPS 买回来先装什么：SSH 安全、加速与方便访问', href: blog + '/blog/vps-first-setup-ssh' },
  { tag: '基线', title: '汇丰环球转账：同名账户即时到账与币种选择', href: blog + '/blog/hsbc-global-transfers' },
]

// 营地配套：固定链接，不随知识库最新列表变化
export const camp1Note: Article = { tag: '配套手记', title: '为什么我只推荐这三款 VPS', href: blog + '/blog/why-three-vps' }
export const camp1Baseline: Article = { tag: '配套基线', title: '新手怎么选 VPS：下单前的五步功课', href: blog + '/blog/how-to-choose-vps' }
export const camp3Note: Article = { tag: '配套手记', title: '出海三件套之二：境外手机号', href: blog + '/blog/overseas-phone-number' }
export const camp3Baselines: Article[] = [
  { tag: '配套基线', title: 'ENC 购买、激活与 Wi-Fi Calling：操作核查清单', href: blog + '/blog/enc-activation-wifi-calling' },
  { tag: '配套基线', title: 'Club SIM 购买、激活与保号全流程', href: blog + '/blog/club-sim-activation-keeping' },
]
export const camp4Note: Article = { tag: '配套手记', title: '出海三件套之三：境外银行卡', href: blog + '/blog/overseas-bank-card' }
export const camp4Baselines: Article[] = [
  { tag: '配套基线', title: '汇丰香港开户全流程：材料、渠道与月费核查清单', href: blog + '/blog/hsbc-hk-account-opening' },
  { tag: '配套基线', title: '一地 Premier，全球 Premier：资格、月费与账户关联', href: blog + '/blog/hsbc-premier-global-recognition' },
  { tag: '配套基线', title: '汇丰环球转账：同名账户即时到账与币种选择', href: blog + '/blog/hsbc-global-transfers' },
]

type Parsed = Article & { category: string; date: string; order: number; fileNo: number }

function parseFrontmatter(name: string, text: string): Parsed | null {
  if (!text.startsWith('---')) return null
  const end = text.indexOf('\n---', 3)
  if (end < 0) return null
  const fields: Record<string, string> = {}
  for (const line of text.slice(3, end).split('\n')) {
    const m = line.match(/^(\w+):\s*(.*)$/)
    if (m) fields[m[1]] = m[2].trim().replace(/^['"]|['"]$/g, '')
  }
  const { title, slug, date, category } = fields
  if (!title || title.length > 120 || !/^[a-z0-9-]+$/.test(slug ?? '')) return null
  if (category !== '实战手记' && category !== '基线文档') return null
  const order = Number(fields.order) || 0
  const fileNo = Number(name.match(/^(\d+)-/)?.[1]) || 0
  return {
    title, category, date: date ?? '', order, fileNo,
    href: `${blog}/blog/${slug}`,
    tag: category === '实战手记' && order ? `手记 ${String(order).padStart(2, '0')}` : '基线',
  }
}

// 知识库自动跟随博客：拉公开仓库目录 + frontmatter，取最近 3 手记 + 3 基线
export async function loadLatestArticles(): Promise<LatestArticles> {
  const signal = AbortSignal.timeout(10000)
  const r = await fetch('https://api.github.com/repos/MarshaveYang/blog-mlnay/contents/content', { signal })
  if (!r.ok) throw Error()
  const files = await r.json()
  if (!Array.isArray(files)) throw Error()
  const md = files.filter((f: { name?: unknown; download_url?: unknown }) =>
    typeof f?.name === 'string' && f.name.endsWith('.md') && typeof f.download_url === 'string')
  const parsed = (await Promise.all(md.map(async (f: { name: string; download_url: string }) => {
    const res = await fetch(f.download_url, { signal: AbortSignal.timeout(10000) })
    if (!res.ok) return null
    return parseFrontmatter(f.name, await res.text())
  }))).filter((a): a is Parsed => a !== null)
  const notes = parsed.filter(a => a.category === '实战手记')
    .sort((a, b) => b.order - a.order || b.date.localeCompare(a.date) || b.fileNo - a.fileNo).slice(0, 3)
  const baselines = parsed.filter(a => a.category === '基线文档')
    .sort((a, b) => b.date.localeCompare(a.date) || b.fileNo - a.fileNo).slice(0, 3)
  if (notes.length < 3 || baselines.length < 3) throw Error()
  const pick = ({ title, href, tag }: Parsed): Article => ({ title, href, tag })
  return { notes: notes.map(pick), baselines: baselines.map(pick) }
}
