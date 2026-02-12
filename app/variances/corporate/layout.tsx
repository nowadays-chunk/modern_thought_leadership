import { Roboto } from "next/font/google";

const roboto = Roboto({
    weight: ["400", "500", "700"],
    subsets: ["latin"],
    variable: "--font-roboto",
    display: "swap",
});

export default function CorporateLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className={`${roboto.variable}`}>
            {children}
        </div>
    );
}
