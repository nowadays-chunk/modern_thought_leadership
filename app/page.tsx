import Link from 'next/link';

const variances = [
  { name: 'Classic Editorial', path: 'classic', description: 'Serif typography, cream background, high readability.', color: 'from-orange-200 to-amber-100' },
  { name: 'Modern Dark Tech', path: 'modern-dark', description: 'Dark mode, neon accents, sleek sans-serif.', color: 'from-purple-900 to-indigo-900' },
  { name: 'Brutalist Bold', path: 'brutalist', description: 'High contrast, raw aesthetic, bold borders.', color: 'from-yellow-400 to-yellow-600' },
  { name: 'Minimalist Focus', path: 'minimalist', description: 'Whitespace driven, clean, distraction-free.', color: 'from-gray-100 to-gray-300' },
  { name: 'Corporate Trust', path: 'corporate', description: 'Professional blue/grey palette, card layout.', color: 'from-slate-700 to-slate-900' },
  { name: 'Creative Vibrant', path: 'creative', description: 'Playful gradients, diagonal sections, dynamic.', color: 'from-pink-500 to-rose-500' },
  { name: 'Newspaper Retro', path: 'newspaper', description: 'Textured paper, multi-column layout, old-school.', color: 'from-stone-300 to-stone-400' },
  { name: 'Cyber Terminal', path: 'cyber-terminal', description: 'Green-on-black, monospace, command line style.', color: 'from-green-900 to-emerald-950 text-green-400' },
  { name: 'Nature Organic', path: 'nature', description: 'Earthy tones, rounded shapes, fluid design.', color: 'from-emerald-700 to-teal-800' },
  { name: 'Bento Grid', path: 'bento', description: 'Grid-based layout, modular, organized.', color: 'from-blue-200 to-indigo-300' },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#030014] font-sans text-white selection:bg-purple-500/30 selection:text-purple-200 relative overflow-x-hidden">
      {/* Background Ambience */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute top-[20%] right-[-10%] w-[30%] h-[50%] bg-blue-500/10 rounded-full blur-[100px] animate-pulse delay-1000"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[50%] h-[40%] bg-cyan-500/10 rounded-full blur-[120px] animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <header className="text-center mb-32 relative">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
            <span className="text-xs font-bold tracking-[0.2em] text-purple-300 uppercase">Design System Catalog</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/40 drop-shadow-2xl">
            Variance.
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed font-light">
            Ten distinct identities. One underlying truth. <br className="hidden md:block" />
            Explore the transformative power of <span className="text-white font-medium">CSS & Layout</span>.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {variances.map((v) => (
            <div key={v.path} className="group relative h-[320px] rounded-3xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all duration-500 hover:shadow-[0_0_50px_-12px_rgba(168,85,247,0.2)] backdrop-blur-sm overflow-hidden flex flex-col">

              {/* Gradient Background Glow on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${v.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>

              {/* Valid Link Structure (Absolute overlay for main click) */}
              <Link href={`/variances/${v.path}`} className="absolute inset-0 z-0 text-[0px]" aria-label={`Launch ${v.name}`}>
                Launch
              </Link>

              <div className="p-8 flex flex-col h-full relative z-10 pointer-events-none">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${v.color} mb-6 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                  {/* Abstract Color Block */}
                </div>

                <h2 className="text-2xl font-bold mb-3 text-white group-hover:text-purple-200 transition-colors">{v.name}</h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-2">
                  {v.description}
                </p>

                <div className="mt-auto flex items-center justify-between pointer-events-auto">
                  <div className="flex items-center gap-2 group/btn">
                    <span className="text-xs font-bold uppercase tracking-widest text-white/50 group-hover:text-white transition-colors">Launch</span>
                    <svg className="w-4 h-4 text-white/50 group-hover:text-white group-hover/btn:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </div>
                  <Link href={`/variances/${v.path}/author`} className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-gray-300 hover:text-white transition-all z-20 hover:scale-105 active:scale-95">
                    Team
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <footer className="mt-32 text-center border-t border-white/5 pt-12">
          <p className="text-gray-500 text-sm">
            Designed by <span className="text-white">Antigravity</span> • Built with Next.js 16 & Tailwind
          </p>
        </footer>
      </div>
    </div>
  );
}
