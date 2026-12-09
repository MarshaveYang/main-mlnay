export const blog = 'https://blog.mlnay.com', vps = 'https://vps.mlnay.com', x = 'https://x.mlnay.com'
export const articles = [
  { title:'肉身尚未启程，数字工地已经开工', summary:'手记 01：为什么先搭脚手架，以及三种联通海外的方案。', href:blog+'/blog/first-field-note' },
  { title:'为什么我只推荐这三款 VPS', summary:'手记 02：四条选型标准，和缺货时先买哪款的打法。', href:blog+'/blog/why-three-vps' },
  { title:'出海三件套之二：境外手机号', summary:'手记 03：Club SIM 与 ENC 怎么选，保号和自动续费的坑。', href:blog+'/blog/overseas-phone-number' },
  { title:'新手怎么选 VPS：下单前的五步功课', summary:'从用途和地区开始，再核对线路、配置和预算。', href:blog+'/blog/how-to-choose-vps' },
  { title:'读懂线路标记：CN2 GIA、9929 与 CMIN2', summary:'把套餐说明里的线路缩写逐个拆开看。', href:blog+'/blog/china-telecom-routes-cn2-gia-9929-cmin2' },
  { title:'热门 VPS 补货时，下单前必查的 8 件事', summary:'等到补货，先别急着付款。对照清单再做决定。', href:blog+'/blog/vps-restock-checklist' },
]

export type BoardItem = { name:string; note:string; href?:string; parts?:string[] }
export const board: { stage:string; code:string; items:BoardItem[] }[] = [
  { stage:'已建成', code:'BUILT', items:[
    { name:'出海博客', note:'踩过的坑写成能照着做的手记。', href:blog },
    { name:'VPS 精选', note:'海外远程工作、建站与开发用的服务器补给。', href:vps },
    { name:'X 工具', note:'视频下载、蓝V海报、图片水印、AI 改写、账号速览、限流检查，免费无需登录。请尊重原作者版权与平台规则。', href:x, parts:['视频下载','蓝V海报','AI 改写'] },
  ]},
  { stage:'图纸阶段', code:'DRAWING', items:[
    { name:'轨迹画圈', note:'文明抢地盘——跑一圈，圈里的地暂时归你；别人跑得更勤，地就易主。不用拆迁，没有补偿。' },
    { name:'更多工具', note:'这里以后会长出什么，取决于我下次踩什么坑。坑踩得越勤，更新越快。' },
  ]},
]
