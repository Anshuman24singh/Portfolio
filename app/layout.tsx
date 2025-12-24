import type { Metadata } from "next"
import { Inter, Roboto_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })
const mono = Roboto_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Anshuman's Portfolio",
  description:
    "Full-stack developer crafting elegant solutions with React/Next.js, TypeScript, Python and clean UI/UX.",
  keywords: [
    "Anshuman Singh",
    "Full-stack developer",
    "Python developer",
    "Next.js portfolio",
    "Software engineer",
  ],
  creator: "Anshuman Singh",
  // metadataBase: new URL("https://your-domain.vercel.app"), // ⚠️ change after deploy

  openGraph: {
    title: "Anshuman Singh — Full-stack Developer",
    description: "Explore my projects and chat with an AI assistant about my work.",
    // url: "https://your-domain.vercel.app", // ⚠️ update when deployed
    siteName: "Anshuman Portfolio",
    type: "website",
    images: [
      // {
      //   url: "/og-preview.png", // create later (optional)
      //   width: 1200,
      //   height: 630,
      //   alt: "Anshuman — Developer Portfolio",
      // },
    ],
  },

  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-16x16.png", media: "(prefers-color-scheme: dark)" },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${mono.className}`}>
      <body className={`${inter.className} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
