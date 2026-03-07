import Link from 'next/link';
import { articles } from '../../../lib/dummy-data';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "The Daily Dispatch - Editorial Reports on Progress",
    description: "The front page of progress. Critical analysis, editorial reports, and the stories that shape our world.",
    keywords: ["newspaper design", "editorial reports", "market analysis", "current events", "analytical journalism"],
};

export default function NewspaperHome() {
    return (
        <div className="max-w-[1280px] mx-auto p-4 md:p-8 bg-[#F0EAD6] select-none cursor-default font-serif text-black">
            <header className="border-b-[3px] border-black pb-4 mb-8 text-center">
                <div className="flex justify-between items-center border-b border-black pb-2 mb-4 text-xs font-bold uppercase tracking-widest font-sans">
                    <span>Vol. CI No. 24,112</span>
                    <span>New York, Friday, October 25, 2024</span>
                    <span>Price: Free</span>
                </div>
                <h1 className="font-unifraktur text-6xl md:text-9xl mb-4 leading-none tracking-tight">
                    The Daily Chronicle
                </h1>
                <div className="border-t border-b border-double border-black py-2 mt-4 text-sm font-bold uppercase flex justify-around font-sans">
                    <span>Weather: Fair, 65°F</span>
                    <span>•</span>
                    <Link href="/variances/newspaper/about" className="hover:underline">About Us</Link>
                    <span>•</span>
                    <Link href="/variances/newspaper/author" className="hover:underline">Staff</Link>
                    <span>•</span>
                    <span>Established 1821</span>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Left Column - Navigation/Index */}
                <div className="md:col-span-1 border-r border-black pr-8 hidden md:block">
                    <h3 className="font-bold border-b border-black mb-2 uppercase text-sm font-sans">Departments</h3>
                    <ul className="text-sm space-y-1 font-sans mb-8">
                        <li><Link href="/variances/newspaper/category/technology" className="hover:underline">Technology (Page 2)</Link></li>
                        <li><Link href="/variances/newspaper/category/design" className="hover:underline">Design Arts (Page 4)</Link></li>
                        <li><Link href="/variances/newspaper/category/business" className="hover:underline">Business (Page 6)</Link></li>
                    </ul>

                    <h3 className="font-bold border-b border-black mb-2 uppercase text-sm font-sans">Notices</h3>
                    <p className="text-xs italic mb-4">
                        Subscribers are requested to report any irregularities in delivery to the circulation manager.
                    </p>
                </div>

                {/* Center Column - Main Stories */}
                <div className="md:col-span-2">
                    {articles.map((article, i) => (
                        <div key={article.slug} className={`mb-8 ${i !== articles.length - 1 ? 'border-b border-black pb-8' : ''}`}>
                            <Link href={`/variances/newspaper/article/${article.slug}`}>
                                <h2 className="text-3xl md:text-4xl font-bold font-crimson mb-2 leading-tight hover:underline">
                                    {article.title}
                                </h2>
                            </Link>
                            <div className="flex justify-between items-center text-xs font-bold font-sans mb-2 uppercase">
                                <span>By {article.author}</span>
                                <span>{article.category} Section</span>
                            </div>
                            <p className="font-crimson text-lg leading-snug text-justify">
                                {article.excerpt}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Right Column - Ads/Extras */}
                <div className="md:col-span-1 border-l border-black pl-8 hidden md:block">
                    <div className="border border-black p-4 text-center mb-8">
                        <h4 className="font-bold font-sans uppercase text-xs mb-2">Advertisement</h4>
                        <p className="font-crimson text-sm italic">
                            "Dr. Jenkins' Digital Elixir - For the User Who Wants It All!"
                        </p>
                    </div>
                    <div className="border border-black p-4 text-center">
                        <h4 className="font-bold font-sans uppercase text-xs mb-2">Notice</h4>
                        <p className="font-crimson text-sm">
                            The Editorial Board seeks new manuscripts on topics of modern significance.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
