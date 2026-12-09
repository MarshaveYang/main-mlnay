'use client'
import useSWR from 'swr'
import { ArrowUpRight, MapPin, Wrench } from 'lucide-react'
import { articles, blog, board, vps } from '@/lib/catalog'
import { Out } from './site-shell'

type Plan = { providerCN:string; planName:string; locationCN:string; priceOriginal:string; priceMonthlyCNY:number; affiliateLink:string; isFeatured:boolean; inStock:boolean }
type Feed = { plans:Plan[]; checked:string }

const picks:[string,string][] = [['搬瓦工','E-Commerce VPS · 3C/2G/40G'],['DMIT','LAX.AS3.Pro.Pocket'],['V.PS','San Jose Essential']]
const fallback: Feed = {
  checked:'2026-12-07',
  plans:[['搬瓦工','E-Commerce VPS · 3C/2G/40G','多机房','$89.99/季',200.1,'https://bwh81.net/aff.php?aff=85847&pid=88'],['DMIT','LAX.AS3.Pro.Pocket','美国-洛杉矶','$17.90/月',119.4,'https://www.dmit.io/aff.php?aff=30071&pid=254'],['V.PS','San Jose Essential','美国-圣何塞','€9.95/月',71.6,'https://aff.af/8TLR']]
    .map(([p,n,l,o,v,a])=>({providerCN:String(p),planName:String(n),locationCN:String(l),priceOriginal:String(o),priceMonthlyCNY:Number(v),affiliateLink:String(a),isFeatured:true,inStock:true})),
}

async function load(url:string):Promise<Feed>{
  const r = await fetch(url,{signal:AbortSignal.timeout(10000)})
  if(!r.ok) throw Error()
  const { plans } = await r.json()
  if(!Array.isArray(plans)) throw Error()
  const valid = plans.filter((p:Plan)=>typeof p?.providerCN==='string'&&typeof p.planName==='string'&&typeof p.locationCN==='string'&&typeof p.priceOriginal==='string'&&Number.isFinite(p.priceMonthlyCNY)&&/^https:\/\//i.test(p.affiliateLink))
  return { plans:valid, checked:new Date().toISOString().slice(0,10) }
}

function LegHead({n,alt,title,en}:{n:string;alt:string;title:string;en:string}){
  return <div className="leg-head"><p className="marker"><span>{n}</span> · 海拔 {alt}</p><h2 className="font-serif">{title}</h2><span className="en">{en}</span></div>
}

function PriceTag({p,checked}:{p:Plan;checked:string}){
  return <article className="tag">
    <div className="tag-top"><span className="tag-no">{p.providerCN}</span><span className={p.inStock?'stamp':'stamp out'}>{p.inStock?'有货':'缺货'}</span></div>
    <h4>{p.planName}</h4>
    <p className="where"><MapPin aria-hidden="true"/>{p.locationCN}</p>
    <div className="tag-deal">
      <p className="price"><b>{p.priceOriginal}</b><span className="price-cny">约 ¥{Math.round(p.priceMonthlyCNY)}/月</span></p>
      <Out href={p.affiliateLink} className="btn small">去官网看看 <ArrowUpRight aria-hidden="true"/></Out>
    </div>
    <p className="tag-fine">核价 {checked} · 续费与库存以官网为准</p>
  </article>
}

function Conditions({feed}:{feed:Feed}){
  const inStock = feed.plans.filter(p=>p.inStock).length
  const rows = [
    ['库存', `监控中的套餐，当前 ${inStock} 款有货，每 30 分钟刷新一次。`],
    ['核价', `最近一次核价：${feed.checked}。`],
    ['施工', 'X 工具已建成上线，六件小工具免费无需登录。'],
  ]
  return <section className="leg">
    <LegHead n="01" alt="800m" title="今日山况" en="CONDITIONS"/>
    <ul className="conditions">
      {rows.map(([k,v])=><li key={k}><span className="k">{k}</span><span>{v}</span></li>)}
      <li className="warn"><span className="k">提醒</span><span>补货时别急着付款，先看续费价，再看退款规则。</span></li>
    </ul>
  </section>
}

function Toolbox({feed}:{feed:Feed}){
  const selected = picks.flatMap(([provider,name])=>feed.plans.find(p=>p.providerCN===provider&&p.planName===name)??[])
  return <section className="leg" id="toolbox">
    <LegHead n="02" alt="1,600m" title="工具方窗" en="TOOLBOX"/>
    <div className="windows">
      <article className="pane">
        <header className="pane-head"><h3 className="font-serif">出海博客</h3><Out href={blog} className="more">全部手记 <ArrowUpRight aria-hidden="true"/></Out></header>
        <p className="pane-intro">踩过的坑，写成能照着做的手记。</p>
        <ol className="notes">
          {articles.map((a,i)=><li key={a.href}><span className="note-no">No.{String(i+1).padStart(2,'0')}</span><div><Out href={a.href} className="note-link">{a.title}</Out><p>{a.summary}</p></div></li>)}
        </ol>
      </article>
      <article className="pane" id="supplies">
        <header className="pane-head"><h3 className="font-serif">VPS 精选</h3><Out href={vps} className="more">全部 82 款 <ArrowUpRight aria-hidden="true"/></Out></header>
        <p className="pane-intro">海外远程工作、建站与开发的基础设施。只收主力款，不承诺任何网络效果。</p>
        <div className="tags">{selected.length?selected.map(p=><PriceTag key={p.providerCN} p={p} checked={feed.checked}/>):<p>补给暂缺，稍后再来看看。</p>}</div>
        <p className="disclosure">推荐链接，通过链接购买我可能获得佣金，价格不变。</p>
      </article>
    </div>
    <div className="board" id="construction" aria-label="施工进度牌">
      <p className="board-title"><Wrench aria-hidden="true"/> 施工进度牌</p>
      <div className="board-cols">
        {board.map(col=><div key={col.code} className="board-col" data-stage={col.code}>
          <p className="stage"><b>{col.stage}</b><span>{col.code}</span></p>
          <ul>{col.items.map(it=><li key={it.name}>
            <strong>{it.href?<Out href={it.href} className="note-link">{it.name} <ArrowUpRight aria-hidden="true"/></Out>:it.name}</strong>
            <p>{it.note}</p>
            {it.parts&&<p className="parts">{it.parts.join(' / ')}</p>}
          </li>)}</ul>
        </div>)}
      </div>
    </div>
  </section>
}

export default function FieldGuide(){
  const { data } = useSWR('https://mlnay-vps-monitor.marshaveyang.workers.dev/api/vps',load,{refreshInterval:1800000})
  const feed = data ?? fallback
  return <>
    <Conditions feed={feed}/>
    <Toolbox feed={feed}/>
  </>
}
