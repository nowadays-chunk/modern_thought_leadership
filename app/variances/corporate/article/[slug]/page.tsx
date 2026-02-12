import ArticleContent from '../../../../components/shared/ArticleContent';
import { articles } from '../../../../../lib/dummy-data';
import Link from 'next/link';

export default async function CorporateArticle({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const article = articles.find(a => a.slug === slug) || articles[0];

    return (
        <div>
            <nav className="font-roboto bg-[#003366] text-white p-4 shadow-md">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <Link href="/variances/corporate" className="font-bold text-xl tracking-tight">EnterpriseInsights</Link>
                    <div className="space-x-6 text-sm font-medium text-blue-100">
                        <Link href="/variances/corporate" className="hover:text-white">Home</Link>
                        <Link href="#" className="hover:text-white">Solutions</Link>
                    </div>
                </div>
            </nav>

            <div className="bg-white border-b border-slate-200">
                <div className="max-w-7xl mx-auto py-16 px-4">
                    <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold mb-4 uppercase">
                        {article.category} Report
                    </span>
                    <h1 className="text-4xl font-bold text-slate-900 mb-4 leading-tight">
                        {article.title}
                    </h1>
                    <p className="text-xl text-slate-600 max-w-3xl mb-6">
                        {article.excerpt}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-slate-500 font-medium">
                        <Link href={`/variances/corporate/author/${article.author.toLowerCase().replace(' ', '-')}`} className="flex items-center hover:text-blue-800">
                            <div className="w-8 h-8 rounded-full bg-slate-300 mr-2"></div>
                            <span>{article.author}</span>
                        </Link>
                        <span>•</span>
                        <span>{article.date}</span>
                        <span>•</span>
                        <span>{article.readTime} Read</span>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto py-12 px-4 grid grid-cols-1 lg:grid-cols-3 gap-12">
                <main className="lg:col-span-2">
                    <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200">
                        <article className="prose prose-slate max-w-none prose-headings:text-slate-900 prose-a:text-blue-700">
                            <ArticleContent />
                        </article>
                    </div>
                </main>

                <aside className="space-y-8">
                    <div className="bg-blue-50 p-6 rounded-lg border border-blue-100">
                        <h3 className="font-bold text-[#003366] mb-4">Key Takeaways</h3>
                        <ul className="space-y-3 text-sm text-slate-700 list-disc ml-4">
                            <li>UX is a narrative art form.</li>
                            <li>Trust is decided in milliseconds.</li>
                            <li>Clarity respects the user.</li>
                        </ul>
                    </div>

                    <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm text-center">
                        <div className="w-20 h-20 mx-auto rounded-full bg-slate-200 mb-4 overflow-hidden"></div>
                        <h4 className="font-bold text-slate-900">{article.author}</h4>
                        <p className="text-sm text-slate-500 mb-4">Subject Matter Expert</p>
                        <Link href={`/variances/corporate/author/${article.author.toLowerCase().replace(' ', '-')}`} className="block w-full py-2 px-4 bg-[#003366] text-white rounded font-medium hover:bg-blue-900 transition-colors">
                            View Profile
                        </Link>
                    </div>

                    <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
                        <h4 className="font-bold text-slate-900 mb-4">Related Insights</h4>
                        <ul className="space-y-4">
                            <li className="text-sm">
                                <Link href="#" className="block text-blue-700 hover:underline font-medium mb-1">The Future of AI in Enterprise</Link>
                                <span className="text-slate-500">Oct 12 • 4 min read</span>
                            </li>
                            <li className="text-sm">
                                <Link href="#" className="block text-blue-700 hover:underline font-medium mb-1">Sustainable Supply Chains</Link>
                                <span className="text-slate-500">Oct 08 • 6 min read</span>
                            </li>
                        </ul>
                    </div>
                </aside>
            </div>

            <footer className="bg-slate-900 text-slate-400 py-12 mt-12 text-center text-sm">
                <p>&copy; 2024 Enterprise Insights Group. All rights reserved.</p>
            </footer>
        </div>
    );
}
