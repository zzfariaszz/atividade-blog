# DevBlog — Atividade 15

Blog construído com **Next.js 15 App Router**, com artigos carregados via JSON local, rotas dinâmicas por slug, SEO dinâmico por página e geração estática (SSG).

---

## Sobre o projeto

O DevBlog é uma aplicação de blog editorial focada em desenvolvimento web moderno. Os artigos abordam temas como Next.js, CSS moderno, TypeScript e tendências do ecossistema front-end.

O projeto foi desenvolvido como parte da **Atividade 15** do curso de Front-End da EBAC, com o objetivo de aplicar os conceitos do App Router do Next.js 15 em um cenário real.

---

## Tecnologias utilizadas

- [Next.js 15](https://nextjs.org/) — framework React com App Router
- [TypeScript](https://www.typescriptlang.org/) — tipagem estática
- CSS puro com variáveis customizadas — sem framework de UI
- Google Fonts — Playfair Display + Source Serif 4
- JSON local — fonte de dados dos artigos

---

## Funcionalidades

- Listagem de artigos na página inicial (`/`)
- Página de arquivo com todos os artigos (`/artigos`)
- Rota dinâmica por slug para cada artigo (`/artigos/[slug]`)
- SEO dinâmico com `generateMetadata` — `title` e `description` únicos por artigo
- Tags OpenGraph por artigo (título, descrição, data de publicação, autor)
- Geração estática com `generateStaticParams` (SSG)
- Página 404 personalizada
- Server Components com `async` — sem `useEffect` para busca de dados

---

## Estrutura de pastas

atividade-blog/
├── app/
│   ├── layout.tsx              # Layout raiz com header e footer
│   ├── page.tsx                # Página inicial — listagem de artigos
│   ├── not-found.tsx           # Página 404 personalizada
│   ├── globals.css             # Estilos globais e design system
│   └── artigos/
│       ├── page.tsx            # Arquivo completo de artigos
│       └── [slug]/
│           └── page.tsx        # Página dinâmica por artigo (SSG + SEO)
├── data/
│   └── artigos.json            # Fonte de dados local
├── lib/
│   └── artigos.ts              # Funções de acesso aos dados
├── types/
│   └── artigo.ts               # Interface TypeScript do artigo
└── README.md

---

## Como rodar localmente

**Pré-requisitos:** Node.js 18+ instalado.

```bash
# 1. Clonar o repositório
git clone https://github.com/SEU_USUARIO/atividade15-blog.git
cd atividade15-blog

# 2. Instalar dependências
npm install

# 3. Rodar em modo de desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

---

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera o build de produção |
| `npm run start` | Inicia o servidor de produção |
| `npm run lint` | Executa o ESLint |

---

## Data Fetching

Os dados são lidos de `data/artigos.json` via funções síncronas em `lib/artigos.ts`. As páginas usam `force-static` e `generateStaticParams` para serem pré-renderizadas em build time — sem chamadas de API em runtime.

```ts
// Exemplo: página do artigo busca dados como Server Component async
export default async function ArtigoPage({ params }) {
  const { slug } = await params
  const artigo = getArtigoPorSlug(slug)
  // ...
}
```

---

## SEO

Cada página de artigo exporta `generateMetadata`, que retorna metadados únicos com base nos dados do JSON:

```ts
export async function generateMetadata({ params }) {
  const artigo = getArtigoPorSlug((await params).slug)
  return {
    title: artigo.titulo,
    description: artigo.descricao,
    openGraph: { ... }
  }
}
```

---

## Deploy

A aplicação está publicada na Vercel:

- **Repositório GitHub:** `https://github.com/zzfariaszz/atividade-blog`
- **Deploy Vercel:** `https://atividade-blog.vercel.app`

---

## Requisitos da atividade atendidos

| Requisito | Status |
|---|---|
| Página inicial com listagem (`app/page.tsx`) | Concluído |
| Rota dinâmica por slug (`app/artigos/[slug]/page.tsx`) | Concluído |
| Server Components com `async` | Concluído |
| `generateStaticParams` para SSG | Concluído |
| `force-static` nas páginas de listagem | Concluído |
| Fonte de dados JSON local | Concluído |
| `generateMetadata` dinâmico por artigo | Concluído |
| `title` e `description` únicos por página | Concluído |
| Exibição de título, autor, data e conteúdo | Concluído |
| Deploy na Vercel | Concluído |

---

## Autor

**Felipe Farias** — Aluno EBAC.