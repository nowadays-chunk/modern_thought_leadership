
import Link from "next/link";
import { Clock } from "lucide-react";

const insights = [
    {
        id: 1,
        title: "The Death of the Nav Bar",
        category: "UX/UI",
        readTime: "6 min read",
        summary: "Why gestural interfaces are making traditional navigation obsolete.",
    },
    {
        id: 2,
        title: "Algorithmic Monoculture",
        category: "Culture",
        readTime: "8 min read",
        summary: "How recommendation engines are flattening human creativity.",
    },
    {
        id: 3,
        title: "The Quiet Manager",
        category: "Leadership",
        readTime: "5 min read",
        summary: "Leading without being the loudest voice in the room.",
    },
    {
        id: 4,
        title: "Sustainable Digital Ecosystems",
        category: "Ecology",
        readTime: "12 min read",
        summary: "Reducing the carbon footprint of our digital infrastructure.",
    }
];

export function LatestInsights() {
    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-4 space-y-6">
                    <h2 className="font-serif text-3xl font-bold sticky top-24">Latest Insights</h2>
                    <p className="text-muted-foreground">
                        A chronological stream of our thinking.
                    </p>
                </div>

                <div className="lg:col-span-8 space-y-12">
                    {insights.map((insight) => (
                        <article key={insight.id} className="group border-b border-border pb-12 last:border-0">
                            <div className="flex items-center gap-3 text-xs font-medium text-muted-foreground mb-3">
                                <span className="text-foreground">{insight.category}</span>
                                <span>•</span>
                                <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {insight.readTime}</span>
                            </div>
                            <Link href={`/insight/${insight.id}`} className="block group-hover:opacity-80 transition-opacity">
                                <h3 className="font-serif text-2xl md:text-3xl font-bold mb-3">{insight.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">{insight.summary}</p>
                            </Link>
                        </article>
                    ))}

                    <div className="pt-8">
                        <button className="w-full py-4 border border-border text-sm font-medium hover:bg-muted transition-colors uppercase tracking-widest">
                            Load More
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
