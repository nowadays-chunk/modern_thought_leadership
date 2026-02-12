import { Share_Tech_Mono } from "next/font/google";

const shareTechMono = Share_Tech_Mono({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-share-tech-mono",
    display: "swap",
});

export default function CyberLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className={`${shareTechMono.variable}`}>
            {children}
        </div>
    );
}
