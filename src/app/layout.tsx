import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Nunito_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'U.S.A PIZZA | Premium Urban Pizza Experience',
  description: 'Indulge in U.S.A PIZZA, where gourmet flavors meet urban style. Experience cinematic cheese pulls, bold flavors, and an elite late-night hangout vibe.',
  keywords: ["pizza, gourmet pizza, urban pizza, U.S.A PIZZA, premium pizza, luxury pizza, best pizza, late night food, American pizza, pizza delivery, restaurant, dining"],
  openGraph: {
    "title": "U.S.A PIZZA | Premium Urban Pizza Experience",
    "description": "Indulge in U.S.A PIZZA, where gourmet flavors meet urban style. Experience cinematic cheese pulls, bold flavors, and an elite late-night hangout vibe.",
    "url": "https://usapizza.com",
    "siteName": "U.S.A PIZZA",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/neapolitan-spicy-pizza-with-ham-cheese-arugula-basil-tomatoes-pepperoni-pepper-sprayed-with-cheese_78826-2234.jpg",
        "alt": "Gourmet U.S.A PIZZA with cheese pull"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "U.S.A PIZZA | Premium Urban Pizza Experience",
    "description": "Indulge in U.S.A PIZZA, where gourmet flavors meet urban style. Experience cinematic cheese pulls, bold flavors, and an elite late-night hangout vibe.",
    "images": [
      "http://img.b2bpic.net/free-photo/neapolitan-spicy-pizza-with-ham-cheese-arugula-basil-tomatoes-pepperoni-pepper-sprayed-with-cheese_78826-2234.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${nunitoSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
