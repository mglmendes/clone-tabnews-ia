import './globals.css'

export const metadata = {
  title: 'ia-news — Em Construção',
  description:
    'Estamos construindo um lugar para conteúdos com valor concreto para quem trabalha com tecnologia.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
