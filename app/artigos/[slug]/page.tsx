import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getTodosArtigos, getArtigoPorSlug } from '@/lib/artigos'
import type { Metadata } from 'next'

// SSG: pré-renderiza todas as páginas de artigo em build time
export async function generateStaticParams() {
  const artigos = getTodosArtigos()
  return artigos.map((artigo) => ({
    slug: artigo.slug,
  }))
}

// SEO Dinâmico: gera title e description únicos por artigo
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const artigo = getArtigoPorSlug(slug)

  if (!artigo) {
    return {
      title: 'Artigo não encontrado',
    }
  }

  return {
    title: artigo.titulo,
    description: artigo.descricao,
    openGraph: {
      title: artigo.titulo,
      description: artigo.descricao,
      type: 'article',
      publishedTime: artigo.data,
      authors: [artigo.autor],
    },
  }
}

function formatarData(dataISO: string): string {
  return new Date(dataISO).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

// Server Component async — busca dados diretamente, sem useEffect
export default async function ArtigoPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const artigo = getArtigoPorSlug(slug)

  if (!artigo) {
    notFound()
  }

  const paragrafos = artigo.conteudo.split('\n\n').filter(Boolean)

  return (
    <div className="artigo-page">
      <div className="container">
        <nav className="breadcrumb">
          <Link href="/">Início</Link>
          <span aria-hidden="true">›</span>
          <Link href="/artigos">Artigos</Link>
          <span aria-hidden="true">›</span>
          <span>{artigo.titulo}</span>
        </nav>

        <article className="artigo-completo">
          <header className="artigo-header">
            <div className="artigo-meta">
              <time className="artigo-data" dateTime={artigo.data}>
                {formatarData(artigo.data)}
              </time>
              <span className="artigo-autor">por {artigo.autor}</span>
            </div>
            <h1 className="artigo-titulo-grande">{artigo.titulo}</h1>
            <p className="artigo-descricao-grande">{artigo.descricao}</p>
            <div className="artigo-divider" />
          </header>

          <div className="artigo-corpo">
            {paragrafos.map((paragrafo, index) => (
              <p key={index}>{paragrafo}</p>
            ))}
          </div>

          <footer className="artigo-footer">
            <Link href="/artigos" className="btn-voltar">
              <span aria-hidden="true">←</span> Voltar para artigos
            </Link>
          </footer>
        </article>
      </div>
    </div>
  )
}