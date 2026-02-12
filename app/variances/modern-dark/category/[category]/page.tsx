import Link from 'next/link';
import { articles } from '../../../../../lib/dummy-data';

export default async function ModernDarkCategory({ params }: { params: Promise<{ category: string }> }) {
    const { category } = await params;
    const categoryName = decodeURIComponent(category);
    const categoryArticles = articles;

    return (
        <div className="min-h-screen bg-[#0F0F12] text-white p-8 lg:p-16">
            <nav className="mb-12">
                <Link href="/variances/modern-dark" className="text-gray-500 hover:text-purple-400">Home</Link>
                <span className="mx-2 text-gray-700">/</span>
                <span className="text-purple-400 capitalize">{categoryName}</span>
            </nav>

            <header className="mb-16 border-b border-[#2A2A30] pb-8">
                <h1 className="text-5xl font-bold mb-4 capitalize">{categoryName}</h1>
                <p className="text-gray-400">Exploring the latest insights in {categoryName}.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categoryArticles.map(article => (
                    <Link key={article.slug} href={`/variances/modern-dark/article/${article.slug}`}>
                        <div className="bg-[#131316] rounded-2xl overflow-hidden hover:ring-2 hover:ring-purple-500 transition-all">
                            <div className="h-48 bg-gradient-to-br from-purple-900/20 to-blue-900/20"></div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2">{article.title}</h3>
                                <p className="text-sm text-gray-500 mb-4">{article.excerpt}</p>
                                <span className="text-xs text-purple-400 font-bold uppercase">Read Now</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
