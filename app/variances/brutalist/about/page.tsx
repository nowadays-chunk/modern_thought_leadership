import Link from 'next/link';
import { companyInfo } from '../../../../lib/dummy-data';

export default function BrutalistAbout() {
    return (
        <div className="min-h-screen bg-white p-4 font-space-mono flex flex-col items-center justify-center text-center">
            <div className="max-w-4xl border-[12px] border-black p-8 md:p-24 shadow-[16px_16px_0px_0px_rgba(250,204,21,1)]">
                <h1 className="text-7xl md:text-9xl font-black uppercase leading-none mb-8">
                    WE ARE<br /><span className="bg-black text-white px-4">THE RAW</span>
                </h1>
                <p className="text-2xl md:text-4xl font-bold mb-12 uppercase leading-snug">
                    {companyInfo.mission}
                </p>
                <div className="bg-yellow-400 border-4 border-black p-8 transform rotate-1 mb-12">
                    <p className="font-bold text-xl uppercase">
                        {companyInfo.description}
                    </p>
                </div>
                <Link href="/variances/brutalist" className="inline-block text-2xl font-black uppercase border-b-8 border-black hover:border-yellow-400 hover:bg-black hover:text-white transition-all px-2">
                    Enter The Grid -{'>'}
                </Link>
            </div>
        </div>
    );
}
