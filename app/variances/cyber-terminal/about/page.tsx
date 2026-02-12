import Link from 'next/link';
import { companyInfo } from '../../../../lib/dummy-data';

export default function CyberAbout() {
    return (
        <div className="bg-black min-h-screen text-[#00FF00] font-share-tech-mono flex items-center justify-center p-4">
            <div className="max-w-2xl w-full">
                <div className="text-center mb-12">
                    <h1 className="text-6xl font-bold mb-2 glitch-text">SYSTEM INFO</h1>
                    <p className="opacity-70">KERNEL V4.20.69</p>
                </div>

                <div className="border border-[#00FF00] p-8 relative">
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white -mt-1 -ml-1"></div>
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-white -mt-1 -mr-1"></div>
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-white -mb-1 -ml-1"></div>
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white -mb-1 -mr-1"></div>

                    <div className="mb-8">
                        <span className="text-white bg-[#00FF00]/20 px-2 font-bold block mb-2">MISSION_STATEMENT:</span>
                        <p className="text-lg leading-relaxed">
                            "{companyInfo.mission}"
                        </p>
                    </div>

                    <div className="mb-8">
                        <span className="text-white bg-[#00FF00]/20 px-2 font-bold block mb-2">DESCRIPTION:</span>
                        <p className="opacity-80">
                            {companyInfo.description}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 border-t border-[#00FF00] pt-4 text-xs opacity-70">
                        <div>ESTABLISHED: {companyInfo.established}</div>
                        <div className="text-right">LOC: {companyInfo.location}</div>
                    </div>
                </div>

                <div className="text-center mt-12 animate-pulse">
                    <Link href="/variances/cyber-terminal" className="bg-[#00FF00] text-black font-bold px-8 py-3 hover:bg-white transition-colors">
                        [ INITIALIZE BOOT SEQUENCE ]
                    </Link>
                </div>
            </div>
        </div>
    );
}
