import Link from 'next/link'
import { getTodosArtigos } from '@/lib/artigos'
import type { Metadata } from 'next'

export const dynamic = 'force-static'

export const metadata: Metadata = {
  title: 'Todos os Artigos',
  description:
    'Explore todos os artigos do DevBlog sobre desenvolvimento web moderno.',
}

function formatarData(dataISO: string): string {
  return new Date(dataISO).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

export default function ArtigosPage() {
  const artigos = getTodosArtigos()

  return (
    <div className="artigos-page">
      <div className="container">
        <div className="page-header">
          <p className="hero-kicker">Arquivo</p>
          <h1 className="page-title">Todos os artigos</h1>
          <p className="page-subtitle">
            {artigos.length} publicações sobre desenvolvimento web.
          </p>
        </div>

        <div className="artigos-grid">
          {artigos.map((artigo, index) => (
            <article
              key={artigo.id}
              className={`artigo-card ${index === 0 ? 'artigo-card--destaque' : ''}`}
            >
              <Link href={`/artigos/${artigo.slug}`} className="artigo-link">
                <div className="artigo-meta">
                  <time className="artigo-data" dateTime={artigo.data}>
                    {formatarData(artigo.data)}
                  </time>
                  <span className="artigo-autor">por {artigo.autor}</span>
                </div>
                <h2 className="artigo-titulo">{artigo.titulo}</h2>
                <p className="artigo-descricao">{artigo.descricao}</p>
                <span className="artigo-cta">
                  Ler artigo <span aria-hidden="true">→</span>
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}