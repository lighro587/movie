import { Search, LogOut } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { movies } from "@/lib/movies";

export default function DiscoverPage() {
  return (
    <div className="px-6 py-8 flex flex-col gap-8 max-w-md mx-auto">
      {/* Header */}
      <header className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-purple-600 w-10 h-10 rounded-full flex items-center justify-center shadow-lg shadow-purple-600/30">
             <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent ml-1"></div>
          </div>
          <h1 className="text-xl font-black tracking-tight uppercase">VibeCheck</h1>
        </div>
        <button className="text-white/80 hover:text-white transition-colors">
          <LogOut size={22} />
        </button>
      </header>

      {/* Search */}
      <div className="relative group">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-purple-400 transition-colors" size={18} />
        <input 
          type="text" 
          placeholder="Search movies, genres..." 
          className="w-full bg-[#15151E] border border-white/5 rounded-2xl py-4.5 pl-14 pr-6 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-purple-600/30 transition-all placeholder:text-white/20"
        />
      </div>

      {/* Trending Now */}
      <section className="flex flex-col gap-5">
        <div className="flex justify-between items-center px-1">
          <h2 className="text-lg font-black uppercase tracking-tight">Trending Now</h2>
          <Link href="/trending" className="text-purple-500 text-xs font-bold uppercase tracking-wider">View All</Link>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-6 px-6">
          {movies.map((movie) => (
            <Link key={movie.id} href={`/movie/${movie.id}`} className="flex-shrink-0 w-36 group">
              <div className="relative aspect-[2/3] rounded-3xl overflow-hidden mb-3 shadow-2xl">
                <Image 
                  src={movie.imagePath} 
                  alt={movie.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-md px-2 py-1 rounded-lg border border-white/10">
                  <span className="text-[10px] font-bold text-white">{movie.rating}</span>
                </div>
              </div>
              <h3 className="text-[11px] font-black truncate uppercase tracking-wider mb-0.5">{movie.title}</h3>
              <p className="text-[10px] text-white/30 uppercase font-black">{movie.category[0]}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Vibe of the Day */}
      <section className="flex flex-col gap-5">
        <div className="flex justify-between items-center px-1">
          <h2 className="text-lg font-black uppercase tracking-tight">Vibe of the Day</h2>
          <div className="flex items-center gap-1.5">
             <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></span>
             <span className="text-purple-500 text-[10px] font-black uppercase tracking-widest">Hype</span>
          </div>
        </div>
        <Link href={`/movie/${movies[0].id}`} className="relative aspect-[16/10] rounded-[32px] overflow-hidden group shadow-2xl">
          <Image 
            src={movies[0].imagePath} 
            alt={movies[0].title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/20 to-transparent flex flex-col justify-end p-8">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50 mb-2">Featured Today</span>
            <h3 className="text-2xl font-black uppercase tracking-tight leading-none mb-3">{movies[0].title}</h3>
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-black uppercase tracking-widest text-white/40">{movies[0].duration}</span>
              <span className="w-1 h-1 bg-white/20 rounded-full"></span>
              <span className="text-[10px] font-black uppercase tracking-widest text-white/40">{movies[0].category.slice(0, 2).join(" / ")}</span>
            </div>
          </div>
        </Link>
      </section>
    </div>
  );
}
