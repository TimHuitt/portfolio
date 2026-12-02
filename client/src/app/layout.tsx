import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";


export const metadata: Metadata = {
  title: {
    default: "Tim Huitt | Full-Stack Engineer, React, Next.js, TypeScript",
    template: "%s | Tim Huitt",
  },
  description:
    "Full-stack engineer with React, Next.js & TypeScript. Most recently sole engineer on a production healthcare platform.",
  authors: [{ name: "Tim Huitt", url: "https://portfolio.timhuitt.com" }],
  keywords: [
    "Tim Huitt",
    "Software Engineer",
    "Full-Stack Engineer",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "AWS",
    "Web Development",
  ],
  metadataBase: new URL("https://portfolio.timhuitt.com"),
  openGraph: {
    type: "website",
    siteName: "Tim Huitt",
    locale: "en_US",
    title: "Tim Huitt | Full-Stack Software Engineer",
    description:
      "Full-stack engineer with React, Next.js & TypeScript. Most recently sole engineer on a production healthcare platform.",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Runs before paint: apply stored theme to avoid flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
