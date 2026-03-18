import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { draftMode } from "next/headers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PreviewBar } from "@/components/preview/PreviewBar";
import { buildMetadata, metadataBase } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const sharedMetadata = buildMetadata();

export const metadata: Metadata = {
  metadataBase,
  ...sharedMetadata,
  title: {
    default: siteConfig.defaultTitle,
    template: `%s | ${siteConfig.name}`,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isEnabled } = await draftMode();

  return (
    <html lang="en">
      <body className={`${manrope.variable} ${fraunces.variable} min-h-screen font-sans text-foreground`}>
        <div className="relative flex min-h-screen flex-col overflow-x-hidden">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        {isEnabled && <PreviewBar />}
      </body>
    </html>
  );
}
