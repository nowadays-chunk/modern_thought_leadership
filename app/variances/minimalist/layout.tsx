import { Lato } from "next/font/google";

const lato = Lato({
    weight: ["100", "300", "400", "700"],
    subsets: ["latin"],
    variable: "--font-lato",
    display: "swap",
});

export default function MinimalistLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className={`${lato.variable}`}>
            {children}
        </div>
    );
}
