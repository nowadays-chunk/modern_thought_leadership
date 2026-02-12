import { Poppins } from "next/font/google";

const poppins = Poppins({
    weight: ["400", "700", "900"],
    subsets: ["latin"],
    variable: "--font-poppins",
    display: "swap",
});

export default function CreativeLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className={`${poppins.variable}`}>
            {children}
        </div>
    );
}
