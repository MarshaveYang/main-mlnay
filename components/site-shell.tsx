import { ArrowRight, ArrowUpRight, Tent, Mountain, BookOpen, Server, Sprout, PenTool } from 'lucide-react'
import { articles, blog, vps } from '@/lib/catalog'

export function Out({href,children,className}:{href:string;children:React.ReactNode;className?:string}) {
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}</a>
}
function Brand(){return <a href="/" className="brand"><img src="/logo-mark.png" width="36" height="36" alt=""/><b>mlnay</b><span>· 慕岚奈</span></a>}
const marks = (n:number) => Array.from({length:n},(_,i)=><span key={i}>{i}</span>)
export function Rulers(){return <><div className="ruler ruler-y" aria-hidden="true">{marks(160)}</div><div className="ruler ruler-x" aria-hidden="true">{marks(48)}</div></>}
export function Header(){return <header><div className="nav wrap"><Brand/><nav aria-label="主导航"><Out href={vps}>VPS 精选 <ArrowUpRight/></Out><Out href={blog}>博客 <ArrowUpRight/></Out><a href="#construction">X 工具 <ArrowRight/></a></nav><span className="free"><i/>免费 · 无需登录</span></div></header>}
export function Hero(){return <section className="hero" aria-labelledby="headline">
  <div className="hero-copy"><div className="eyebrow"><Tent/> 出海施工手记 <span>/</span> FIELD NOTES</div>
  <h1 lang="en" id="headline" className="font-serif">A digital nomad who doesn&apos;t hike is <strong>not</strong> a <em>good architect.</em></h1>
  <p className="subtitle font-serif">别人出海先买机票，<mark>我先给自己搭脚手架。</mark></p>
  <p className="intro">我是慕岚奈，建筑师，爱爬山。人还在国内，正准备去海外工作。图纸画过不少，自己的出海路线图还在施工——这个站就是施工现场，工具免费，安全帽自备。</p>
  <div className="actions"><a href="#supplies" className="btn primary">去营地补给<ArrowRight/></a><Out href={articles[0].href} className="btn">从第一篇手记开始<ArrowUpRight/></Out></div></div>
  <figure className="window"><div className="window-rim"><img src="/window.jpg" width="900" height="900" alt="星光下的雪山主峰与层层森林，像从营地的方窗向外望去" fetchPriority="high"/></div><figcaption><Mountain/> 营地向外看的第一扇窗 <span>FIG. 01</span></figcaption></figure>
  <div className="logbar"><div className="progress"><label htmlFor="departure">出海进度 <b>12%</b></label><progress id="departure" value="12" max="100"/><small>机票未买，服务器先行。</small></div><div className="stats"><span><Server/><b>82</b> 款 VPS 在监控</span><span><BookOpen/><b>3</b> 篇出海指南</span><span><Sprout/>全部工具免费</span></div></div>
</section>}
export function Footer(){return <><section className="leg about" id="about"><div className="leg-head"><p className="marker"><span>03</span> · 海拔 2,400m</p><h2 className="font-serif">为什么做这个站</h2><span className="en"><PenTool aria-hidden="true"/> WHY</span></div><div className="about-body"><p>我还没出发。等作品集和机票都准备好才动笔，最容易忘掉的，恰恰是最初怎么迈出那一步。所以我决定边做边记：一台服务器怎么选，一份清单怎么用，哪些工具值得自己做。</p><p>mlnay 是 <span lang="en">Mountains Love Nomad Architect Yang</span>。也可以读作「没来呢」——人还没出海，站先到了。</p></div></section><footer><div className="manifesto"><Brand/><p className="font-serif">先爬山，再出海。<br/>路线图没画完之前，先把营地搭稳。</p></div><div className="footlinks"><Out href={blog}>出海博客 ↗</Out><Out href={vps}>VPS 精选 ↗</Out><a href="#about">关于本站 ↑</a>{/* TODO: 确认联系邮箱可收信。 */}<a href="mailto:hello@mlnay.com">联系 ↗</a></div><div className="fine"><p>推荐链接：通过链接购买我可能获得佣金，价格不变。续费与库存以官网为准。</p><small>Mountains Love Nomad Architect Yang</small></div></footer></>}
