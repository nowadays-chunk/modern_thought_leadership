import ArticleContent from '../../../../components/shared/ArticleContent';
import { articles } from '../../../../../lib/dummy-data';
import Link from 'next/link';

export default async function BrutalistArticle({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const article = articles.find(a => a.slug === slug) || articles[0];

    return (
        <div className="min-h-screen bg-yellow-400 p-4 border-l-8 border-r-8 border-black">
            <nav className="mb-8 flex justify-between font-black text-xl border-b-4 border-black pb-4 bg-white p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <Link href="/variances/brutalist" className="hover:bg-black hover:text-white px-2">← BACK</Link>
                <span className="uppercase">{article.category}</span>
            </nav>

            <header className="border-4 border-black bg-white p-8 md:p-16 mb-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-8 break-words text-stroke-2">
                    {article.title}
                </h1>
                <div className="flex flex-wrap gap-4 font-space-mono font-bold border-t-4 border-black pt-4">
                    <span className="bg-black text-white px-3 py-1 uppercase">{article.author}</span>
                    <span className="bg-yellow-400 border-2 border-black px-3 py-1">{article.date}</span>
                </div>
            </header>

            <div className="border-4 border-black bg-white p-8 md:p-12 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <div className="prose prose-xl prose-stone font-space-mono max-w-none prose-headings:font-black prose-headings:uppercase prose-headings:border-b-4 prose-headings:border-black prose-headings:pb-2 prose-p:mb-8 prose-blockquote:border-l-8 prose-blockquote:border-yellow-400 prose-blockquote:bg-gray-100 prose-blockquote:p-4 prose-blockquote:not-italic prose-blockquote:font-black">
                    <ArticleContent />
                </div>
            </div>

            <footer className="mt-8 border-4 border-black bg-black text-white p-12 overflow-hidden">
                <div className="flex justify-between font-space-mono font-bold text-xl">
                    <Link href="/variances/brutalist/article/next" className="hover:text-yellow-400">NEXT ARTICLE →</Link>
                    <Link href="#top" className="hover:text-yellow-400">↑ TOP</Link>
                </div>
            </footer>
        </div>
    );
}
