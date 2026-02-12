import { Archivo_Black, Space_Mono } from "next/font/google";

const archivo = Archivo_Black({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-archivo",
    display: "swap",
});

const spaceMono = Space_Mono({
    weight: ["400", "700"],
    subsets: ["latin"],
    variable: "--font-space-mono",
    display: "swap",
});

export default function BrutalistLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className={`${archivo.variable} ${spaceMono.variable}`}>
            {children}
        </div>
    );
}
