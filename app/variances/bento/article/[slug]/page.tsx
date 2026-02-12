import ArticleContent from '../../../../components/shared/ArticleContent';
import { articles } from '../../../../../lib/dummy-data';
import Link from 'next/link';

export default async function BentoArticle({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const article = articles.find(a => a.slug === slug) || articles[0];

    return (
        <div className="bg-gray-50 min-h-screen p-4 md:p-8 font-sans text-gray-900 flex justify-center">
            <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-12 gap-4">

                {/* Sidebar / Navigation Block */}
                <aside className="md:col-span-3 space-y-4">
                    <Link href="/variances/bento" className="block bg-white rounded-3xl p-6 border border-gray-100 hover:border-blue-500 transition-colors text-center">
                        <span className="text-2xl block mb-2">←</span>
                        <span className="font-bold text-sm">Back to Grid</span>
                    </Link>

                    <div className="bg-blue-50 rounded-3xl p-6 border border-blue-100">
                        <h3 className="font-bold text-blue-900 mb-4 text-sm uppercase">Article Meta</h3>
                        <ul className="space-y-3 text-sm text-blue-800">
                            <li className="flex justify-between">
                                <span>Category</span>
                                <span className="font-bold">{article.category}</span>
                            </li>
                            <li className="flex justify-between">
                                <span>Read Time</span>
                                <span className="font-bold">{article.readTime}</span>
                            </li>
                            <li className="flex justify-between">
                                <span>Date</span>
                                <span className="font-bold">{article.date}</span>
                            </li>
                        </ul>
                    </div>

                    <Link href={`/variances/bento/author/${article.author.toLowerCase().replace(' ', '-')}`} className="block bg-black text-white rounded-3xl p-6 hover:bg-gray-800 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-gray-700"></div>
                            <div>
                                <p className="text-xs text-gray-400 uppercase">Written By</p>
                                <p className="font-bold">{article.author}</p>
                            </div>
                        </div>
                    </Link>
                </aside>

                {/* Main Content Block */}
                <main className="md:col-span-9 space-y-4">
                    <div className="bg-white rounded-[2rem] p-8 md:p-16 border border-gray-100 shadow-sm">
                        <h1 className="text-4xl md:text-6xl font-black mb-8 leading-tight tracking-tight">
                            {article.title}
                        </h1>
                        <p className="text-xl text-gray-500 mb-12 font-medium leading-relaxed border-l-4 border-blue-500 pl-6">
                            {article.excerpt}
                        </p>

                        <article className="prose prose-lg prose-slate hover:prose-a:text-blue-600">
                            <ArticleContent />
                        </article>
                    </div>

                    {/* Footer Blocks */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-gray-200 rounded-3xl p-8 text-center flex items-center justify-center font-bold text-gray-600">
                            Prev Article
                        </div>
                        <div className="bg-blue-600 text-white rounded-3xl p-8 text-center flex items-center justify-center font-bold cursor-pointer hover:bg-blue-700 transition-colors">
                            Next Article
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
