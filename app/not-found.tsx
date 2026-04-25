import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="not-found">
      <div className="container">
        <p className="hero-kicker">404</p>
        <h1 className="hero-title">Página não encontrada</h1>
        <p className="hero-subtitle">
          O artigo que você procura não existe ou foi removido.
        </p>
        <Link href="/" className="btn-voltar" style={{ marginTop: '2rem', display: 'inline-flex' }}>
          <span aria-hidden="true">←</span> Voltar ao início
        </Link>
      </div>
    </div>
  )
}