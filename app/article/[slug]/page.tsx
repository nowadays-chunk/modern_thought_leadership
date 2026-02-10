import { ReadingProgress } from "@/components/article/reading-progress";
import { TableOfContents } from "@/components/article/table-of-contents";
import { NavBar } from "@/components/layout/nav-bar";
import { Footer } from "@/components/layout/footer";
import { Clock, Calendar, Share2, Bookmark } from "lucide-react";

export default function ArticlePage() {
    const tocItems = [
        { id: "introduction", title: "Introduction" },
        { id: "the-problem", title: "The Problem of Noise" },
        { id: "design-principles", title: "Design Principles" },
        { id: "conclusion", title: "Conclusion" },
    ];

    return (
        <div className="flex min-h-screen flex-col bg-background font-sans">
            <ReadingProgress />
            <NavBar />

            <main className="flex-1">
                <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-5xl text-center space-y-8">
                    <div className="flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground uppercase tracking-wider">
                        <span className="text-foreground">Strategy</span>
                        <span>•</span>
                        <span>Oct 12, 2025</span>
                    </div>

                    <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
                        The Architecture of Digital Silence
                    </h1>

                    <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-light leading-relaxed">
                        In an era of noise, the most valuable commodity is focus. How design systems can reclaim attention and foster deep work.
                    </p>

                    <div className="flex items-center justify-center gap-6 pt-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <div className="h-10 w-10 rounded-full bg-muted overflow-hidden">
                                {/* Author Avatar Placeholder */}
                                <div className="h-full w-full bg-gradient-to-br from-gray-200 to-gray-400" />
                            </div>
                            <div className="text-left">
                                <div className="font-medium text-foreground">Alex Volder</div>
                                <div className="text-xs">Editor-in-Chief</div>
                            </div>
                        </div>
                        <div className="border-l border-border h-8 mx-2" />
                        <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" /> 12 min read
                        </div>
                    </div>
                </header>

                <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 pb-24">
                    {/* Sidebar / TOC */}
                    <aside className="hidden lg:block lg:col-span-3 sticky top-32 self-start h-[calc(100vh-8rem)]">
                        <TableOfContents items={tocItems} />

                        <div className="mt-12 space-y-4">
                            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">Share</p>
                            <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors w-full">
                                <Share2 className="h-4 w-4" /> Share Article
                            </button>
                            <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors w-full">
                                <Bookmark className="h-4 w-4" /> Save for Later
                            </button>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <article className="lg:col-span-7 prose prose-lg prose-slate dark:prose-invert max-w-none">
                        <p className="lead text-2xl font-serif leading-relaxed" id="introduction">
                            We are drowning in information but starving for wisdom. The modern web interface has become a cacophony of notifications, banners, and infinite scrolls designed to fracture our attention rather than sustain it.
                        </p>

                        <p>
                            Every pixel on a screen competes for the user's eye. In this economy of attention, "silence"—the deliberate use of negative space and restraint—is not an absence of content, but a luxury feature. It signifies respect for the user's cognitive load.
                        </p>

                        <h2 id="the-problem" className="font-serif text-3xl font-bold mt-12 mb-6">The Problem of Noise</h2>
                        <p>
                            Cognitive overhead is the tax we pay for poorly designed systems. When an interface presents too many options, too much contrast, or too much movement, the brain must work harder to filter the signal from the noise. This state of constant micro-decision making depletes willpower and focus.
                        </p>
                        <blockquote className="border-l-4 border-foreground pl-6 italic text-xl my-8 text-muted-foreground font-serif">
                            "Good design is as little design as possible." — Dieter Rams
                        </blockquote>
                        <p>
                            This principle, while often cited, is rarely practiced in the context of ad-driven revenue models that prioritize time-on-page over quality-of-thought.
                        </p>

                        <div className="my-12 p-8 bg-muted rounded-lg">
                            <h4 className="text-lg font-bold mb-2">Key Insight</h4>
                            <p className="m-0 text-sm">Reducing visual complexity by 20% can increase reading comprehension by up to 35% in long-form digital content.</p>
                        </div>

                        <h2 id="design-principles" className="font-serif text-3xl font-bold mt-12 mb-6">Design Principles for Silence</h2>
                        <p>
                            To build digital silence, we must return to the fundamentals of Swiss Design and applies them to the interactive medium:
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong>Grid Systems:</strong> Rigid structures create predictable rhythms that allow the eye to rest.</li>
                            <li><strong>Typography as Structure:</strong> Using type size and weight to delineate hierarchy instead of lines and boxes.</li>
                            <li><strong>Negative Space:</strong> Treating whitespace as an active element, not passive background.</li>
                        </ul>

                        <h2 id="conclusion" className="font-serif text-3xl font-bold mt-12 mb-6">Conclusion</h2>
                        <p>
                            The future of premium digital content lies not in more features, but in better editing. By subtracting the non-essential, we allow the essential to speak. Editorial minimalism is not just an aesthetic choice; it is an ethical stance on how we treat human attention.
                        </p>
                    </article>

                    {/* Right Column / Metadata (Optional) */}
                    <aside className="hidden lg:block lg:col-span-2 sticky top-32 self-start">
                        {/* Could add related articles or footnotes here */}
                    </aside>
                </div>
            </main>

            <Footer />
        </div>
    );
}
