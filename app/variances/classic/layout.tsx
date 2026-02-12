import { Merriweather } from 'next/font/google';

const merriweather = Merriweather({
    weight: ['300', '400', '700', '900'],
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-merriweather',
});

export default function ClassicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className={`${merriweather.variable} font-serif min-h-screen bg-[#FDFBF7] text-[#1A1A1A]`}>
            {children}
        </div>
    );
}
