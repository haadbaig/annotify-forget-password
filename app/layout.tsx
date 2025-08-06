import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Reset password',
  description: 'Reset password for Annotify'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
