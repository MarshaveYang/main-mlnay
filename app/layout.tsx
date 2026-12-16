import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/inter'
import '@fontsource-variable/noto-sans-sc'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://mlnay.com'),
  title: 'mlnay · 慕岚奈｜先学知识，再搭脚手架',
  description: '慕岚奈的出海知识库与脚手架：实战手记、基线文档，服务器、X 平台、手机卡、银行卡、绿卡五座营地。免费、无需登录。',
  alternates: { canonical: 'https://mlnay.com' },
  openGraph: {
    title: 'mlnay · 慕岚奈｜先学知识，再搭脚手架',
    description: '别人出海先订机票，我先搭脚手架。免费、无需登录。',
    url: 'https://mlnay.com',
    siteName: 'mlnay',
    images: [{ url: '/banner.jpg', width: 1460, height: 724 }],
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  colorScheme: 'light dark',
}

// 首屏前定主题：手动选择优先，其次跟随系统，避免闪烁
const themeScript = `(function(){try{var t=localStorage.getItem('mlnay-theme');if(t!=='dark'&&t!=='light'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='light'}})()`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script defer src="https://stats.mlnay.com/script.js" data-website-id="bfc62545-6e69-46a4-a828-bee7c8290ff8"></script>
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
