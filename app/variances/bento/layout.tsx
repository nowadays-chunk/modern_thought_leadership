// import { Plus_Jakarta_Sans } from 'next/font/google';

// const jakarta = Plus_Jakarta_Sans({
//     subsets: ['latin'],
//     display: 'swap',
//     variable: '--font-jakarta',
// });

export default function BentoLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className={`font-sans min-h-screen bg-[#F2F4F8] text-slate-800 p-4 md:p-8`}>
            {children}
        </div>
    );
}
