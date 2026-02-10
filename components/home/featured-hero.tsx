
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FeaturedHero() {
    return (
        <section className="relative w-full py-24 md:py-32 lg:py-40 bg-background overflow-hidden border-b border-border">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-8 z-10">
                    <div className="inline-flex items-center rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium backdrop-blur-sm">
                        <span>Featured in Strategy</span>
                    </div>
                    <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
                        The Architecture of <span className="text-muted-foreground">Digital Silence</span>.
                    </h1>
                    <p className="max-w-[600px] text-lg text-muted-foreground md:text-xl font-light leading-relaxed">
                        In an era of noise, the most valuable commodity is focus. How design systems can reclaim attention and foster deep work.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <Link
                            href="/article/digital-silence"
                            className="inline-flex items-center justify-center rounded-md bg-foreground px-8 py-3 text-sm font-medium text-background hover:bg-foreground/90 transition-colors group"
                        >
                            Read Essay
                            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            href="/strategy"
                            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-8 py-3 text-sm font-medium hover:bg-muted hover:text-foreground transition-colors"
                        >
                            View Collection
                        </Link>
                    </div>
                </div>

                <div className="relative h-[400px] lg:h-[600px] w-full bg-muted rounded-lg overflow-hidden flex items-center justify-center group cursor-pointer">
                    {/* Abstract Visual Placeholder */}
                    <div className="absolute inset-0 bg-gradient-to-br from-muted-foreground/10 to-muted-foreground/5 transition-opacity group-hover:opacity-80" />
                    <div className="text-9xl font-serif text-muted-foreground/20 font-bold select-none group-hover:scale-105 transition-transform duration-700">
                        Aa
                    </div>
                    <div className="absolute bottom-6 right-6 text-xs text-muted-foreground font-mono">
                        Fig 01. Typographic Hierarchy
                    </div>
                </div>
            </div>
        </section>
    );
}
