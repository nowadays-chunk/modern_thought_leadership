import Link from 'next/link';
import { articles } from '../../../lib/dummy-data';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Grounded Growth - Nature-Inspired Leadership",
    description: "Rooted in simplicity, growing with purpose. Lessons from the natural world for modern thought leaders.",
    keywords: ["nature-inspired", "leadership growth", "sustainability", "organic growth", "grounded leadership"],
};

export default function NatureHome() {
    return (
        <div className="bg-[#F3F6E6] text-[#2C3E2C] font-lora min-h-screen">
            <nav className="p-8 flex justify-between items-center max-w-6xl mx-auto">
                <Link href="/variances/nature" className="text-2xl font-bold tracking-tight text-[#4A6741]">
                    Biosphere<span className="text-[#a4c639]">.</span>
                </Link>
                <div className="space-x-8 text-sm uppercase tracking-widest font-nunito text-[#4A6741]">
                    <Link href="/variances/nature/about" className="hover:text-[#2C3E2C] transition-colors relative group">
                        Mission
                        <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#2C3E2C] transition-all group-hover:w-full"></span>
                    </Link>
                    <Link href="/variances/nature/author" className="hover:text-[#2C3E2C] transition-colors relative group">
                        Community
                        <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#2C3E2C] transition-all group-hover:w-full"></span>
                    </Link>
                    <Link href="/variances/nature/category/design" className="hover:text-[#2C3E2C] transition-colors relative group">
                        Growth
                        <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#2C3E2C] transition-all group-hover:w-full"></span>
                    </Link>
                    <Link href="/variances/nature/category/technology" className="hover:text-[#2C3E2C] transition-colors relative group">
                        Roots
                        <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#2C3E2C] transition-all group-hover:w-full"></span>
                    </Link>
                </div>
            </nav>

            <header className="py-24 max-w-4xl mx-auto px-8 text-center">
                <h1 className="text-5xl md:text-7xl font-light mb-8 leading-tight">
                    Cultivating <span className="italic text-[#4A6741]">Digital</span> Wisdom.
                </h1>
                <p className="text-xl text-[#5F7A56] max-w-2xl mx-auto leading-relaxed">
                    Organic thoughts for a connected world. We explore the ecosystem of technology, design, and human nature.
                </p>
                <div className="mt-12 flex justify-center">
                    <div className="w-px h-16 bg-[#B5C9A9]"></div>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-8 pb-24">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {articles.map((article, i) => (
                        <div key={article.slug} className={`group ${i === 1 ? 'md:mt-12' : ''}`}>
                            <div className="relative mb-6 overflow-hidden rounded-2xl bg-[#E2E8D5] h-64">
                                <div className="absolute inset-0 bg-[#4A6741] opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
                                {/* Placeholder for nature image */}
                                <div className="w-full h-full flex items-center justify-center text-[#5F7A56] opacity-30">
                                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 text-xs font-nunito uppercase tracking-widest text-[#7A9672] mb-3">
                                <span>{article.category}</span>
                                <span className="w-1 h-1 rounded-full bg-[#B5C9A9]"></span>
                                <span>{article.readTime}</span>
                            </div>
                            <Link href={`/variances/nature/article/${article.slug}`}>
                                <h3 className="text-2xl font-medium mb-3 group-hover:text-[#4A6741] transition-colors leading-snug">
                                    {article.title}
                                </h3>
                            </Link>
                            <p className="text-[#5F7A56] leading-relaxed mb-4">
                                {article.excerpt}
                            </p>
                            <Link href={`/variances/nature/article/${article.slug}`} className="text-sm font-nunito font-bold text-[#4A6741] hover:underline">
                                Read Story
                            </Link>
                        </div>
                    ))}
                </div>
            </main>

            <footer className="bg-[#E2E8D5] text-[#4A6741] py-16 text-center">
                <p className="font-nunito text-sm uppercase tracking-widest mb-4">Biosphere Journal</p>
                <p className="text-[#5F7A56] mb-8">© 2024. Planted in San Francisco.</p>
                <div className="flex justify-center gap-4">
                    <span className="w-2 h-2 rounded-full bg-[#B5C9A9]"></span>
                    <span className="w-2 h-2 rounded-full bg-[#4A6741]"></span>
                    <span className="w-2 h-2 rounded-full bg-[#2C3E2C]"></span>
                </div>
            </footer>
        </div>
    );
}
