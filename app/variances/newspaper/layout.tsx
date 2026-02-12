import { UnifrakturMaguntia, Crimson_Text } from "next/font/google";

const unifraktur = UnifrakturMaguntia({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-unifraktur",
    display: "swap",
});

const crimson = Crimson_Text({
    weight: ["400", "700"],
    subsets: ["latin"],
    variable: "--font-crimson",
    display: "swap",
});

export default function NewspaperLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className={`${unifraktur.variable} ${crimson.variable}`}>
            {children}
        </div>
    );
}
