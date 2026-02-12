import Link from 'next/link';
import { articles } from '../../../../../lib/dummy-data';

export default async function CreativeCategory({ params }: { params: Promise<{ category: string }> }) {
    const { category } = await params;
    const categoryName = decodeURIComponent(category);
    const categoryArticles = articles;

    return (
        <div className="min-h-screen bg-[#FFFDF5] p-6 md:p-12 overflow-x-hidden">
            <nav className="flex justify-between items-center mb-16">
                <Link href="/variances/creative" className="font-poppins font-bold text-xl tracking-tight hover:text-[#FF0080]">
                    Creative<span className="text-[#FF0080]">.</span>Co
                </Link>
                <div className="hidden md:flex space-x-6 font-bold text-sm">
                    <span className="text-gray-400">/</span>
                    <span className="uppercase tracking-widest">{categoryName}</span>
                </div>
            </nav>

            <header className="mb-24 relative">
                <h1 className="font-serif text-7xl md:text-9xl font-black italic text-transparent bg-clip-text bg-gradient-to-r from-[#FF0080] via-[#FFDD00] to-[#00FFCC] leading-none mb-6">
                    {categoryName}
                </h1>
                <p className="font-poppins text-2xl font-bold max-w-xl">
                    Curated stories about {categoryName} and its impact on culture.
                </p>
                <div className="absolute -z-10 top-1/2 left-1/2 w-[600px] h-[600px] bg-[#FFDD00]/20 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
            </header>

            <div className="grid gap-16">
                {categoryArticles.map((article, i) => (
                    <Link key={article.slug} href={`/variances/creative/article/${article.slug}`}>
                        <div className="group flex flex-col md:flex-row items-center gap-8 md:gap-16 cursor-pointer">
                            <span className="font-serif text-6xl md:text-8xl font-black text-gray-200 group-hover:text-[#00FFCC] transition-colors">
                                0{i + 1}
                            </span>
                            <div>
                                <h2 className="font-serif text-4xl md:text-6xl font-bold italic mb-4 group-hover:translate-x-4 transition-transform duration-300">
                                    {article.title}
                                </h2>
                                <p className="font-poppins text-lg text-gray-500 max-w-2xl">
                                    {article.excerpt}
                                </p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
