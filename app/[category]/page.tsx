
import { NavBar } from "@/components/layout/nav-bar";
import { Footer } from "@/components/layout/footer";
import { CategoryHeader } from "@/components/category/category-header";
import { ArticleCard } from "@/components/ui/article-card";
import { notFound } from "next/navigation";

// Mock data store
const categories: Record<string, { title: string; description: string }> = {
    strategy: {
        title: "Strategy",
        description: "Analyzing the mechanics of decision making, competitive advantage, and long-term thinking in uncertainty."
    },
    ai: {
        title: "Artificial Intelligence",
        description: "Exploring the intersection of machine cognition and human creativity. Ethics, alignment, and the future of intelligence."
    },
    design: {
        title: "Design",
        description: "Crafting clarity from chaos. Systems thinking, typography, and the philosophy of user experience."
    },
    culture: {
        title: "Culture & Society",
        description: "Observations on how technology shapes—and is shaped by—our collective values and behaviors."
    }
};

const articles = [
    {
        title: "The Architecture of Digital Silence",
        excerpt: "In an era of noise, the most valuable commodity is focus. How design systems can reclaim attention.",
        category: "Strategy",
        slug: "digital-silence",
        date: "Oct 12, 2025",
        readTime: "12 min read"
    },
    {
        title: "Synthetic Memory",
        excerpt: "When algorithms reconstruct our past, who owns the narrative? The ethics of AI-generated nostalgia.",
        category: "AI",
        slug: "synthetic-memory",
        date: "Oct 08, 2025",
        readTime: "8 min read"
    },
    {
        title: "The Quiet Manager",
        excerpt: "Leading without being the loudest voice in the room. A framework for introverted leadership.",
        category: "Strategy",
        slug: "quiet-manager",
        date: "Sep 29, 2025",
        readTime: "5 min read"
    },
    {
        title: "Design as Politics",
        excerpt: "Every interface choice is a vote for a specific kind of future. The hidden ideology of UX.",
        category: "Design",
        slug: "design-politics",
        date: "Sep 15, 2025",
        readTime: "10 min read"
    },
    {
        title: "Algorithmic Monoculture",
        excerpt: "How recommendation engines are flattening human creativity and creating echo chambers of taste.",
        category: "Culture",
        slug: "algorithmic-monoculture",
        date: "Sep 01, 2025",
        readTime: "15 min read"
    },
    {
        title: "The Death of the Nav Bar",
        excerpt: "Why gestural interfaces are making traditional navigation obsolete in the age of spatial computing.",
        category: "Design",
        slug: "death-of-navbar",
        date: "Aug 22, 2025",
        readTime: "6 min read"
    }
];

export async function generateStaticParams() {
    return Object.keys(categories).map((category) => ({
        category: category,
    }));
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
    const resolvedParams = await params;
    const categoryKey = resolvedParams.category.toLowerCase();
    const categoryData = categories[categoryKey];

    if (!categoryData) {
        notFound();
    }

    // Filter articles for this category (mock logic)
    // Check if article category includes the key (case-insensitive)
    const categoryArticles = articles.filter(a =>
        a.category.toLowerCase().includes(categoryKey) ||
        (categoryKey === 'ai' && a.category === 'AI') // Case specific check for AI
    );

    // If no specific articles found, just show all for demo purposes if it's empty, or show a subset
    const displayArticles = categoryArticles.length > 0 ? categoryArticles : articles.slice(0, 3);

    return (
        <div className="flex min-h-screen flex-col font-sans bg-background">
            <NavBar />
            <main className="flex-1">
                <CategoryHeader
                    title={categoryData.title}
                    description={categoryData.description}
                />

                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {displayArticles.map((article) => (
                            <ArticleCard key={article.slug} {...article} />
                        ))}
                        {/* Fill with duplicates for demo if waiting for content */}
                        {displayArticles.length < 3 && articles.slice(0, 3 - displayArticles.length).map((article, i) => (
                            <ArticleCard key={article.slug + i} {...article} />
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
