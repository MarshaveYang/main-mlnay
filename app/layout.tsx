import type { Metadata, Viewport } from 'next'
import { Noto_Serif_SC, JetBrains_Mono, Source_Serif_4 } from 'next/font/google'
import '@fontsource-variable/inter'
import '@fontsource-variable/noto-sans-sc'
import './globals.css'
export const metadata: Metadata = {title:'mlnay · 慕岚奈｜建筑师的出海手记',description:'慕岚奈的出海施工手记：人在国内，记录海外工作准备、建站补给与开发工具。免费指南和小工具，无需登录。',alternates:{canonical:'https://mlnay.com'},openGraph:{title:'mlnay · 慕岚奈｜建筑师的出海手记',description:'慕岚奈的出海施工手记：人在国内，记录海外工作准备、建站补给与开发工具。',url:'https://mlnay.com',siteName:'mlnay',images:[{url:'/banner.jpg',width:1460,height:724}]}}
export const viewport: Viewport = {themeColor:'#ECE6D6',colorScheme:'light'}
const serif = Noto_Serif_SC({weight:['600','700'],subsets:['latin'],variable:'--font-serif-sc',display:'swap',preload:false})
const mono = JetBrains_Mono({subsets:['latin'],variable:'--font-jb',display:'swap'})
const display = Source_Serif_4({subsets:['latin'],style:['normal','italic'],variable:'--font-ss',display:'swap'})
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="zh-CN" className={`bg-background ${display.variable} ${serif.variable} ${mono.variable}`}><body className="font-sans antialiased">{children}</body></html>}
