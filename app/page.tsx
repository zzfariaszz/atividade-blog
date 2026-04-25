import Link from 'next/link'
import { getTodosArtigos } from '@/lib/artigos'

export const dynamic = 'force-static'

function formatarData(dataISO: string): string {
  return new Date(dataISO).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

export default function HomePage() {
  const artigos = getTodosArtigos()

  return (
    <div className="home-page">
      <section className="hero">
        <div className="container">
          <p className="hero-kicker">Desenvolvimento Web Moderno</p>
          <h1 className="hero-title">
            Ideias, técnicas e<br />
            <em>reflexões sobre código.</em>
          </h1>
          <p className="hero-subtitle">
            Artigos sobre Next.js, React, TypeScript, CSS e o ecossistema
            front-end contemporâneo.
          </p>
        </div>
      </section>

      <section className="artigos-section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Últimos artigos</span>
            <div className="section-line" />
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
      </section>
    </div>
  )
}