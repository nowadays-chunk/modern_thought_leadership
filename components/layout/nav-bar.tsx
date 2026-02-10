"use client";

import Link from "next/link";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";

export function NavBar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-2">
                    <Link href="/" className="font-serif text-2xl font-bold tracking-tighter">
                        Mind<span className="text-muted-foreground">Flow</span>.
                    </Link>
                </div>

                <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
                    <Link href="/strategy" className="hover:text-foreground transition-colors">Strategy</Link>
                    <Link href="/ai" className="hover:text-foreground transition-colors">AI & Future</Link>
                    <Link href="/design" className="hover:text-foreground transition-colors">Design</Link>
                    <Link href="/culture" className="hover:text-foreground transition-colors">Culture</Link>
                    <Link href="/about" className="hover:text-foreground transition-colors">About</Link>
                </div>

                <div className="flex items-center gap-4">
                    <button className="p-2 hover:bg-muted rounded-full transition-colors" aria-label="Search">
                        <Search className="h-5 w-5" />
                    </button>
                    <button
                        className="md:hidden p-2 hover:bg-muted rounded-full transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Menu"
                    >
                        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden border-t border-border bg-background">
                    <div className="px-4 py-4 space-y-4">
                        <Link href="/strategy" className="block text-sm font-medium hover:text-muted-foreground">Strategy</Link>
                        <Link href="/ai" className="block text-sm font-medium hover:text-muted-foreground">AI & Future</Link>
                        <Link href="/design" className="block text-sm font-medium hover:text-muted-foreground">Design</Link>
                        <Link href="/culture" className="block text-sm font-medium hover:text-muted-foreground">Culture</Link>
                        <Link href="/about" className="block text-sm font-medium hover:text-muted-foreground">About</Link>
                    </div>
                </div>
            )}
        </nav>
    );
}
