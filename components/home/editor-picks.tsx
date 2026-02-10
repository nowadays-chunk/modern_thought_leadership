
import Link from "next/link";
import { MoveUpRight } from "lucide-react";

const picks = [
    {
        category: "AI & Society",
        title: "The Ethics of Synthetic Memory",
        excerpt: "When algorithms reconstruct our past, who owns the narrative?",
        slug: "synthetic-memory",
        date: "Oct 12, 2025"
    },
    {
        category: "Product",
        title: "Design as a Political Act",
        excerpt: "Every interface choice is a vote for a specific kind of future.",
        slug: "design-political",
        date: "Oct 08, 2025"
    },
    {
        category: "Philosophy",
        title: "Beyond the Metaphor of the Machine",
        excerpt: "Reimagining organizations as living ecosystems rather than factories.",
        slug: "beyond-machine",
        date: "Sep 29, 2025"
    }
];

export function EditorPicks() {
    return (
        <section className="py-24 border-b border-border bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-12">
                    <h2 className="font-serif text-3xl md:text-4xl font-bold">Editor's Picks</h2>
                    <Link href="/picks" className="hidden md:flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                        View Archive <MoveUpRight className="ml-1 h-3 w-3" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                    {picks.map((pick) => (
                        <Link key={pick.slug} href={`/article/${pick.slug}`} className="group block space-y-4">
                            <div className="space-y-2">
                                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{pick.category}</div>
                                <h3 className="text-xl md:text-2xl font-serif font-bold group-hover:text-muted-foreground transition-colors leading-tight">
                                    {pick.title}
                                </h3>
                                <p className="text-muted-foreground line-clamp-3 text-sm leading-relaxed">
                                    {pick.excerpt}
                                </p>
                            </div>
                            <div className="pt-4 flex items-center text-xs font-medium text-muted-foreground group-hover:underline">
                                Read Article
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
