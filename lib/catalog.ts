export const blog = 'https://blog.mlnay.com'
export const vps = 'https://vps.mlnay.com'
export const x = 'https://x.mlnay.com'

export type Article = { title: string; href: string }

// 实战手记 · YANG（最新 3）
export const notes: Article[] = [
  { title: '肉身尚未启程，数字工地已经开工', href: blog + '/blog/first-field-note' },
  { title: '为什么我只推荐这三款 VPS', href: blog + '/blog/why-three-vps' },
  { title: '出海三件套之二：境外手机号', href: blog + '/blog/overseas-phone-number' },
]

// 基线文档 · Muse（最新 3）
export const baselines: Article[] = [
  { title: '新手怎么选 VPS：下单前的五步功课', href: blog + '/blog/how-to-choose-vps' },
  { title: '读懂线路标记：CN2 GIA、9929 与 CMIN2', href: blog + '/blog/china-telecom-routes-cn2-gia-9929-cmin2' },
  { title: '热门 VPS 补货时，下单前必查的 8 件事', href: blog + '/blog/vps-restock-checklist' },
]
