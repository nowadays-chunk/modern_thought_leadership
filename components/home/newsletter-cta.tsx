
export function NewsletterCTA() {
    return (
        <section className="py-24 bg-muted/30 border-b border-border">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center space-y-8">
                <h2 className="font-serif text-3xl md:text-5xl font-bold">
                    Join the intellectual vanguard.
                </h2>
                <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
                    Get our weekly digest of curated essays on strategy, design, and the future of work. No noise, just signal.
                </p>

                <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                    <input
                        type="email"
                        placeholder="email@example.com"
                        className="flex-1 px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-foreground"
                        required
                    />
                    <button
                        type="submit"
                        className="px-6 py-3 bg-foreground text-background font-medium rounded-md hover:bg-foreground/90 transition-colors whitespace-nowrap"
                    >
                        Subscribe Free
                    </button>
                </form>
                <p className="text-xs text-muted-foreground">
                    Join 85,000+ readers. Unsubscribe anytime.
                </p>
            </div>
        </section>
    );
}
