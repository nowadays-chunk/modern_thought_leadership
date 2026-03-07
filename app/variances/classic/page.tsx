import Link from 'next/link';
import { articles } from '../../../lib/dummy-data';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "The Classic Agenda - Timeless Leadership Strategies",
    description: "Where tradition meets innovation. The Classic Agenda explores timeless leadership strategies for the modern world.",
    keywords: ["classic leadership", "leadership strategies", "traditional wisdom", "modern business", "strategic insights"],
};

export default function ClassicHome() {
    return (
        <div className="max-w-4xl mx-auto py-12 px-6">
            <header className="text-center mb-16 border-b-2 border-black pb-8">
                <h1 className="text-6xl font-black mb-4">The Sunday Review</h1>
                <p className="italic text-gray-600">Vol. 24, Issue 10 • October 2024</p>
            </header>

            <section className="mb-20">
                <h2 className="text-2xl font-bold uppercase tracking-widest mb-8 border-b border-black/20 pb-2">Featured Stories</h2>
                <div className="grid gap-12">
                    {articles.map((article, index) => (
                        <div key={article.slug} className={`flex flex-col md:flex-row gap-8 ${index === 0 ? 'md:flex-col' : ''}`}>
                            {index === 0 && (
                                <div className="w-full h-96 bg-gray-200 mb-4"></div>
                            )}
                            <div className="flex-1">
                                <div className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                                    <Link href={`/variances/classic/category/${article.category.toLowerCase()}`} className="hover:text-black hover:underline">
                                        {article.category}
                                    </Link>
                                </div>
                                <Link href={`/variances/classic/article/${article.slug}`}>
                                    <h3 className={`font-black mb-4 hover:underline leading-tight ${index === 0 ? 'text-5xl' : 'text-3xl'}`}>
                                        {article.title}
                                    </h3>
                                </Link>
                                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                                    {article.excerpt}
                                </p>
                                <div className="text-sm italic text-gray-500">
                                    By <Link href={`/variances/classic/author/${article.author.toLowerCase().replace(' ', '-')}`} className="underline hover:text-black">{article.author}</Link> • {article.readTime} read
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <div className="text-center border-t border-black pt-8 flex justify-center gap-8">
                <Link href="/variances/classic/about" className="font-bold uppercase tracking-widest text-sm hover:underline">
                    About The Publication
                </Link>
                <Link href="/variances/classic/author" className="font-bold uppercase tracking-widest text-sm hover:underline">
                    Authors Index
                </Link>
            </div>
        </div>
    );
}
