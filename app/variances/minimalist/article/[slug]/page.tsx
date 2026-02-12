import ArticleContent from '../../../../components/shared/ArticleContent';
import { articles } from '../../../../../lib/dummy-data';
import Link from 'next/link';

export default async function MinimalistArticle({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const article = articles.find(a => a.slug === slug) || articles[0];

    return (
        <div className="max-w-4xl mx-auto px-6 py-24">
            <nav className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-sm p-6 flex justify-between items-center z-10">
                <Link href="/variances/minimalist" className="font-light tracking-widest uppercase text-xs hover:text-gray-500 transition-colors">← Index</Link>
                <span className="font-light text-xs text-gray-400">{article.category}</span>
            </nav>

            <header className="mb-32 mt-12 text-center max-w-2xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-light leading-tight text-gray-900 mb-8">
                    {article.title}
                </h1>
                <div className="flex items-center justify-center space-x-12 text-xs uppercase tracking-widest text-gray-400">
                    <Link href={`/variances/minimalist/author/${article.author.toLowerCase().replace(' ', '-')}`} className="hover:text-black transition-colors">{article.author}</Link>
                    <span>{article.date}</span>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="hidden md:block col-span-1 text-right text-xs text-gray-400 space-y-4 sticky top-32 h-fit">
                    <p className="text-black font-bold">Contents</p>
                    <p>01. Introduction</p>
                    <p>02. Trust</p>
                    <p>03. Future</p>
                </div>

                <article className="col-span-1 md:col-span-2 prose prose-stone prose-lg font-light leading-loose text-gray-600 prose-headings:font-normal prose-headings:text-gray-900">
                    <ArticleContent />
                </article>
            </div>

            <footer className="mt-32 border-t border-gray-100 pt-12 flex justify-center">
                <div className="w-2 h-2 rounded-full bg-gray-200"></div>
            </footer>
        </div>
    );
}
