'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Github, Linkedin, Twitter } from 'lucide-react'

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
            <i className="devicon-github-original h-8 w-8" />
          </Link>
          <Link
            data-umami-event="twitter_footer"
            href="https://x.com/Yashh596"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="X"
          >
            <i className="devicon-twitter-original h-8 w-8"></i>
          </Link>
          <Link
            data-umami-event="linkedin_footer"
            href="https://www.linkedin.com/in/yash596/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="LinkedIn"
          >
            <i className="devicon-linkedin-plain colored h-8 w-8"></i>
          </Link>
        </div>
      </div>
    </footer>
  )
}
