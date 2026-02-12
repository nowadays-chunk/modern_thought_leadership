import Link from 'next/link';
import { articles } from '../../../../../lib/dummy-data';

export default async function NewspaperCategory({ params }: { params: Promise<{ category: string }> }) {
    const { category } = await params;
    const categoryName = decodeURIComponent(category);
    const categoryArticles = articles;

    return (
        <div className="max-w-[1000px] mx-auto p-4 md:p-8 bg-[#F0EAD6] font-serif text-black min-h-screen">
            <div className="border border-black p-12">
                <div className="text-center border-b-2 border-black pb-8 mb-8">
                    <h4 className="font-sans font-bold uppercase tracking-widest text-xs mb-2">Department of</h4>
                    <h1 className="font-unifraktur text-6xl capitalize">{categoryName}</h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {categoryArticles.map(article => (
                        <div key={article.slug} className="text-center">
                            <div className="w-full h-48 border border-black p-1 mb-4">
                                <div className="w-full h-full bg-gray-200 grayscale contrast-125 flex items-center justify-center text-xs font-sans text-gray-500">
                                    [Illustration Plate]
                                </div>
                            </div>
                            <Link href={`/variances/newspaper/article/${article.slug}`}>
                                <h3 className="font-crimson text-2xl font-bold leading-tight mb-2 hover:underline">
                                    {article.title}
                                </h3>
                            </Link>
                            <p className="font-crimson text-sm leading-snug">
                                {article.excerpt}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center font-sans text-sm font-bold">
                    <Link href="/variances/newspaper" className="uppercase border border-black px-4 py-2 hover:bg-black hover:text-[#F0EAD6] transition-colors">
                        Return to Directory
                    </Link>
                </div>
            </div>
        </div>
    );
}
