import Link from 'next/link';
import { articles } from '../../../../../lib/dummy-data';

export default async function CyberCategory({ params }: { params: Promise<{ category: string }> }) {
    const { category } = await params;
    const categoryName = decodeURIComponent(category);
    const categoryArticles = articles;

    return (
        <div className="bg-black min-h-screen text-[#00FF00] font-share-tech-mono p-4 md:p-8">
            <nav className="mb-8">
                <Link href="/variances/cyber-terminal" className="hover:bg-[#00FF00] hover:text-black px-1">~/home</Link>
                <span className="mx-2">/</span>
                <span className="font-bold text-white">{categoryName}</span>
            </nav>

            <div className="border border-[#00FF00] p-8 min-h-[80vh]">
                <h1 className="text-4xl font-bold mb-8 border-b-2 border-[#00FF00] inline-block pr-8 uppercase">
                    Directory: {categoryName}
                </h1>

                <div className="space-y-2">
                    <div className="grid grid-cols-12 border-b border-[#00FF00]/50 pb-2 mb-2 text-xs font-bold opacity-70">
                        <div className="col-span-2">PERMISSIONS</div>
                        <div className="col-span-6">FILENAME</div>
                        <div className="col-span-2">SIZE</div>
                        <div className="col-span-2">DATE</div>
                    </div>

                    {categoryArticles.map(article => (
                        <Link key={article.slug} href={`/variances/cyber-terminal/article/${article.slug}`} className="grid grid-cols-12 hover:bg-[#00FF00]/10 cursor-pointer py-1 group">
                            <div className="col-span-2 text-xs opacity-70">-r--r--r--</div>
                            <div className="col-span-6 font-bold truncate group-hover:text-white transition-colors">{article.title}</div>
                            <div className="col-span-2 text-xs opacity-70">{article.readTime}</div>
                            <div className="col-span-2 text-xs opacity-70">{article.date}</div>
                        </Link>
                    ))}
                </div>

                <div className="mt-8 text-xs opacity-50">
                    Total {categoryArticles.length} files found.
                </div>
            </div>
        </div>
    );
}
