import Link from 'next/link';
import { authors } from '../../../../lib/dummy-data';

export default function BentoAuthors() {
    return (
        <div className="bg-gray-50 min-h-screen p-4 md:p-8 font-sans text-gray-900">
            <header className="flex justify-between items-center mb-8 max-w-[1600px] mx-auto">
                <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-gray-100">
                    <Link href="/variances/bento" className="font-bold text-xl tracking-tight">bento.</Link>
                </div>
                <div className="bg-black text-white px-6 py-3 rounded-full font-bold text-sm">
                    AUTHORS DIRECTORY
                </div>
            </header>

            <main className="max-w-[1600px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {/* Title Block */}
                    <div className="md:col-span-2 bg-blue-600 text-white rounded-[2rem] p-10 flex flex-col justify-center">
                        <h1 className="text-5xl font-black mb-4">Meet the <br />Team.</h1>
                        <p className="opacity-80 text-lg font-medium max-w-sm">
                            Diverse perspectives, one platform. Explore the minds behind the content.
                        </p>
                    </div>

                    {authors.map((author, i) => (
                        <Link key={author.id} href={`/variances/bento/author/${author.id}`} className={`group bg-white rounded-[2rem] p-8 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center ${i === 0 ? 'bg-yellow-50 border-yellow-100' : ''}`}>
                            <div className="w-24 h-24 bg-gray-100 rounded-full mb-6 group-hover:scale-110 transition-transform"></div>
                            <h2 className="text-2xl font-black mb-1 group-hover:text-blue-600 transition-colors">{author.name}</h2>
                            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-lg text-xs font-bold uppercase mb-6 group-hover:bg-blue-50 group-hover:text-blue-600">
                                {author.role}
                            </span>
                            <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3">
                                {author.bio}
                            </p>
                            <div className="mt-auto w-full pt-4 border-t border-gray-50 flex justify-between items-center text-xs font-bold text-gray-400">
                                <span>PROFILE</span>
                                <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-black group-hover:bg-blue-600 group-hover:text-white transition-colors">→</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </main>
        </div>
    );
}
