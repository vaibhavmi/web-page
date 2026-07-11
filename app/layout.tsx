import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Vaibhav Mittal | Full Stack Developer',
  description: 'Full Stack Developer specializing in Java Spring, Kafka, and distributed systems. Software Developer at SAP Labs India.',
  keywords: 'Vaibhav Mittal, Full Stack Developer, Java, Spring, Kafka, SAP, IIT Kanpur, Software Engineer',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
