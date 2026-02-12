import { Inter } from 'next/font/google';

const inter = Inter({
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-inter',
});

export default function ModernDarkLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className={`${inter.variable} font-sans min-h-screen bg-[#0F0F12] text-gray-300 antialiased`}>
            {children}
        </div>
    );
}
