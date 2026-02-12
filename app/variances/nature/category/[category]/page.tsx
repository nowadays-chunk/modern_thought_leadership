import Link from 'next/link';
import { articles } from '../../../../../lib/dummy-data';

export default async function NatureCategory({ params }: { params: Promise<{ category: string }> }) {
    const { category } = await params;
    const categoryName = decodeURIComponent(category);
    const categoryArticles = articles;

    return (
        <div className="bg-[#F3F6E6] text-[#2C3E2C] font-lora min-h-screen flex flex-col items-center">
            <nav className="w-full p-8 flex justify-center sticky top-0 bg-[#F3F6E6]/95 backdrop-blur z-20">
                <Link href="/variances/nature" className="text-[#4A6741] font-bold text-xl">Biosphere<span className="text-[#a4c639]">.</span></Link>
            </nav>

            <div className="max-w-4xl w-full px-8 py-16">
                <div className="text-center mb-24 relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#B5C9A9]/20 rounded-full blur-3xl -z-10"></div>
                    <h4 className="font-nunito font-bold uppercase tracking-[0.2em] text-[#7A9672] mb-4 text-xs">Environment</h4>
                    <h1 className="text-6xl md:text-8xl font-thin text-[#2C3E2C] capitalize">{categoryName}</h1>
                </div>

                <div className="space-y-16">
                    {categoryArticles.map((article) => (
                        <div key={article.slug} className="group flex flex-col md:flex-row gap-8 items-start border-b border-[#E2E8D5] pb-16 last:border-0 hover:bg-[#EAF0DE] p-8 -mx-8 rounded-3xl transition-colors">
                            <div className="w-full md:w-1/3 aspect-[4/3] bg-[#D4DEC3] rounded-2xl overflow-hidden">
                                <div className="w-full h-full bg-[#4A6741]/10 group-hover:scale-105 transition-transform duration-700"></div>
                            </div>
                            <div className="md:w-2/3">
                                <div className="flex items-center gap-3 text-xs font-nunito uppercase tracking-widest text-[#7A9672] mb-4">
                                    <span>{article.date}</span>
                                    <span className="w-1 h-1 rounded-full bg-[#B5C9A9]"></span>
                                    <span>{article.readTime}</span>
                                </div>
                                <Link href={`/variances/nature/article/${article.slug}`}>
                                    <h2 className="text-3xl font-medium text-[#1A261A] mb-4 group-hover:text-[#4A6741] transition-colors">
                                        {article.title}
                                    </h2>
                                </Link>
                                <p className="text-[#5F7A56] leading-relaxed">
                                    {article.excerpt}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
