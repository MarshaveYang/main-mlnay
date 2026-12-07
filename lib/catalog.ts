import {BookOpen, Server, AtSign, Route, LayoutGrid, type LucideIcon} from 'lucide-react'
export const blog='https://blog.mlnay.com', vps='https://vps.mlnay.com'
export const articles=[
{title:'新手怎么选 VPS：5 步选到合适的三网优化线路套餐',summary:'第一次买 VPS 不知道从哪下手？按这 5 步走：定用途、选地区、看线路、配配置、比价格，照着买不会错。',href:blog+'/blog/how-to-choose-vps'},
{title:'三网线路 CN2 GIA / 9929 / CMIN2 怎么看',summary:'电信、联通、移动各走什么线路才算好？CN2 GIA、9929、CMIN2、CTG GIA 一次讲清楚，再教你怎么在我们站上看线路。',href:blog+'/blog/china-telecom-routes-cn2-gia-9929-cmin2'},
{title:'抢补货避坑清单：热门 VPS 缺货时，下单前必查的 8 件事',summary:'DMIT TINY、V.PS 入门款常年缺货，好不容易等到补货，别一激动就踩坑。下单前按这份清单逐项核对。',href:blog+'/blog/vps-restock-checklist'}]
export type Tool={id:string;icon:LucideIcon;title:string;intro:string;status:'上线'|'即将上线'|'正在计划中';preview:'articles'|'plans'|string|[string,string][];foot?:string;href?:string}
const placeholder:Tool={id:'more',icon:LayoutGrid,title:'更多工具',intro:'出海路上缺什么工具，这里以后就会长出什么。',status:'正在计划中',preview:'敬请期待。'}
export const tools:Tool[]=[
{id:'blog',icon:BookOpen,title:'出海博客',intro:'出海路上踩过的坑，写成能照着做的指南。',status:'上线',preview:'articles',foot:'全部文章',href:blog},
{id:'vps',icon:Server,title:'VPS 精选',intro:'三网优化线路 VPS，只收主力爆款，库存每 30 分钟更新。',status:'上线',preview:'plans',foot:'全部 82 款',href:vps},
{id:'x',icon:AtSign,title:'X 工具',intro:'把 X 上收费的功能免费化：下载、改写、拆帖，都不用登录。',status:'即将上线',preview:[['视频下载','把 X 上的视频存下来。'],['动图下载','把 X 上的 GIF 存下来。'],['AI 写帖','给一句想法，帮你写成能发的帖子。'],['拆帖排版','长文自动拆成一串帖子，加标签、数好字数。']],foot:'x.mlnay.com 正在制作，敬请期待。'},
{id:'track',icon:Route,title:'轨迹画圈',intro:'先跑先占，整座城市都是游戏盘。',status:'正在计划中',preview:'以后想做的工具：跑步、爬山的轨迹分享。大家都在同一张图上画圈——你先绕着湖跑一圈，这块地就是你的了，你占上了；别人再跑同一圈，就能把它抢过去。整座城市就这样被不同的人一块一块占领，像游戏一样好玩。',foot:'还在想法阶段，先记下来。'}]
export const catalog=()=>[...tools,placeholder]
