import type { Metadata } from "next";
import { Lora, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SocialSidebarLeft } from "@/components/layout/SocialSidebarLeft";
import { EmailSidebarRight } from "@/components/layout/EmailSidebarRight";
import { HeaderNav } from "@/components/layout/HeaderNav";
import { ThemeProvider } from "@/components/common/ThemeProvider";

const serifFont = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Parama's Space | Parama Rawidya",
  description:
    "Personal portfolio of Parama Rawidya. Focused on Web Development, Cyber Security, and Cloud technologies.",
  icons: {
    icon: [
      { url: "/logo.png?v=3", type: "image/png" },
      { url: "/icon.png?v=3", type: "image/png" },
      { url: "/favicon.ico?v=3" },
    ],
    shortcut: "/logo.png?v=3",
    apple: "/logo.png?v=3",
  },
  keywords: [
    "Parama Rawidya",
    "Portfolio",
    "Software Engineer",
    "Penetration Tester",
    "Cyber Security",
    "Fullstack Developer",
    "Next.js",
  ],
  authors: [{ name: "Parama Rawidya" }],
  openGraph: {
    title: "Parama's Space | Parama Rawidya",
    description:
      "Personal portfolio of Parama Rawidya. Focused on Web Development, Cyber Security, and Cloud technologies.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Parama's Space | Parama Rawidya",
    description:
      "Personal portfolio of Parama Rawidya. Focused on Web Development, Cyber Security, and Cloud technologies.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serifFont.variable} ${sansFont.variable} scroll-smooth`} suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/png" href="/logo.png?v=3" />
        <link rel="shortcut icon" type="image/png" href="/logo.png?v=3" />
        <link rel="apple-touch-icon" href="/logo.png?v=3" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (saved === 'dark' || (!saved && prefersDark)) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 selection:bg-amber-100 selection:text-amber-900 dark:selection:bg-amber-900/40 dark:selection:text-amber-200 min-h-screen transition-colors duration-200">
        <ThemeProvider>
          {/* Left Fixed Social Dock (Desktop) */}
          <SocialSidebarLeft />

          {/* Right Fixed Rotated Email Dock (Desktop) */}
          <EmailSidebarRight />

          {/* Top Sticky Navigation with Music Indicator & Theme Toggle */}
          <HeaderNav />

          {/* Main Page Content */}
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
