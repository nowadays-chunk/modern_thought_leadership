import Link from 'next/link';
import { articles } from '../../../lib/dummy-data';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Nocturnal Logic - Insights from the Dark Mode",
    description: "Deep, immersive, and sleek. Exploring the shadows of technology and the logic of modern leadership.",
    keywords: ["dark mode design", "tech logic", "modern leadership", "immersive thoughts", "sleek insights"],
};

export default function ModernDarkHome() {
    return (
        <div className="flex flex-col lg:flex-row min-h-screen">
            {/* Sidebar Navigation */}
            <aside className="lg:w-1/4 bg-[#0F0F12] border-r border-[#2A2A30] p-8 lg:fixed lg:h-full flex flex-col justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white mb-2 tracking-tight">
                        <span className="text-purple-500">Modern</span>Thought
                    </h1>
                    <p className="text-gray-500 text-sm mb-12">Future-ready insights.</p>

                    <nav className="space-y-4">
                        <Link href="/variances/modern-dark" className="block text-white font-medium hover:text-purple-400">Home</Link>
                        <Link href="/variances/modern-dark/author" className="block text-gray-400 font-medium hover:text-purple-400">Authors</Link>
                        <Link href="/variances/modern-dark/about" className="block text-gray-400 font-medium hover:text-purple-400">About</Link>
                        <div className="pt-4 border-t border-[#2A2A30]">
                            <p className="text-xs font-bold text-gray-600 uppercase mb-4">Categories</p>
                            <Link href="/variances/modern-dark/category/technology" className="block text-gray-400 text-sm hover:text-white mb-2">Technology</Link>
                            <Link href="/variances/modern-dark/category/design" className="block text-gray-400 text-sm hover:text-white mb-2">Design</Link>
                        </div>
                    </nav>
                </div>
                <div className="text-xs text-gray-600">
                    © 2024 Modern Thought
                </div>
            </aside>

            {/* Main Content Feed */}
            <main className="lg:w-3/4 lg:ml-[25%] p-8 lg:p-16 bg-[#131316]">
                <h2 className="text-3xl font-bold text-white mb-12">Latest Articles</h2>
                <div className="grid gap-6">
                    {articles.map(article => (
                        <Link key={article.slug} href={`/variances/modern-dark/article/${article.slug}`}>
                            <div className="group bg-[#1A1A1F] border border-[#2A2A30] rounded-xl p-6 hover:border-purple-500/50 transition-all hover:bg-[#202025]">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-xs font-bold text-purple-400 bg-purple-400/10 px-2 py-1 rounded">
                                        {article.category}
                                    </span>
                                    <span className="text-xs text-gray-500">{article.date}</span>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                                    {article.title}
                                </h3>
                                <p className="text-gray-400 text-sm mb-4">
                                    {article.excerpt}
                                </p>
                                <div className="flex items-center">
                                    <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 mr-2"></div>
                                    <span className="text-xs text-gray-300">{article.author}</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </main>
        </div>
    );
}
