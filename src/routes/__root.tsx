import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'SRM Digital — Digital Marketing Agency' },
      {
        name: 'description',
        content:
          'SRM Digital is a full-service digital marketing agency helping businesses grow with SEO, social media, PPC, and content marketing.',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <Header />
        <main style={{ paddingTop: '72px' }}>{children}</main>
        <Footer />
        <Scripts />
      </body>
    </html>
  )
}
