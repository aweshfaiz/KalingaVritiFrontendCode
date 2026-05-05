import type { Metadata } from 'next';
import { Inter, Playfair_Display, Dancing_Script } from 'next/font/google';
import './globals.css';
import { Inknut_Antiqua } from "next/font/google";

const inknut = Inknut_Antiqua({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-inknut",
  display: "swap",
});


const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
});

const playfair = Playfair_Display({
    subsets: ['latin'],
    variable: '--font-playfair',
    display: 'swap',
});

const dancingScript = Dancing_Script({
    subsets: ['latin'],
    variable: '--font-dancing',
    display: 'swap',
});

export const metadata: Metadata = {
    title: 'Kalinga Vriti',
    description: 'Preserving culture, Empowering artists, Building legacy',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
<body className={`${inter.variable} ${playfair.variable} ${dancingScript.variable} ${inknut.variable} font-sans`}>
                {children}
            </body>
        </html>
    );
}
