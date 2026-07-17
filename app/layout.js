import { Newsreader, Manrope } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "GIHPD – Global Institute of Human Potential Development",
    template: "%s | GIHPD",
  },
  description:
    "GIHPD (Global Institute of Human Potential Development) — Dr. V. Mohan Das, Author, Entrepreneur & Trainer. Shaping Future Entrepreneurs Through Knowledge & Vision. Keynote speaker, strategist, and published author based in Kerala, India.",
  keywords: [
    "GIHPD",
    "Global Institute of Human Potential Development",
    "Dr. V. Mohan Das",
    "Dr Mohan Das Kerala",
    "Author Kerala",
    "Entrepreneur India",
    "Trainer",
    "Keynote Speaker",
    "Leadership",
    "Strategy",
    "Successful Entrepreneurship",
    "Publications",
    "Human Potential Development",
    "Business Coach India",
  ],
  authors: [{ name: "Dr. V. Mohan Das" }],
  creator: "Dr. V. Mohan Das",
  publisher: "Global Institute of Human Potential Development",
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
    url: "https://gihpd.com",
    siteName: "GIHPD – Global Institute of Human Potential Development",
    title: "GIHPD – Global Institute of Human Potential Development",
    description:
      "Dr. V. Mohan Das — Author, Entrepreneur & Trainer. Shaping Future Entrepreneurs Through Knowledge & Vision.",
    images: [
      {
        url: "https://r2.fivemanage.com/p7kQtWA6MKLoKEvkBYAOd/HeroPic.png",
        width: 1200,
        height: 630,
        alt: "Dr. V. Mohan Das – GIHPD",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GIHPD – Global Institute of Human Potential Development",
    description:
      "Dr. V. Mohan Das — Author, Entrepreneur & Trainer. Shaping Future Entrepreneurs Through Knowledge & Vision.",
    images: ["https://r2.fivemanage.com/p7kQtWA6MKLoKEvkBYAOd/HeroPic.png"],
  },
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  verification: {
    google: "fUPBc6adx4yXy98Xx2jMBA-OcHJLGp_XVKKeiMjiQvs",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Global Institute of Human Potential Development",
  alternateName: "GIHPD",
  url: "https://gihpd.com",
  logo: "https://gihpd.com/favicon.png",
  description:
    "GIHPD (Global Institute of Human Potential Development) is led by Dr. V. Mohan Das — Author, Entrepreneur & Trainer dedicated to shaping future entrepreneurs.",
  founder: {
    "@type": "Person",
    name: "Dr. V. Mohan Das",
    jobTitle: "Author, Entrepreneur & Trainer",
    knowsAbout: [
      "Entrepreneurship",
      "Leadership",
      "Strategic Management",
      "Human Potential Development",
    ],
  },
  sameAs: [],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${newsreader.variable} ${manrope.variable} antialiased`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
