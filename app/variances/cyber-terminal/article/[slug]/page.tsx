import ArticleContent from '../../../../components/shared/ArticleContent';
import { articles } from '../../../../../lib/dummy-data';
import Link from 'next/link';

export default async function CyberArticle({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const article = articles.find(a => a.slug === slug) || articles[0];

    return (
        <div className="bg-black min-h-screen text-[#00FF00] font-share-tech-mono p-4 md:p-8">
            <nav className="border-b border-[#00FF00] pb-2 mb-8 flex justify-between">
                <Link href="/variances/cyber-terminal" className="hover:bg-[#00FF00] hover:text-black px-2 transition-colors">cd ..</Link>
                <span>{article.category.toUpperCase()}</span>
            </nav>

            <div className="max-w-4xl mx-auto border border-[#00FF00] p-8 md:p-12 shadow-[0_0_20px_rgba(0,255,0,0.1)] relative overflow-hidden bg-[#0C0C0C]">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00FF00] to-transparent opacity-50"></div>

                <header className="mb-12 border-b border-dashed border-[#00FF00]/50 pb-8">
                    <div className="text-xs mb-4 opacity-70">
                        <span className="mr-8">ID: {article.slug.toUpperCase()}</span>
                        <span>Permissions: -r--r--r--</span>
                    </div>
                    <h1 className="text-3xl md:text-5xl font-bold mb-4 glitch-text" data-text={article.title}>{article.title}</h1>
                    <div className="flex gap-4 text-sm font-bold bg-[#002200] p-2 inline-block rounded border border-[#00FF00]/30">
                        <Link href={`/variances/cyber-terminal/author/${article.author.toLowerCase().replace(' ', '-')}`} className="hover:underline text-white">usr: {article.author}</Link>
                        <span>|</span>
                        <span>{article.date}</span>
                    </div>
                </header>

                <main className="prose prose-invert prose-p:text-[#00FF00] prose-headings:text-[#00FF00] prose-a:text-white prose-blockquote:border-l-[#00FF00] max-w-none">
                    <ArticleContent />
                </main>

                <div className="mt-16 pt-8 border-t border-[#00FF00] flex justify-between text-xs animate-pulse">
                    <span>END_OF_FILE</span>
                    <span className="block w-2 h-4 bg-[#00FF00]"></span>
                </div>
            </div>
        </div>
    );
}
