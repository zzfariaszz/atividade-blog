import artigos from '@/data/artigos.json'
import type { Artigo } from '@/types/artigo'

const dados = artigos as Artigo[]

export function getTodosArtigos(): Artigo[] {
  return dados.sort(
    (a, b) => new Date(b.data).getTime() - new Date(a.data).getTime()
  )
}

export function getArtigoPorSlug(slug: string): Artigo | undefined {
  return dados.find((artigo) => artigo.slug === slug)
}