import Link from 'next/link';
import { articles } from '../../../../../lib/dummy-data';

export default async function ClassicCategory({ params }: { params: Promise<{ category: string }> }) {
    const { category } = await params;
    const categoryName = decodeURIComponent(category);
    const categoryArticles = articles; // In real app, filter by category

    return (
        <div className="max-w-4xl mx-auto py-20 px-6">
            <nav className="mb-12 text-center text-sm font-bold uppercase tracking-widest">
                <Link href="/variances/classic" className="hover:underline">Home</Link> / {categoryName}
            </nav>

            <header className="mb-20 text-center">
                <h1 className="text-6xl font-black italic mb-6 capitalize">{categoryName}</h1>
                <div className="w-24 h-1 bg-black mx-auto"></div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {categoryArticles.map(article => (
                    <div key={article.slug} className="group cursor-pointer">
                        <div className="h-64 bg-gray-200 mb-6 group-hover:bg-gray-300 transition-colors"></div>
                        <Link href={`/variances/classic/article/${article.slug}`}>
                            <h3 className="text-3xl font-black mb-3 leading-tight group-hover:underline">{article.title}</h3>
                        </Link>
                        <p className="text-gray-600 mb-4">{article.excerpt}</p>
                        <span className="text-sm font-bold uppercase tracking-wider text-gray-400">Read More →</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
