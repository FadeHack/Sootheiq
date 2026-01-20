import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const defaultUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(defaultUrl),
  title: {
    default: "SootheIQ - Your Safe Space for Emotional Well-Being",
    template: "%s | SootheIQ",
  },
  description:
    "Find comfort, support, and understanding through empathetic AI-powered conversations. SootheIQ provides 24/7 emotional support in a safe, judgment-free space.",
  keywords: [
    "emotional support",
    "mental health",
    "AI companion",
    "therapy",
    "heartbreak support",
    "emotional well-being",
    "safe space",
  ],
  authors: [{ name: "SootheIQ Team" }],
  creator: "SootheIQ",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
    shortcut: "/favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: defaultUrl,
    title: "SootheIQ - Your Safe Space for Emotional Well-Being",
    description:
      "Find comfort and support through empathetic AI-powered conversations. Available 24/7 in a safe, judgment-free space.",
    siteName: "SootheIQ",
    images: [
      {
        url: "/logo-lightmode.png",
        width: 1200,
        height: 630,
        alt: "SootheIQ Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SootheIQ - Your Safe Space for Emotional Well-Being",
    description:
      "Find comfort and support through empathetic AI-powered conversations. Available 24/7.",
    images: ["/logo-lightmode.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  display: "swap",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
