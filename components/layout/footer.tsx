
import Link from "next/link";

export function Footer() {
    return (
        <footer className="w-full border-t border-border bg-muted/40 py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="space-y-4">
                    <h3 className="font-serif text-xl font-bold">MindFlow.</h3>
                    <p className="text-sm text-muted-foreground max-w-xs">
                        Exploring the intersection of technology, philosophy, and design. Curated thoughts for the modern leader.
                    </p>
                </div>

                <div>
                    <h4 className="font-semibold mb-4">Content</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                        <li><Link href="/strategy" className="hover:text-foreground">Strategy</Link></li>
                        <li><Link href="/ai" className="hover:text-foreground">Artificial Intelligence</Link></li>
                        <li><Link href="/design" className="hover:text-foreground">Product & Design</Link></li>
                        <li><Link href="/culture" className="hover:text-foreground">Culture & Society</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-semibold mb-4">Company</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                        <li><Link href="/about" className="hover:text-foreground">About Us</Link></li>
                        <li><Link href="/manifesto" className="hover:text-foreground">Manifesto</Link></li>
                        <li><Link href="/authors" className="hover:text-foreground">Authors</Link></li>
                        <li><Link href="/contact" className="hover:text-foreground">Contact</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-semibold mb-4">Stay Updated</h4>
                    <div className="flex flex-col gap-2">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="px-3 py-2 text-sm border border-input bg-background rounded-md focus:outline-none focus:ring-1 focus:ring-foreground"
                        />
                        <button className="px-3 py-2 text-sm font-medium bg-foreground text-background rounded-md hover:bg-foreground/90 transition-colors">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>
            <div className="container mx-auto mt-12 px-4 sm:px-6 lg:px-8 border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
                <p>© {new Date().getFullYear()} MindFlow. All rights reserved.</p>
                <div className="flex gap-4">
                    <Link href="/privacy" className="hover:text-foreground">Privacy Policy</Link>
                    <Link href="/terms" className="hover:text-foreground">Terms of Service</Link>
                </div>
            </div>
        </footer>
    );
}
