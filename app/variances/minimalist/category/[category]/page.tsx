import Link from 'next/link';
import { articles } from '../../../../../lib/dummy-data';

export default async function MinimalistCategory({ params }: { params: Promise<{ category: string }> }) {
    const { category } = await params;
    const categoryName = decodeURIComponent(category);
    const categoryArticles = articles;

    return (
        <div className="max-w-3xl mx-auto px-6 py-24 min-h-screen flex flex-col justify-center">
            <nav className="fixed top-0 left-0 w-full p-6">
                <Link href="/variances/minimalist" className="font-light tracking-widest uppercase text-xs">← Home</Link>
            </nav>

            <h1 className="text-6xl md:text-8xl font-thin mb-24 capitalize text-gray-200">
                {categoryName}
            </h1>

            <div className="border-l border-gray-100 pl-8 space-y-12">
                {categoryArticles.map(article => (
                    <div key={article.slug} className="group relative">
                        <span className="absolute -left-[41px] top-2 w-2 h-2 rounded-full bg-gray-200 group-hover:bg-black transition-colors"></span>
                        <Link href={`/variances/minimalist/article/${article.slug}`}>
                            <h2 className="text-2xl font-light mb-2 group-hover:translate-x-2 transition-transform duration-300">
                                {article.title}
                            </h2>
                        </Link>
                        <p className="text-sm text-gray-400 font-light">{article.date}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
