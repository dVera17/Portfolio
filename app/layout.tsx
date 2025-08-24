import type React from "react"
import type { Metadata } from "next"
import { Geist } from "next/font/google"
import { Manrope } from "next/font/google"
import "./globals.css"

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
})

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
})

export const metadata: Metadata = {
  title: "Santiago Vera - Desarrollador Full Stack | Portafolio Profesional",
  description:
    "Portafolio profesional de desarrollador full stack especializado en React, Next.js, Node.js, Typescript y tecnologías modernas. Descubre mis proyectos innovadores y experiencia.",
  keywords: ["desarrollador", "full stack", "react", "nextjs", "javascript", "typescript", "portafolio", "portfolio", "nodejs", "expressjs"],
  authors: [{ name: "Santiago Vera" }],
  creator: "Santiago Vera",
  publisher: "Santiago Vera",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://tu-dominio.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://tu-dominio.com",
    title: "Santiago Vera - Desarrollador Full Stack",
    description: "Portafolio profesional con proyectos innovadores y experiencia en desarrollo web moderno.",
    siteName: "Santiago Vera Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Santiago Vera - Desarrollador Full Stack",
    description: "Portafolio profesional con proyectos innovadores y experiencia en desarrollo web moderno.",
    creator: "@tu_usuario",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "tu-codigo-de-verificacion-google",
  },
  generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${geist.variable} ${manrope.variable} antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#1e3a8a" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  )
}
