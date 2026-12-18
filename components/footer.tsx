'use client'

import Image from 'next/image'
import Link from 'next/link'
import GithubOriginalIcon from 'react-devicons/github/original'
import LinkedinOriginalIcon from 'react-devicons/linkedin/original'
import TwitterOriginalIcon from 'react-devicons/twitter/original'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border/60 bg-background/40 px-6 py-8 backdrop-blur-[2px]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Link href="/" className="flex items-center gap-2 text-foreground">
            <Image src="/icon.png" alt="RelWave Logo" width={18} height={18} className="h-[18px] w-[18px]" />
            <span className="font-semibold tracking-tight">RelWave</span>
          </Link>
          <span>·</span>
          <span className="text-xs">© {currentYear} RelWave</span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
          <Link href="/databases" className="transition-colors hover:text-foreground">
            Databases
          </Link>
          <Link href="/compare" className="transition-colors hover:text-foreground">
            Compare
          </Link>
          <Link href="/blog" className="transition-colors hover:text-foreground">
            Blog
          </Link>
          <Link
            href="https://github.com/Relwave/relwave-app/releases"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            Releases
          </Link>
          <Link data-umami-event="privacy_footer" href="/privacy" className="transition-colors hover:text-foreground">
            Privacy
          </Link>
          <Link data-umami-event="terms_footer" href="/terms" className="transition-colors hover:text-foreground">
            Terms
          </Link>
          <Link data-umami-event="contact_footer" href="/contact" className="transition-colors hover:text-foreground">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link
            data-umami-event="github_footer"
            href="https://github.com/Relwave/relwave-app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="GitHub"
          >
            <GithubOriginalIcon size="1.25em" color="currentColor" />
          </Link>
          <Link
            data-umami-event="twitter_footer"
            href="https://x.com/Yashh596"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="X"
          >
            <TwitterOriginalIcon size="1.25em" color="currentColor" />
          </Link>
          <Link
            data-umami-event="linkedin_footer"
            href="https://www.linkedin.com/in/yash596/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="LinkedIn"
          >
            <LinkedinOriginalIcon size="1.25em" color="currentColor" />
          </Link>
        </div>
      </div>
    </footer>
  )
}
