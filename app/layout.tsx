import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, DM_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import { SITE } from "@/lib/constants";
import { AppProviders } from "@/components/providers/AppProviders";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400"],
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  weight: ["300", "400"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: `${SITE.name} | ${SITE.title}`,
  description:
    "Personal portfolio of Sanya Badole — MS Bioinformatics, Drug Discovery & Single-Cell Genomics. Projects, experience, and contact.",
  openGraph: {
    title: `${SITE.name} | ${SITE.title}`,
    description:
      "Personal portfolio of Sanya Badole — MS Bioinformatics, Drug Discovery & Single-Cell Genomics.",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | ${SITE.title}`,
    description: "MS Bioinformatics | Drug Discovery & Single-Cell Genomics",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${cormorant.variable} ${dmSans.variable} ${dmMono.variable} font-sans antialiased cursor-none`}
      >
        <AppProviders>
          {children}
          <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: "var(--color-cosmos)",
              color: "var(--color-white)",
              border: "1px solid rgba(232,193,200,0.2)",
            },
          }}
        />
        </AppProviders>
      </body>
    </html>
  );
}
