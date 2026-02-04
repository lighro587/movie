import { ChevronLeft, MoreHorizontal, Plus, Play, Star, Clock } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { movies } from "@/lib/movies";
import { notFound } from "next/navigation";

export default async function MovieDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const movie = movies.find((m) => m.id === id);

  if (!movie) {
    notFound();
  }

  return (
    <div className="relative min-h-screen bg-[#09090B] max-w-md mx-auto overflow-hidden">
      {/* Background Poster */}
      <div className="absolute top-0 left-0 right-0 h-[65vh]">
        <Image 
          src={movie.imagePath} 
          alt={movie.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/40 to-black/30" />
      </div>

      {/* Top Navigation */}
      <div className="relative z-10 flex justify-between items-center px-6 py-8">
        <Link href="/" className="w-11 h-11 bg-black/20 backdrop-blur-2xl rounded-2xl flex items-center justify-center border border-white/10 hover:bg-black/40 transition-colors">
          <ChevronLeft size={24} />
        </Link>
        <button className="w-11 h-11 bg-black/20 backdrop-blur-2xl rounded-2xl flex items-center justify-center border border-white/10 hover:bg-black/40 transition-colors">
          <MoreHorizontal size={24} />
        </button>
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 mt-[28vh] flex flex-col gap-8">
        <div>
          <h1 className="text-4xl font-black uppercase tracking-tighter leading-[0.9] mb-5">{movie.title}</h1>
          <div className="flex flex-wrap gap-2 mb-8">
            {movie.category.map((cat) => (
              <span key={cat} className="bg-purple-600/10 backdrop-blur-md px-3.5 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-[0.15em] border border-purple-500/20 text-purple-400">
                {cat}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-purple-600/20 rounded-lg flex items-center justify-center">
                <Star size={14} className="text-purple-500 fill-purple-500" />
              </div>
              <span className="text-sm font-black tracking-widest">{movie.rating}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center">
                <Clock size={14} className="text-white/40" />
              </div>
              <span className="text-sm font-bold text-white/50 tracking-wider">{movie.duration}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button className="flex-[3] bg-purple-600 hover:bg-purple-700 transition-all h-16 rounded-[20px] flex items-center justify-center gap-3 shadow-xl shadow-purple-600/40 group active:scale-95">
            <Play size={20} className="fill-white group-hover:translate-x-0.5 transition-transform" />
            <span className="font-black uppercase tracking-[0.25em] text-sm">Watch Now</span>
          </button>
          <button className="flex-1 bg-white/5 hover:bg-white/10 transition-all backdrop-blur-2xl rounded-[20px] flex items-center justify-center border border-white/10 active:scale-95">
            <Plus size={26} />
          </button>
        </div>

        {/* Synopsis */}
        <div className="flex flex-col gap-4 pb-32">
          <div className="flex items-center gap-3">
             <div className="h-[2px] w-8 bg-purple-600"></div>
             <h2 className="text-[11px] font-black uppercase tracking-[0.3em] text-white/30">Synopsis</h2>
          </div>
          <p className="text-[15px] leading-relaxed text-white/60 font-medium italic">
            &quot;{movie.description}&quot;
          </p>
        </div>
      </div>
    </div>
  );
}
