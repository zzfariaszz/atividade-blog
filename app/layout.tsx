import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'DevBlog — Artigos sobre Desenvolvimento Web',
    template: '%s | DevBlog',
  },
  description:
    'Blog sobre desenvolvimento web moderno: Next.js, React, TypeScript, CSS e mais.',
  openGraph: {
    siteName: 'DevBlog',
    locale: 'pt_BR',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="site-header">
          <div className="container">
            <a href="/" className="logo">
              <span className="logo-mark">{'{ }'}</span>
              <span className="logo-text">DevBlog</span>
            </a>
            <nav className="nav">
              <a href="/">Início</a>
              <a href="/artigos">Artigos</a>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="container">
            <p>
              © {new Date().getFullYear()} DevBlog — Feito com Next.js 15
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}