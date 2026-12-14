import Image from 'next/image'
import { Header } from '@/components/header'
import { HomePage } from '@/components/home/HomePage'
import { FAQSection } from '@/components/faq-section'
import { DownloadSection } from '@/components/download-section'
import { StructuredData } from '@/components/structured-data'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: "RelWave - The Local-First Database Client",
  description:
    "RelWave is a modern, local-first database management and visualization tool for PostgreSQL, MySQL, MariaDB, SQLite, DuckDB, ClickHouse, and MongoDB.",
  alternates: {
    canonical: 'https://relwave.tech',
  },
}

export default function Home() {
  return (
    <div className="min-h-screen text-foreground selection:bg-primary selection:text-primary-foreground">
      <StructuredData />
      <Header />
      <main>
        <HomePage />

        <DownloadSection />

        <FAQSection />

        <div className="section-shell flex flex-wrap items-center justify-center gap-4 pb-16">
          <a
            href="https://backlinklog.com/listing/relwave.tech?utm_source=backlinklog&utm_medium=badge"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="RelWave listed on BacklinkLog"
          >
            <Image
              src="https://backlinklog.com/badge/relwave.tech.svg"
              alt="Listed on BacklinkLog"
              height={54}
              width={180}
              className="h-[54px] w-auto transition-opacity hover:opacity-90"
            />
          </a>
          <a
            href="https://www.producthunt.com/products/relwave?utm_source=badge-follow&utm_medium=badge&utm_source=badge-relwave"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="RelWave on Product Hunt"
          >
            <Image
              src="https://api.producthunt.com/widgets/embed-image/v1/follow.svg?product_id=1261972&theme=dark"
              alt="RelWave - A local-first database client with Git-powered workflows | Product Hunt"
              height={54}
              width={250}
              className="h-[54px] w-[250px] transition-opacity hover:opacity-90"
            />
          </a>
        </div>
      </main>
    </div>
  )
}
