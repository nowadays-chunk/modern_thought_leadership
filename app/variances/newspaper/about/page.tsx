import Link from 'next/link';
import { companyInfo } from '../../../../lib/dummy-data';

export default function NewspaperAbout() {
    return (
        <div className="max-w-[800px] mx-auto p-4 md:p-12 bg-[#F0EAD6] font-serif text-black min-h-screen">
            <div className="border border-black p-12 text-center">
                <h1 className="font-sans font-bold uppercase tracking-widest text-sm mb-4">Established {companyInfo.established}</h1>
                <h2 className="font-unifraktur text-5xl mb-8">About The Chronicle</h2>
                <div className="w-16 h-px bg-black mx-auto mb-8"></div>
                <p className="font-crimson text-xl leading-relaxed mb-8">
                    "{companyInfo.mission}"
                </p>
                <p className="font-crimson text-lg mb-12">
                    {companyInfo.description}
                </p>

                <div className="border-t border-b border-black py-4 mb-12">
                    <p className="font-sans font-bold uppercase text-xs">
                        Published in {companyInfo.location}
                    </p>
                </div>

                <Link href="/variances/newspaper" className="font-sans font-bold uppercase text-xs hover:underline">
                    Return to Front Page
                </Link>
            </div>
        </div>
    );
}
