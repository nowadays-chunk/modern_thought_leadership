import ArticleContent from '../../../../components/shared/ArticleContent';
import { articles } from '../../../../../lib/dummy-data';
import Link from 'next/link';

export default async function NewspaperArticle({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const article = articles.find(a => a.slug === slug) || articles[0];

    return (
        <div className="max-w-[1000px] mx-auto p-4 md:p-8 bg-[#F0EAD6] select-none cursor-default font-serif text-black min-h-screen">
            <nav className="border-b border-black pb-2 mb-8 flex justify-between font-sans text-xs font-bold uppercase">
                <Link href="/variances/newspaper" className="hover:underline">← Index Page</Link>
                <span>{article.category} Section • Page 14</span>
            </nav>

            <header className="text-center mb-8">
                <h1 className="text-4xl md:text-6xl font-bold font-crimson mb-4 leading-none">
                    {article.title}
                </h1>
                <div className="w-24 h-px bg-black mx-auto mb-4"></div>
                <div className="font-sans text-sm font-bold uppercase flex justify-center gap-4">
                    <Link href={`/variances/newspaper/author/${article.author.toLowerCase().replace(' ', '-')}`} className="hover:underline">By {article.author}</Link>
                    <span>—</span>
                    <span>Special Correspondent</span>
                </div>
            </header>

            <article className="font-crimson text-xl leading-relaxed text-justify columns-1 md:columns-2 gap-12 [column-rule:1px_solid_black]">
                <div className="first-letter:text-6xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-[-5px] first-letter:font-unifraktur">
                    <ArticleContent />
                </div>
            </article>

            <footer className="mt-12 pt-4 border-t-2 border-double border-black text-center font-sans text-xs uppercase font-bold">
                End of Article • <Link href="/variances/newspaper" className="hover:underline">Return to Front Page</Link>
            </footer>
        </div>
    );
}
