import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "BandarInsight - Baca Pikiran Bandar Saham dalam 30 Detik",
    description: "Platform intelijen saham berbasis AI yang menerjemahkan data broker summary menjadi insight yang mudah dipahami.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="id" suppressHydrationWarning>
            <body className="antialiased" suppressHydrationWarning>
                {children}
            </body>
        </html>
    );
}
