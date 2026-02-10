
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ArticleCardProps {
    title: string;
    excerpt: string;
    category: string;
    slug: string;
    date: string;
    readTime: string;
}

export function ArticleCard({ title, excerpt, category, slug, date, readTime }: ArticleCardProps) {
    return (
        <Link href={`/article/${slug}`} className="group block h-full border border-border p-6 hover:border-foreground transition-colors bg-background">
            <div className="flex flex-col h-full justify-between space-y-4">
                <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs text-muted-foreground uppercase tracking-wider">
                        <span className="font-medium text-foreground">{category}</span>
                        <span>{date}</span>
                    </div>

                    <h3 className="font-serif text-2xl font-bold group-hover:underline decoration-1 underline-offset-4">
                        {title}
                    </h3>

                    <p className="text-muted-foreground text-sm leading-relaxed">
                        {excerpt}
                    </p>
                </div>

                <div className="flex items-center justify-between pt-4 mt-auto border-t border-dashed border-border group-hover:border-transparent transition-colors">
                    <span className="text-xs font-medium text-muted-foreground">{readTime}</span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                </div>
            </div>
        </Link>
    );
}
