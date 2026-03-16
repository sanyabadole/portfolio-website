"use client";

import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { SITE } from "@/lib/constants";

const FOOTER_LINKS = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-blush/10 bg-void py-12 px-4">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          © {year} {SITE.name}. All rights reserved.
        </p>
        <nav className="flex flex-wrap items-center justify-center gap-6">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-amber"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex gap-4">
          {!SITE.githubUsername.startsWith("[") && (
            <a
              href={`https://github.com/${SITE.githubUsername}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-amber"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
          )}
          {!SITE.linkedInUrl.startsWith("[") && (
            <a
              href={SITE.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-amber"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          )}
          {!SITE.email.startsWith("[") && (
            <a
              href={`mailto:${SITE.email}`}
              className="text-muted-foreground transition-colors hover:text-amber"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          )}
        </div>
      </div>
      <p className="mt-8 text-center text-xs text-muted-foreground">
        Built with Next.js & ❤️ by {SITE.name}
      </p>
    </footer>
  );
}
