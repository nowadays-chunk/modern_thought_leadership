"use client";

import { useEffect, useState } from "react";

interface TOCItem {
    id: string;
    title: string;
}

export function TableOfContents({ items }: { items: TOCItem[] }) {
    const [activeId, setActiveId] = useState<string>("");

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id);
                    }
                });
            },
            { rootMargin: "0% 0% -80% 0%" }
        );

        items.forEach((item) => {
            const element = document.getElementById(item.id);
            if (element) {
                observer.observe(element);
            }
        });

        return () => {
            items.forEach((item) => {
                const element = document.getElementById(item.id);
                if (element) {
                    observer.unobserve(element);
                }
            });
        };
    }, [items]);

    return (
        <nav className="space-y-2">
            <p className="font-serif font-bold text-sm mb-4">Contents</p>
            <ul className="space-y-2 text-sm border-l border-border pl-4">
                {items.map((item) => (
                    <li key={item.id}>
                        <a
                            href={`#${item.id}`}
                            className={`block transition-colors hover:text-foreground ${activeId === item.id
                                    ? "text-foreground font-medium -ml-[17px] border-l-2 border-foreground pl-4"
                                    : "text-muted-foreground"
                                }`}
                        >
                            {item.title}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
