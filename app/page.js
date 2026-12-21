export const revalidate = 300

async function getContentCount() {
  try {
    const response = await fetch(
      'https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new',
      {
        next: { revalidate: 300 },
      },
    )

    if (!response.ok) return null

    const total = response.headers.get('x-pagination-total-rows')
    return total ? Number(total) : null
  } catch {
    return null
  }
}

export default async function Home() {
  const contentCount = await getContentCount()

  return (
    <main className="page">
      <section className="announcement" aria-labelledby="page-title">
        <p className="eyebrow">ia-news</p>
        <h1 id="page-title">Em Construção</h1>
        <p className="description">
          Estamos nesse exato momento construindo o ia-news, um lugar na internet para quem trabalha
          com tecnologia e precisa consumir conteúdos com valor concreto
        </p>
        <p className="content-count">
          {contentCount === null
            ? 'Não foi possível consultar o total de conteúdos agora.'
            : `${contentCount.toLocaleString('pt-BR')} conteúdos publicados no TabNews`}
        </p>
        <a
          className="official-link"
          href="https://www.tabnews.com.br/"
          target="_blank"
          rel="noreferrer"
        >
          Visite o site oficial do TabNews <span aria-hidden="true">↗</span>
        </a>
      </section>
    </main>
  )
}
