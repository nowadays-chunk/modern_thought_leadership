import Link from 'next/link';
import { articles } from '../../../../../lib/dummy-data';

export default async function BentoCategory({ params }: { params: Promise<{ category: string }> }) {
    const { category } = await params;
    const categoryName = decodeURIComponent(category);
    const categoryArticles = articles;

    return (
        <div className="bg-gray-50 min-h-screen p-4 md:p-8 font-sans text-gray-900">
            <nav className="mb-4">
                <Link href="/variances/bento" className="inline-block bg-white px-4 py-2 rounded-full text-sm font-bold border border-gray-200 hover:bg-black hover:text-white transition-colors">
                    ← All Categories
                </Link>
            </nav>

            <div className="bg-black text-white rounded-[2.5rem] p-12 mb-4">
                <h1 className="text-6xl md:text-8xl font-black tracking-tight capitalize mb-4">
                    {categoryName}
                </h1>
                <p className="text-gray-400 text-xl max-w-2xl">
                    Explore our collection of {categoryName} insights. Ordered by relevance.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {categoryArticles.map((article, i) => (
                    <Link key={article.slug} href={`/variances/bento/article/${article.slug}`} className={`group bg-white rounded-3xl p-8 border border-gray-100 hover:border-black hover:shadow-lg transition-all flex flex-col justify-between min-h-[300px] ${i === 0 ? 'md:col-span-2 bg-blue-50 border-blue-100' : ''}`}>
                        <div>
                            <div className="flex justify-between items-start mb-6">
                                <span className="inline-block w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center font-bold text-gray-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    {i + 1}
                                </span>
                                <span className="font-bold text-xs uppercase tracking-widest text-gray-400">{article.date}</span>
                            </div>
                            <h2 className={`font-bold mb-4 group-hover:underline ${i === 0 ? 'text-4xl' : 'text-2xl'}`}>
                                {article.title}
                            </h2>
                            <p className="text-gray-500 line-clamp-3">
                                {article.excerpt}
                            </p>
                        </div>
                        <div className="mt-8 font-bold text-sm flex items-center gap-2">
                            Read Article <span className="group-hover:translate-x-1 transition-transform">→</span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
