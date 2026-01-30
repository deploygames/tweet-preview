import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tweet Preview',
  description: 'Preview tweets with react-tweet',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
