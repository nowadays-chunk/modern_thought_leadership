import Link from 'next/link';
import { articles } from '../../../../../lib/dummy-data';

export default async function BrutalistCategory({ params }: { params: Promise<{ category: string }> }) {
    const { category } = await params;
    const categoryName = decodeURIComponent(category);
    const categoryArticles = articles;

    return (
        <div className="min-h-screen bg-white p-4 font-space-mono">
            <div className="border-8 border-black p-8 min-h-[90vh]">
                <Link href="/variances/brutalist" className="inline-block bg-black text-white text-2xl font-bold px-4 py-2 mb-12 hover:bg-yellow-400 hover:text-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all">
                    ← RETURN
                </Link>

                <h1 className="text-8xl md:text-[10rem] font-black uppercase leading-none mb-12 border-b-8 border-black pb-4 truncate max-w-full">
                    {categoryName}
                </h1>

                <div className="space-y-0">
                    {categoryArticles.map((article, i) => (
                        <Link key={article.slug} href={`/variances/brutalist/article/${article.slug}`}>
                            <div className="border-b-4 border-black py-8 hover:bg-yellow-400 hover:pl-8 transition-all duration-200 cursor-pointer flex justify-between items-center group">
                                <div>
                                    <span className="text-xl font-bold mr-4">0{i + 1}///</span>
                                    <span className="text-4xl md:text-6xl font-black uppercase">{article.title}</span>
                                </div>
                                <span className="text-4xl font-black opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
