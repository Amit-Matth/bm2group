import "./globals.css";
import PageTransition from "../components/PageTransition";

export const metadataBase = new URL("https://bm2group.in");

export const metadata = {
  title: {
    default: "BM2 Group – Think Beyond Business | Building New Ventures",
    template: "%s | BM2 Group",
  },
  description: "BM2 Group is a growing business group building ventures across technology, innovation, gifting and digital platforms. Discover our vision, ventures and what we're building.",
  keywords: [
    "BM2 Group",
    "BM2 Global",
    "Business Group",
    "Emerging Business Group",
    "Innovative Business Ventures",
    "Technology and Innovation",
    "Digital Ventures",
    "Entrepreneurship"
  ],
  authors: [{ name: "BM2 Group" }],
  creator: "BM2 Group",
  publisher: "BM2 Group",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://bm2group.in",
    siteName: "BM2 Group",
    title: "BM2 Group – Think Beyond Business | Building New Ventures",
    description: "BM2 Group is a growing business group building ventures across technology, innovation, gifting and digital platforms. Discover our vision, ventures and what we're building.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BM2 Group – Think Beyond Business",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BM2 Group – Think Beyond Business | Building New Ventures",
    description: "BM2 Group is a growing business group building ventures across technology, innovation, gifting and digital platforms.",
    images: ["/og-image.jpg"],
    creator: "@bm2group",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

// Runs before paint so there is no flash of the wrong theme (default: dark)
const themeScript = `(function(){try{var t=localStorage.getItem('bm2-theme');if(!t){t='dark'}document.documentElement.setAttribute('data-theme',t)}catch(e){document.documentElement.setAttribute('data-theme','dark')}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Allura&family=Great+Vibes&family=Outfit:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600&family=Space+Grotesk:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <PageTransition />
      </body>
    </html>
  );
}
