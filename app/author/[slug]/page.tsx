
import { NavBar } from "@/components/layout/nav-bar";
import { Footer } from "@/components/layout/footer";
import { AuthorHeader } from "@/components/author/author-header";
import { ArticleCard } from "@/components/ui/article-card";

const author = {
    name: "Alex Volder",
    role: "Editor-in-Chief",
    location: "Zurich, Switzerland",
    bio: "Exploring the intersection of technology, philosophy, and design. Former Design Director at TechCorp. Author of 'The Silence of Interfaces'."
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
        title: "Beyond the Metaphor of the Machine",
        excerpt: "Reimagining organizations as living ecosystems rather than factories. A new model for corporate resilience.",
        category: "Philosophy",
        slug: "beyond-machine",
        date: "Sep 29, 2025",
        readTime: "15 min read"
    },
    {
        title: "The Quiet Manager",
        excerpt: "Leading without being the loudest voice in the room. A framework for introverted leadership.",
        category: "Strategy",
        slug: "quiet-manager",
        date: "Sep 29, 2025",
        readTime: "5 min read"
    }
];

export async function generateStaticParams() {
    return [{ slug: "alex-volder" }];
}

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params; // Await the params

    return (
        <div className="flex min-h-screen flex-col font-sans bg-background">
            <NavBar />
            <main className="flex-1">
                <AuthorHeader {...author} />

                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <h2 className="font-serif text-3xl font-bold mb-8">Selected Works</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {articles.map((article) => (
                            <ArticleCard key={article.slug} {...article} />
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
