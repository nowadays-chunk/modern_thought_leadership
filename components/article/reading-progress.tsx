"use client";

import { useEffect, useState } from "react";

export function ReadingProgress() {
    const [completion, setCompletion] = useState(0);

    useEffect(() => {
        const updateScrollCompletion = () => {
            const currentProgress = window.scrollY;
            const scrollHeight = document.body.scrollHeight - window.innerHeight;
            if (scrollHeight) {
                setCompletion(
                    Number((currentProgress / scrollHeight).toFixed(2)) * 100
                );
            }
        };

        window.addEventListener("scroll", updateScrollCompletion);

        return () => {
            window.removeEventListener("scroll", updateScrollCompletion);
        };
    }, []);

    return (
        <span
            style={{ transform: `translateX(${completion - 100}%)` }}
            className="fixed top-0 w-full h-1 bg-foreground z-50 transition-transform duration-150 ease-out"
        />
    );
}
