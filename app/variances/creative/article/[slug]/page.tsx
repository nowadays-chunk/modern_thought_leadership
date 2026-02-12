import ArticleContent from '../../../../components/shared/ArticleContent';
import { articles } from '../../../../../lib/dummy-data';
import Link from 'next/link';

export default async function CreativeArticle({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const article = articles.find(a => a.slug === slug) || articles[0];

    return (
        <div className="overflow-x-hidden bg-[#FFFDF5]">
            <nav className="fixed top-6 left-6 z-50">
                <Link href="/variances/creative" className="bg-white border-2 border-black px-6 py-2 rounded-full font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all">
                    ← Back
                </Link>
            </nav>

            <header className="pt-32 pb-20 px-6 text-center relative">
                <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-r from-[#FF0080]/20 to-[#FFDD00]/20 rounded-full blur-3xl pointer-events-none"></div>

                <span className="inline-block bg-[#00FFCC] border-2 border-black px-4 py-1 rounded-full font-bold uppercase tracking-wider mb-8 transform -rotate-[3deg]">
                    {article.category}
                </span>
                <h1 className="font-serif text-5xl md:text-7xl font-black italic mb-8 max-w-4xl mx-auto leading-tight">
                    {article.title}
                </h1>
                <div className="flex items-center justify-center gap-4 font-poppins font-bold">
                    <Link href={`/variances/creative/author/${article.author.toLowerCase().replace(' ', '-')}`} className="flex items-center bg-white px-4 py-2 rounded-full border border-black shadow-sm hover:bg-gray-50">
                        <div className="w-6 h-6 bg-gradient-to-br from-[#FF0080] to-[#FFDD00] rounded-full mr-2"></div>
                        {article.author}
                    </Link>
                    <span className="text-gray-400">•</span>
                    <span>{article.readTime} Read</span>
                </div>
            </header>

            <main className="max-w-3xl mx-auto px-6 pb-24 relative z-10">
                <article className="prose prose-xl prose-headings:font-serif prose-headings:italic prose-headings:text-[#FF0080] prose-p:font-poppins prose-p:text-gray-800 prose-blockquote:border-l-[6px] prose-blockquote:border-[#FFDD00] prose-blockquote:bg-yellow-50 prose-blockquote:p-6 prose-blockquote:rounded-r-xl prose-img:rounded-2xl prose-img:border-2 prose-img:border-black prose-img:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                    <ArticleContent />
                </article>
            </main>

            <div className="bg-[#1A1A1A] text-white py-24 relative overflow-hidden">
                <div className="max-w-4xl mx-auto px-6 text-center font-poppins relative z-10">
                    <h3 className="text-4xl font-bold mb-8 text-[#00FFCC]">Keep Reading</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                        <div className="bg-[#2A2A2A] p-6 rounded-xl border border-gray-700 hover:border-[#FF0080] transition-colors cursor-pointer">
                            <span className="text-xs text-[#FFDD00] font-bold uppercase mb-2 block">Next Article</span>
                            <h4 className="font-bold text-xl">The Future of AI Interfaces</h4>
                        </div>
                        <div className="bg-[#2A2A2A] p-6 rounded-xl border border-gray-700 hover:border-[#00FFCC] transition-colors cursor-pointer">
                            <span className="text-xs text-[#FFDD00] font-bold uppercase mb-2 block">Related</span>
                            <h4 className="font-bold text-xl">Sustainable Web Practices</h4>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
