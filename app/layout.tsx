import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], weight: ["300", "400", "600", "700", "900"] });

export const metadata: Metadata = {
    title: "Smoodh by Parlé Agro | Smooth Sips, Bold Flavors",
    description: "Experience the premium scrollytelling of Smoodh flavoured milk and lassi.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={outfit.className}>{children}</body>
        </html>
    );
}
