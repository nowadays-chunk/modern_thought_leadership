import Link from 'next/link';
import { authors, articles } from '../../../../../lib/dummy-data';

export default async function NewspaperAuthor({ params }: { params: Promise<{ author: string }> }) {
    const { author: authorParam } = await params;
    const authorId = authorParam;
    const author = authors.find(a => a.id === authorId) || authors[0];

    return (
        <div className="max-w-[900px] mx-auto p-8 bg-[#F0EAD6] font-serif text-black min-h-screen">
            <div className="border-4 border-double border-black p-8">
                <nav className="font-sans text-xs font-bold uppercase mb-8 text-center">
                    <Link href="/variances/newspaper" className="hover:underline">The Daily Chronicle</Link> » Contributors
                </nav>

                <div className="flex flex-col md:flex-row gap-8 items-center border-b border-black pb-8 mb-8">
                    <div className="w-32 h-40 border-2 border-black bg-gray-300 contrast-150 grayscale shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)]"></div>
                    <div className="text-center md:text-left">
                        <h1 className="font-unifraktur text-4xl mb-2">{author.name}</h1>
                        <p className="font-sans font-bold uppercase text-xs mb-4">{author.role} Since 2010</p>
                        <p className="font-crimson text-lg italic leading-relaxed max-w-lg">
                            "{author.bio}"
                        </p>
                    </div>
                </div>

                <h3 className="font-sans font-bold uppercase text-center mb-6 border-b border-black pb-1 w-1/3 mx-auto">Recent Dispatches</h3>

                <ul className="space-y-4">
                    {articles.map(article => (
                        <li key={article.slug} className="flex justify-between items-baseline border-b border-dotted border-black pb-2">
                            <Link href={`/variances/newspaper/article/${article.slug}`}>
                                <span className="font-crimson text-xl font-bold hover:underline">{article.title}</span>
                            </Link>
                            <span className="font-sans text-xs font-bold uppercase whitespace-nowrap ml-4">{article.date}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
