import { LogOut, Pencil, Brain, Heart, Flame, Smile, Check, Plus, Bell, Moon, Languages, Trash2, ChevronRight } from "lucide-react";
import Image from "next/image";

export default function AccountPage() {
  return (
    <div className="px-6 py-8 flex flex-col gap-10 max-w-md mx-auto pb-32">
      {/* Header */}
      <header className="flex justify-between items-center">
        <h1 className="text-xl font-black uppercase tracking-widest text-white/40">Profile</h1>
        <button className="text-white/80 hover:text-white transition-colors">
          <LogOut size={22} />
        </button>
      </header>

      {/* Profile Info */}
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="w-32 h-32 rounded-full border-4 border-purple-600/20 p-1">
            <div className="w-full h-full rounded-full overflow-hidden relative bg-gradient-to-tr from-purple-600 to-pink-500">
              <div className="absolute inset-0 bg-black/20 z-0"></div>
              <div className="absolute inset-0 flex items-center justify-center text-4xl font-black z-10">AR</div>
            </div>
          </div>
          <button className="absolute bottom-1 right-1 bg-purple-600 w-10 h-10 rounded-full flex items-center justify-center border-4 border-[#09090B] shadow-lg">
            <Pencil size={16} />
          </button>
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-black uppercase tracking-tight">Alex Rivera</h2>
          <p className="text-xs font-bold text-white/30 uppercase tracking-widest mt-1">Member since Oct 2023</p>
        </div>
      </div>

      {/* Vibe History */}
      <section className="flex flex-col gap-5">
        <div className="flex justify-between items-center px-1">
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-white/40">Vibe History</h2>
          <button className="text-purple-500 text-[10px] font-black uppercase tracking-wider">View All</button>
        </div>
        <div className="bg-[#15151E] rounded-[32px] p-6 border border-white/5 flex flex-col gap-6 shadow-xl">
          <div className="grid grid-cols-4 gap-4">
            <div className="flex flex-col items-center gap-3 group cursor-pointer">
              <div className="w-14 h-14 bg-purple-600/20 rounded-2xl flex items-center justify-center text-purple-500 group-hover:scale-110 transition-transform">
                <Brain size={24} />
              </div>
              <span className="text-[8px] font-black uppercase tracking-widest text-center leading-tight text-white/40 group-hover:text-white transition-colors">Mind-Bending</span>
            </div>
            <div className="flex flex-col items-center gap-3 group cursor-pointer">
              <div className="w-14 h-14 bg-orange-500/20 rounded-2xl flex items-center justify-center text-orange-500 group-hover:scale-110 transition-transform">
                <Heart size={24} />
              </div>
              <span className="text-[8px] font-black uppercase tracking-widest text-center leading-tight text-white/40 group-hover:text-white transition-colors">Cozy</span>
            </div>
            <div className="flex flex-col items-center gap-3 group cursor-pointer">
              <div className="w-14 h-14 bg-yellow-500/20 rounded-2xl flex items-center justify-center text-yellow-500 group-hover:scale-110 transition-transform">
                <Flame size={24} />
              </div>
              <span className="text-[8px] font-black uppercase tracking-widest text-center leading-tight text-white/40 group-hover:text-white transition-colors">Hype</span>
            </div>
            <div className="flex flex-col items-center gap-3 group cursor-pointer">
              <div className="w-14 h-14 bg-green-500/20 rounded-2xl flex items-center justify-center text-green-500 group-hover:scale-110 transition-transform">
                <Smile size={24} />
              </div>
              <span className="text-[8px] font-black uppercase tracking-widest text-center leading-tight text-white/40 group-hover:text-white transition-colors">Chill</span>
            </div>
          </div>
          <div className="h-[1px] bg-white/5 w-full"></div>
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-white/40 uppercase tracking-widest">Total Vibe Checks</span>
            <span className="text-lg font-black text-purple-500">128</span>
          </div>
        </div>
      </section>

      {/* Streaming Services */}
      <section className="flex flex-col gap-5">
        <h2 className="text-sm font-black uppercase tracking-[0.2em] text-white/40 px-1">Streaming Services</h2>
        <div className="grid grid-cols-2 gap-4">
           {[
             { name: "Netflix", color: "bg-red-600", active: true },
             { name: "Max", color: "bg-blue-600", active: true },
             { name: "Disney+", color: "bg-blue-800", active: false }
           ].map((service) => (
             <div key={service.name} className="bg-[#15151E] p-4 rounded-2xl border border-white/5 flex items-center justify-between hover:border-white/10 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`${service.color} w-8 h-8 rounded-lg flex items-center justify-center font-black text-[10px] text-white`}>{service.name[0]}</div>
                  <span className="text-xs font-bold">{service.name}</span>
                </div>
                <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${service.active ? 'bg-green-500 border-green-500 text-[#09090B]' : 'border-white/10'}`}>
                  {service.active && <Check size={12} strokeWidth={4} />}
                </div>
             </div>
           ))}
           <div className="bg-[#15151E] p-4 rounded-2xl border border-white/5 border-dashed flex items-center justify-center gap-2 text-purple-500 hover:bg-white/5 transition-colors cursor-pointer">
              <Plus size={16} />
              <span className="text-[10px] font-black uppercase tracking-widest">Add More</span>
           </div>
        </div>
      </section>

      {/* App Settings */}
      <section className="flex flex-col gap-5">
        <h2 className="text-sm font-black uppercase tracking-[0.2em] text-white/40 px-1">App Settings</h2>
        <div className="flex flex-col gap-3">
          <div className="bg-[#15151E] p-5 rounded-[24px] border border-white/5 flex items-center justify-between hover:bg-[#1A1A24] transition-colors cursor-pointer">
             <div className="flex items-center gap-4">
                <Bell size={20} className="text-white/40" />
                <span className="text-sm font-bold">Push Notifications</span>
             </div>
             <div className="w-10 h-5 bg-purple-600 rounded-full relative">
                <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
             </div>
          </div>
          <div className="bg-[#15151E] p-5 rounded-[24px] border border-white/5 flex items-center justify-between hover:bg-[#1A1A24] transition-colors cursor-pointer">
             <div className="flex items-center gap-4">
                <Moon size={20} className="text-white/40" />
                <span className="text-sm font-bold">Dark Mode</span>
             </div>
             <div className="w-10 h-5 bg-purple-600 rounded-full relative">
                <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
             </div>
          </div>
          <div className="bg-[#15151E] p-5 rounded-[24px] border border-white/5 flex items-center justify-between hover:bg-[#1A1A24] transition-colors cursor-pointer">
             <div className="flex items-center gap-4">
                <Languages size={20} className="text-white/40" />
                <span className="text-sm font-bold">Language & Subtitles</span>
             </div>
             <ChevronRight size={18} className="text-white/20" />
          </div>
          <div className="bg-[#15151E] p-5 rounded-[24px] border border-white/5 flex items-center justify-between group hover:bg-red-500/5 transition-colors cursor-pointer">
             <div className="flex items-center gap-4">
                <Trash2 size={20} className="text-red-500/50 group-hover:text-red-500 transition-colors" />
                <span className="text-sm font-bold text-red-500/50 group-hover:text-red-500 transition-colors">Delete Account</span>
             </div>
          </div>
        </div>
      </section>
      
      <p className="text-center text-[10px] font-bold text-white/10 uppercase tracking-[0.3em] mt-4">VibeCheck Cinema v2.4.1</p>
    </div>
  );
}
