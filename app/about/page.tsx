import { NavBar } from "@/components/layout/nav-bar";
import { Footer } from "@/components/layout/footer";
import { NewsletterCTA } from "@/components/home/newsletter-cta";
import { Target, Zap } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="flex min-h-screen flex-col font-sans">
            <NavBar />
            <main className="flex-1">
                {/* Hero Section */}
                <section className="py-24 md:py-32 lg:py-40 border-b border-border">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center space-y-8">
                        <div className="inline-flex items-center rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium backdrop-blur-sm">
                            <span>Our Philosophy</span>
                        </div>
                        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
                            Clarity in a noisy world.
                        </h1>
                        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-light leading-relaxed">
                            We believe that true insight requires silence. In an economy of attention, we choose to offer depth, rigor, and respect for your time.
                        </p>
                    </div>
                </section>

                {/* Mission Section */}
                <section className="py-24 bg-background">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                        <div className="space-y-6">
                            <h2 className="font-serif text-3xl md:text-4xl font-bold">Signal, not noise.</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                The modern web is a cacophony of notifications, clickbait, and infinite scrolls. We are building an antidote. A space where ideas have room to breathe, and where reading is not a battle for focus, but a practice of thinking.
                            </p>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Our content isn't optimized for algorithms; it's optimized for human intellect. We prioritize "slow content"—essays that are researched, fact-checked, and crafted with care.
                            </p>
                        </div>
                        <div className="space-y-6">
                            <div className="grid gap-8">
                                <div className="space-y-2">
                                    <div className="h-10 w-10 flex items-center justify-center rounded-full bg-muted">
                                        <Target className="h-5 w-5 text-foreground" />
                                    </div>
                                    <h3 className="text-xl font-bold">Deep Work</h3>
                                    <p className="text-muted-foreground">We publish fewer pieces, but each one is designed to be a definitive resource on its topic.</p>
                                </div>
                                <div className="space-y-2">
                                    <div className="h-10 w-10 flex items-center justify-center rounded-full bg-muted">
                                        <Zap className="h-5 w-5 text-foreground" />
                                    </div>
                                    <h3 className="text-xl font-bold">Zero Distractions</h3>
                                    <p className="text-muted-foreground">No pop-ups. No sticky videos. Just text, distinct typography, and the respect your attention deserves.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Team Section */}
                <section className="py-24 border-t border-border bg-muted/30">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="mb-16 max-w-2xl">
                            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">The Editorial Board</h2>
                            <p className="text-lg text-muted-foreground">
                                Our contributors are industry practitioners, academics, and strategists who are shaping the future of their fields.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {/* Team Member 1 */}
                            <div className="group space-y-4">
                                <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden relative">
                                    {/* Placeholder generic avatar */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-gray-300 to-gray-500" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold">Alex Volder</h3>
                                    <div className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Editor-in-Chief</div>
                                    <p className="text-muted-foreground">Former Strategy Director at TechCorp. Writing about the intersection of design and business.</p>
                                </div>
                            </div>

                            {/* Team Member 2 */}
                            <div className="group space-y-4">
                                <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden relative">
                                    <div className="absolute inset-0 bg-gradient-to-br from-slate-300 to-slate-500" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold">Sarah Chen</h3>
                                    <div className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Senior Technology Editor</div>
                                    <p className="text-muted-foreground">PhD in Computer Science. Analyzing the impact of AI on creative workflows.</p>
                                </div>
                            </div>

                            {/* Team Member 3 */}
                            <div className="group space-y-4">
                                <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden relative">
                                    <div className="absolute inset-0 bg-gradient-to-br from-zinc-300 to-zinc-500" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold">Marcus Thorne</h3>
                                    <div className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Design Critic</div>
                                    <p className="text-muted-foreground">Award-winning architect turned digital product designer. Obsessed with typography.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <NewsletterCTA />
            </main>
            <Footer />
        </div>
    );
}
