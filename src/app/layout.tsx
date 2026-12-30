import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Chikoma Sakala — Software Engineer, AI/ML, IT Support & Graphic Designer",
  description:
    "Portfolio of Chikoma Sakala (ICTAZ Licentiate Member). 2+ years in enterprise IT, 500+ LMS users, and 1M+ content reach across software engineering, AI/ML, IT systems, and graphic design.",
  metadataBase: new URL("https://chikoma-portfolio.vercel.app"),
  openGraph: {
    title: "Chikoma Sakala — Software Engineer, AI/ML, IT Support & Graphic Designer",
    description:
      "ICTAZ Licentiate Member uniting software engineering, AI/ML, enterprise IT support, and graphic design.",
    url: "https://chikoma-portfolio.vercel.app",
    siteName: "CHIKOMA.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chikoma Sakala — Software Engineer, AI/ML, IT Support & Graphic Designer",
    description:
      "ICTAZ Licentiate Member. 2+ Yrs Enterprise IT · 500+ LMS Users · 1M+ Content Reach.",
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('chikoma-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = stored ? stored === 'dark' : prefersDark;
    document.documentElement.classList.toggle('dark', isDark);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-fg font-sans transition-colors duration-150">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-3 focus:py-2 focus:bg-fg focus:text-bg focus:text-xs focus:font-mono focus:rounded-sm"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
