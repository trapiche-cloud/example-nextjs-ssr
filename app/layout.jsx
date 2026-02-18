export const metadata = { title: 'Counter — Next.js SSR on Trapiche' }

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  )
}
