import './globals.css'
import { Navbar } from '@/components/Navbar'
import { AIChatPanel } from '@/components/AIChatPanel'

export const metadata = {
  title: 'OEM Platform 2028',
  description: 'Future-ready agentic industrial web platform',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="agent-intent" content="browse,compare,learn" />
      </head>
      <body className="bg-background text-foreground min-h-screen font-sans antialiased border-t-4 border-primary">
        <Navbar />
        <main className="max-w-7xl mx-auto p-8">{children}</main>
        <AIChatPanel />
      </body>
    </html>
  )
}
