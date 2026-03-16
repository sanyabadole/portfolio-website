"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useFadeIn } from "@/hooks/useFadeIn";
import { ChevronDown, ExternalLink } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PUBLICATIONS } from "@/lib/constants";

function PublicationCard({
  title,
  venue,
  date,
  authors,
  abstract,
  link,
  linkLabel,
  index,
}: {
  title: string;
  venue: string;
  date: string;
  authors: string;
  abstract: string;
  link: string;
  linkLabel: string;
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
    >
      <Card className="glass overflow-hidden">
        <CardHeader>
          <CardTitle className="font-heading text-lg text-white">
            {title}
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            {venue}{date ? ` · ${date}` : ""}
          </p>
          <p className="text-xs text-amber">{authors}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          {abstract && (
            <div>
              <button
                type="button"
                onClick={() => setExpanded((e) => !e)}
                className="flex w-full items-center justify-between text-left text-sm text-muted-foreground hover:text-foreground"
              >
                <span>{expanded ? "Hide abstract" : "Show abstract"}</span>
                <ChevronDown
                  className={cn("h-4 w-4 transition-transform", expanded && "rotate-180")}
                />
              </button>
              {expanded && (
                <p className="mt-2 text-sm text-muted-foreground">{abstract}</p>
              )}
            </div>
          )}
          {link && !link.startsWith("#") && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: "sm", variant: "outline" }))}
            >
              <ExternalLink className="mr-1.5 h-4 w-4" />
              {linkLabel}
            </a>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function Publications() {
  const headingRef = useFadeIn<HTMLHeadingElement>(0.2);
  if (PUBLICATIONS.length === 0) {
    return (
      <section id="publications" className="scroll-mt-20 bg-navy py-24 px-4">
        <div className="mx-auto max-w-4xl">
          <h2 ref={headingRef} className="font-heading text-3xl font-bold text-white sm:text-4xl">
            Publications & Presentations
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 rounded-xl glass p-8 text-center text-muted-foreground"
          >
            Coming soon.
          </motion.p>
        </div>
      </section>
    );
  }

  return (
    <section id="publications" className="scroll-mt-20 bg-navy py-24 px-4">
      <div className="mx-auto max-w-4xl">
        <h2 ref={headingRef} className="font-heading text-3xl font-bold text-white sm:text-4xl">
          Publications & Presentations
        </h2>

        <div className="mt-12 space-y-6">
          {PUBLICATIONS.map((pub, i) => (
            <PublicationCard
              key={pub.title + pub.date}
              title={pub.title}
              venue={pub.venue}
              date={pub.date}
              authors={pub.authors}
              abstract={pub.abstract}
              link={pub.link}
              linkLabel={pub.linkLabel}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
