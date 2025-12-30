import { useEffect, useState } from "react";
import { Link } from "wouter";
import Layout from "@/components/layout";
import { storage } from "@/lib/storage";
import { MOCK_SCHEDULED } from "@/lib/mock-data";
import { ScheduledGame } from "@/types/golf";
import { Calendar, CloudSun, ArrowRight, Play, Trophy, Users, MapPin, Zap } from "lucide-react";
import heroImage from "@assets/generated_images/scenic_golf_course_fairway_at_sunrise.png";
import { format } from "date-fns";

export default function HomePage() {
  const [upcoming, setUpcoming] = useState<ScheduledGame[]>([]);

  useEffect(() => {
    const stored = storage.getScheduledGames();
    if (stored.length === 0) {
      storage.saveScheduledGame(MOCK_SCHEDULED[0]);
      setUpcoming([MOCK_SCHEDULED[0]]);
    } else {
      setUpcoming(stored);
    }
  }, []);

  return (
    <Layout>
      {/* Dynamic Header Experience */}
      <div className="px-6 pt-4 pb-8 space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <p className="text-muted-foreground font-medium">Good Morning,</p>
            <h1 className="text-3xl font-bold font-sport">TIGER WOODS</h1>
          </div>
          <div className="bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 border border-primary/20">
            <Trophy size={14} /> SCRATCH
          </div>
        </div>

        {/* Hero Experience Card */}
        <div className="relative h-56 rounded-[2.5rem] overflow-hidden group neo-shadow">
          <img 
            src={heroImage} 
            alt="Golf Course" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <div className="absolute bottom-6 left-8 right-8 flex justify-between items-end">
            <div>
              <p className="text-primary font-bold text-xs uppercase tracking-widest mb-1 flex items-center gap-1">
                <Zap size={14} fill="currentColor" /> Active Session
              </p>
              <h2 className="text-2xl font-bold font-sport leading-none">PINEHURST NO. 2</h2>
              <p className="text-muted-foreground text-sm flex items-center gap-1 mt-1">
                <MapPin size={12} /> Pinehurst, NC
              </p>
            </div>
            <Link href="/setup">
              <button className="bg-primary text-background p-4 rounded-2xl shadow-lg shadow-primary/20 active:scale-90 transition-all">
                <Play fill="currentColor" size={24} />
              </button>
            </Link>
          </div>
        </div>

        {/* Rapid Access Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-secondary/50 border border-white/5 p-5 rounded-[2rem] space-y-3">
             <div className="w-10 h-10 bg-blue-500/10 text-blue-400 rounded-xl flex items-center justify-center">
                <CloudSun size={20} />
             </div>
             <div>
               <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Forecast</p>
               <p className="font-bold">72° Sunny</p>
             </div>
          </div>
          <div className="bg-secondary/50 border border-white/5 p-5 rounded-[2rem] space-y-3">
             <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                <Users size={20} />
             </div>
             <div>
               <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Players</p>
               <p className="font-bold">2 Friends</p>
             </div>
          </div>
        </div>

        {/* Personalized "Round Feed" */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold font-sport uppercase tracking-tight">UPCOMING EVENTS</h2>
            <button className="text-primary text-xs font-bold uppercase tracking-wider">Explore</button>
          </div>
          
          <div className="space-y-4">
            {upcoming.map((game) => (
              <div key={game.id} className="bg-secondary/30 rounded-3xl p-6 border border-white/5 relative group hover:bg-secondary/50 transition-colors">
                 <div className="flex justify-between items-start mb-6">
                   <div className="flex gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-2xl flex flex-col items-center justify-center text-primary border border-primary/20">
                         <span className="text-[10px] font-bold uppercase leading-none">{format(new Date(game.date), 'MMM')}</span>
                         <span className="text-lg font-bold font-sport leading-none">{format(new Date(game.date), 'd')}</span>
                      </div>
                      <div>
                        <h3 className="font-bold pr-8">{game.courseName}</h3>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <Calendar size={12} /> {game.teeTime} Tee Time
                        </p>
                      </div>
                   </div>
                 </div>

                 <div className="flex gap-2">
                    <button className="flex-1 bg-white/5 hover:bg-white/10 text-xs font-bold py-3 rounded-xl transition-colors">
                      Edit
                    </button>
                    <Link href={`/setup?gameId=${game.id}`} className="flex-1">
                      <button className="w-full bg-primary text-background text-xs font-bold py-3 rounded-xl shadow-lg shadow-primary/10">
                        Check In
                      </button>
                    </Link>
                 </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
