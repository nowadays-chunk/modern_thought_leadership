import { Lora, Nunito } from "next/font/google";

const lora = Lora({
    subsets: ["latin"],
    variable: "--font-lora",
    display: "swap",
});

const nunito = Nunito({
    subsets: ["latin"],
    variable: "--font-nunito",
    display: "swap",
});

export default function NatureLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className={`${lora.variable} ${nunito.variable}`}>
            {children}
        </div>
    );
}
