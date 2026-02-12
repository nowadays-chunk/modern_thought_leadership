import ArticleContent from '../../../../components/shared/ArticleContent';
import { articles } from '../../../../../lib/dummy-data';
import Link from 'next/link';

export default async function NatureArticle({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const article = articles.find(a => a.slug === slug) || articles[0];

    return (
        <div className="bg-[#F3F6E6] text-[#2C3E2C] font-lora min-h-screen">
            <nav className="fixed w-full bg-[#F3F6E6]/90 backdrop-blur-sm z-50 px-8 py-6 border-b border-[#E2E8D5]">
                <div className="max-w-4xl mx-auto flex justify-between items-center">
                    <Link href="/variances/nature" className="text-[#4A6741] hover:text-[#2C3E2C] flex items-center gap-2 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                        <span className="font-nunito text-xs font-bold uppercase tracking-widest">Back to Biosphere</span>
                    </Link>
                    <span className="font-nunito text-xs uppercase tracking-widest text-[#7A9672]">{article.category}</span>
                </div>
            </nav>

            <article className="max-w-3xl mx-auto pt-32 px-8 pb-24">
                <header className="mb-12 text-center">
                    <div className="text-xs font-nunito uppercase tracking-widest text-[#7A9672] mb-4">
                        Published {article.date}
                    </div>
                    <h1 className="text-4xl md:text-6xl font-light leading-tight mb-8 text-[#1A261A]">
                        {article.title}
                    </h1>
                    <div className="flex items-center justify-center gap-4">
                        <Link href={`/variances/nature/author/${article.author.toLowerCase().replace(' ', '-')}`} className="flex items-center gap-3 bg-[#E2E8D5] px-4 py-2 rounded-full hover:bg-[#D4DEC3] transition-colors">
                            <div className="w-8 h-8 bg-[#B5C9A9] rounded-full"></div>
                            <span className="font-nunito text-sm font-medium text-[#4A6741]">{article.author}</span>
                        </Link>
                    </div>
                </header>

                <div className="prose prose-lg prose-stone prose-headings:font-light prose-headings:text-[#2C3E2C] prose-p:text-[#4A5D4A] prose-a:text-[#4A6741] prose-blockquote:text-[#4A6741] prose-blockquote:border-l-[#B5C9A9] prose-blockquote:font-normal prose-blockquote:italic max-w-none">
                    <ArticleContent />
                </div>

                <div className="mt-16 pt-12 border-t border-[#E2E8D5] flex justify-between items-center text-[#5F7A56]">
                    <div className="font-nunito text-xs uppercase tracking-widest">
                        Share this seed
                    </div>
                    <div className="flex gap-4">
                        <button className="hover:text-[#2C3E2C] transition-colors">Twitter</button>
                        <button className="hover:text-[#2C3E2C] transition-colors">LinkedIn</button>
                        <button className="hover:text-[#2C3E2C] transition-colors">Email</button>
                    </div>
                </div>
            </article>
        </div>
    );
}
