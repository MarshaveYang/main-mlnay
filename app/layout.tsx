import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/inter'
import '@fontsource-variable/noto-sans-sc'
import './globals.css'
export const metadata: Metadata = {title:'mlnay · 慕岚奈｜建筑师的出海手记',description:'一个爱爬山的建筑师，从 VPS、VPN 和 X 开始记录出海准备。免费指南和小工具，无需登录。',alternates:{canonical:'https://mlnay.com'},openGraph:{title:'mlnay · 慕岚奈｜建筑师的出海手记',description:'一个爱爬山的建筑师，从 VPS、VPN 和 X 开始记录出海准备。',url:'https://mlnay.com',siteName:'mlnay',images:[{url:'/banner.jpg',width:1460,height:724}]}}
export const viewport: Viewport = {themeColor:'#F5F0E6',colorScheme:'light'}
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="zh-CN" className="bg-background"><body className="font-sans antialiased">{children}</body></html>}
