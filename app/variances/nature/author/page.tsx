import Link from 'next/link';
import { authors } from '../../../../lib/dummy-data';

export default function NatureAuthors() {
    return (
        <div className="bg-[#F3F6E6] text-[#2C3E2C] font-lora min-h-screen">
            <nav className="p-8 flex justify-between items-center max-w-6xl mx-auto">
                <Link href="/variances/nature" className="text-2xl font-bold tracking-tight text-[#4A6741]">
                    Biosphere<span className="text-[#a4c639]">.</span>
                </Link>
                <div className="text-sm font-nunito uppercase tracking-widest text-[#4A6741] font-bold">
                    Community
                </div>
            </nav>

            <main className="max-w-6xl mx-auto px-8 py-16">
                <header className="text-center mb-24">
                    <h1 className="text-5xl md:text-6xl font-light mb-8 text-[#1A261A]">Our <span className="italic text-[#4A6741]">Keepers</span></h1>
                    <p className="text-xl text-[#5F7A56] max-w-2xl mx-auto font-light">
                        Those who tend the garden of ideas, cultivating wisdom for a sustainable future.
                    </p>
                </header>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {authors.map((author) => (
                        <div key={author.id} className="text-center group">
                            <div className="relative w-48 h-48 mx-auto mb-6">
                                <div className="absolute inset-0 bg-[#E2E8D5] rounded-full scale-90 group-hover:scale-100 transition-transform duration-500 ease-out"></div>
                                <div className="absolute inset-0 border border-[#B5C9A9] rounded-full scale-100 group-hover:scale-90 transition-transform duration-500"></div>
                                {/* Image Placeholder */}
                            </div>
                            <Link href={`/variances/nature/author/${author.id}`}>
                                <h3 className="text-xl font-medium mb-2 group-hover:text-[#4A6741] transition-colors">{author.name}</h3>
                            </Link>
                            <div className="text-xs font-nunito uppercase tracking-widest text-[#7A9672] mb-4">{author.role}</div>
                            <p className="text-[#5F7A56] text-sm leading-relaxed mb-6 line-clamp-3">
                                {author.bio}
                            </p>
                            <Link href={`/variances/nature/author/${author.id}`} className="text-[#4A6741] font-nunito text-xs font-bold uppercase hover:underline">
                                View Journal
                            </Link>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
