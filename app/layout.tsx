import { GeistSans } from "geist/font/sans";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://your-domain.com"),
  title: "Jayant — Full-stack & AI Developer",
  description: "I build full-stack & AI products with elegant UIs and practical automation.",
  openGraph: {
    title: "Jayant — Full-stack & AI Developer",
    description: "Projects, experience, and contact.",
    url: "https://your-domain.com",
    siteName: "Jayant",
    images: ["/og.png"],  // put og.png under /public
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jayant — Full-stack & AI Developer",
    description: "Projects, experience, and contact.",
    images: ["/og.png"],
  },
  icons: { icon: "/favicon.ico" },
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.className} dark`}>
      <body className="star min-h-screen antialiased selection:bg-accent/30 selection:text-white">
        <div className="mx-auto max-w-6xl px-5">{children}</div>
      </body>
    </html>
  );
}
