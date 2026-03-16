import Link from "next/link";
import { Dna, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-navy px-4">
      <Dna className="h-24 w-24 text-amber/50 animate-pulse" />
      <h1 className="mt-6 font-heading text-4xl font-bold text-white">
        404 — Sequence Not Found
      </h1>
      <p className="mt-2 max-w-md text-center text-muted-foreground">
        This page might have been spliced out of the genome. Double-check the
        URL or head back to the start.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center rounded-lg bg-amber px-6 py-2.5 text-void font-medium hover:bg-amber/90"
      >
        <Home className="mr-2 h-4 w-4" />
        Back to Home
      </Link>
    </div>
  );
}
