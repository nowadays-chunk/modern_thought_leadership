import Link from 'next/link';
import { articles } from '../../../lib/dummy-data';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Executive Insights - Corporate Leadership Today",
    description: "Strategic foresight for the global executive. In-depth analysis, market trends, and corporate leadership excellence.",
    keywords: ["corporate leadership", "business strategy", "executive insights", "market trends", "global business"],
};

export default function CorporateHome() {
    return (
        <div className="font-roboto bg-slate-50 min-h-screen">
            <nav className="bg-[#003366] text-white p-4 shadow-md sticky top-0 z-50">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <Link href="/variances/corporate" className="font-bold text-xl tracking-tight flex items-center">
                        <div className="w-8 h-8 bg-blue-400 rounded mr-2"></div>
                        EnterpriseInsights
                    </Link>
                    <div className="space-x-6 text-sm font-medium text-blue-100 hidden md:block">
                        <Link href="/variances/corporate/category/technology" className="hover:text-white transition-colors">Solutions</Link>
                        <Link href="/variances/corporate/category/design" className="hover:text-white transition-colors">Research</Link>
                        <Link href="/variances/corporate/author" className="hover:text-white transition-colors">Our Team</Link>
                        <Link href="/variances/corporate/about" className="hover:text-white transition-colors">About Us</Link>
                        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-500 transition-colors ml-4">
                            Sign In
                        </button>
                    </div>
                </div>
            </nav>

            <div className="bg-[#003366] text-white py-20">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">Strategic Intelligence for Leaders</h1>
                    <p className="text-xl text-blue-200 max-w-2xl mx-auto mb-8">
                        Navigating the complexities of the digital age with actionable insights and deep research.
                    </p>
                    <div className="flex justify-center gap-4">
                        <button className="bg-white text-[#003366] font-bold py-3 px-8 rounded shadow hover:bg-gray-100 transition-colors">
                            Read Latest Report
                        </button>
                        <button className="border border-white text-white font-bold py-3 px-8 rounded hover:bg-white/10 transition-colors">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>

            <main className="max-w-7xl mx-auto py-12 px-4">
                <div className="flex justify-between items-center mb-8 border-b border-slate-200 pb-4">
                    <h2 className="text-2xl font-bold text-slate-800">Featured Insights</h2>
                    <Link href="#" className="text-[#003366] font-bold text-sm hover:underline">View All &rarr;</Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {articles.map(article => (
                        <div key={article.slug} className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
                            <div className="h-48 bg-slate-200"></div>
                            <div className="p-6 flex-1 flex flex-col">
                                <span className="text-xs font-bold text-[#003366] uppercase mb-2">{article.category}</span>
                                <Link href={`/variances/corporate/article/${article.slug}`}>
                                    <h3 className="text-xl font-bold text-slate-900 mb-3 hover:text-blue-700 leading-snug">
                                        {article.title}
                                    </h3>
                                </Link>
                                <p className="text-slate-600 text-sm mb-4 flex-1">
                                    {article.excerpt}
                                </p>
                                <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-xs text-slate-500 font-medium">
                                    <span>{article.date}</span>
                                    <span>{article.readTime} Read</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            <footer className="bg-slate-900 text-slate-400 py-12 mt-12 text-center text-sm">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 text-left mb-12">
                    <div>
                        <h4 className="text-white font-bold mb-4">EnterpriseInsights</h4>
                        <p>Empowering decision makers worldwide.</p>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-4">Focus Areas</h4>
                        <ul className="space-y-2">
                            <li><Link href="#" className="hover:text-white">Digital Transformation</Link></li>
                            <li><Link href="#" className="hover:text-white">Customer Experience</Link></li>
                            <li><Link href="#" className="hover:text-white">Sustainability</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-4">Company</h4>
                        <ul className="space-y-2">
                            <li><Link href="/variances/corporate/about" className="hover:text-white">About Us</Link></li>
                            <li><Link href="#" className="hover:text-white">Careers</Link></li>
                            <li><Link href="#" className="hover:text-white">Contact</Link></li>
                        </ul>
                    </div>
                </div>
                <p>&copy; 2024 Enterprise Insights Group. All rights reserved.</p>
            </footer>
        </div>
    );
}
