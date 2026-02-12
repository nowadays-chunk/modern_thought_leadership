import Link from 'next/link';
import { companyInfo } from '../../../../lib/dummy-data';

export default function BentoAbout() {
    return (
        <div className="bg-gray-50 min-h-screen p-4 md:p-8 font-sans text-gray-900 flex items-center justify-center">
            <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-4 auto-rows-[minmax(200px,auto)]">

                <div className="md:col-span-2 bg-black text-white rounded-[2.5rem] p-12 flex flex-col justify-center">
                    <span className="text-blue-500 font-bold uppercase tracking-widest text-xs mb-4">Our Mission</span>
                    <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-8">
                        "{companyInfo.mission}"
                    </h1>
                    <div className="flex gap-4">
                        <Link href="/variances/bento" className="bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-gray-200 transition-colors">
                            Read Thoughts
                        </Link>
                        <div className="px-6 py-3 rounded-xl font-bold text-gray-500 border border-gray-700">
                            Est. {companyInfo.established}
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-[2.5rem] p-10 border border-gray-100 flex flex-col justify-between">
                    <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-3xl mb-4">🌍</div>
                    <p className="text-lg font-medium text-gray-600 leading-relaxed">
                        {companyInfo.description}
                    </p>
                </div>

                <div className="bg-blue-600 text-white rounded-[2.5rem] p-10 flex flex-col justify-between">
                    <h3 className="text-2xl font-bold">Based in<br />{companyInfo.location}</h3>
                    <div className="mt-8 bg-blue-700/50 p-4 rounded-xl backdrop-blur-sm">
                        <p className="font-bold text-sm">We're hiring!</p>
                        <p className="text-xs text-blue-200">Join our team of thinkers.</p>
                    </div>
                </div>

            </div>
        </div>
    );
}
