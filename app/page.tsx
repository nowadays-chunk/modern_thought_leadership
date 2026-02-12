import Link from 'next/link';

const variances = [
  { name: 'Classic Editorial', path: 'classic', description: 'Serif typography, cream background, high readability.', color: 'bg-[#FDFBF7] text-[#1A1A1A]' },
  { name: 'Modern Dark Tech', path: 'modern-dark', description: 'Dark mode, neon accents, sleek sans-serif.', color: 'bg-[#0F0F12] text-white' },
  { name: 'Brutalist Bold', path: 'brutalist', description: 'High contrast, raw aesthetic, bold borders.', color: 'bg-yellow-400 text-black border-2 border-black' },
  { name: 'Minimalist Focus', path: 'minimalist', description: 'Whitespace driven, clean, distraction-free.', color: 'bg-white text-gray-800 border border-gray-100' },
  { name: 'Corporate Trust', path: 'corporate', description: 'Professional blue/grey palette, card layout.', color: 'bg-slate-50 text-slate-900' },
  { name: 'Creative Vibrant', path: 'creative', description: 'Playful gradients, diagonal sections, dynamic.', color: 'bg-[#FFFDF5] text-gray-900 border-b-4 border-[#FF0080]' },
  { name: 'Newspaper Retro', path: 'newspaper', description: 'Textured paper, multi-column layout, old-school.', color: 'bg-[#F0EAD6] text-black' },
  { name: 'Cyber Terminal', path: 'cyber-terminal', description: 'Green-on-black, monospace, command line style.', color: 'bg-[#0C0C0C] text-[#00FF00] border border-[#00FF00]' },
  { name: 'Nature Organic', path: 'nature', description: 'Earthy tones, rounded shapes, fluid design.', color: 'bg-[#F7F3E8] text-[#4A4036]' },
  { name: 'Bento Grid', path: 'bento', description: 'Grid-based layout, modular, organized.', color: 'bg-[#F2F4F8] text-slate-800' },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 font-sans text-white">
      <header className="py-20 px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Design Variances
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-10">
          One project, ten unique identities. Explore how design systems transform content perception for marketing and presentation.
        </p>
        <div className="flex justify-center gap-4">
          <button className="px-8 py-3 bg-white text-black rounded-full font-bold hover:bg-gray-200 transition-colors">
            Explore Marketing
          </button>
          <button className="px-8 py-3 border border-gray-700 rounded-full font-bold hover:border-white transition-colors">
            View Presentation
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {variances.map((v) => (
            <div key={v.path} className="group block h-full relative">
              <div className={`h-full rounded-xl overflow-hidden transition-all duration-300 transform group-hover:-translate-y-2 group-hover:shadow-2xl relative flex flex-col`}>
                {/* Main Link Overlay */}
                <Link href={`/variances/${v.path}`} className="absolute inset-0 z-0 text-[0px]" aria-label={`View ${v.name}`}>
                  View {v.name}
                </Link>

                {/* Preview "Thumbnail" */}
                <div className={`h-40 p-6 flex items-center justify-center ${v.color} relative z-0`}>
                  <span className="text-2xl font-bold opacity-80">{v.name}</span>
                </div>

                <div className="bg-gray-900 p-6 border-t border-gray-800 h-full flex flex-col relative z-0 pointer-events-none">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">{v.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{v.description}</p>

                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-800 relative z-10 pointer-events-auto">
                    <div className="flex items-center text-blue-500 text-sm font-semibold">
                      <span>Launch</span>
                      <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                    <Link href={`/variances/${v.path}/author`} className="text-gray-500 text-xs font-bold uppercase tracking-wider hover:text-white transition-colors z-20 relative">
                      Meet the Team
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="py-12 border-t border-gray-900 text-center text-gray-600">
        <p>© 2024 Modern Thought Leadership. Designed by Antigravity.</p>
      </footer>
    </div>
  );
}
