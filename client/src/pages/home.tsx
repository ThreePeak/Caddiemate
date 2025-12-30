import { useEffect, useState } from "react";
import { Link } from "wouter";
import Layout from "@/components/layout";
import { storage } from "@/lib/storage";
import { MOCK_SCHEDULED } from "@/lib/mock-data";
import { ScheduledGame, Round } from "@/types/golf";
import { Calendar, CloudSun, Play, Trophy, Users, MapPin, Zap, Wind, Droplets } from "lucide-react";
import heroImage from "@assets/generated_images/scenic_golf_course_fairway_at_sunrise.png";
import { format } from "date-fns";

export default function HomePage() {
  const [upcoming, setUpcoming] = useState<ScheduledGame[]>([]);
  const [activeRound, setActiveRound] = useState<Round | null>(null);

  useEffect(() => {
    // Check for active round
    const rounds = storage.getRounds();
    const active = rounds.find(r => r.status === 'active');
    setActiveRound(active || null);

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

        {/* Hero Experience Card - Dynamic based on active round */}
        <div className="relative h-64 rounded-[2.5rem] overflow-hidden group neo-shadow">
          <img 
            src={heroImage} 
            alt="Golf Course" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          
          <div className="absolute top-6 left-8">
            <div className="bg-background/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-[10px] font-bold text-white uppercase tracking-wider">
                {activeRound ? "Round in Progress" : "Next Round Ready"}
              </span>
            </div>
          </div>

          <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
            <div className="space-y-1">
              <h2 className="text-3xl font-bold font-sport leading-none text-white uppercase tracking-tight">
                {activeRound ? activeRound.courseName : "START NEW ROUND"}
              </h2>
              <p className="text-white/70 text-sm flex items-center gap-1">
                <MapPin size={14} /> {activeRound ? "Playing now" : "Browse 40k+ courses"}
              </p>
            </div>
            <Link href={activeRound ? `/round/${activeRound.id}` : "/setup"}>
              <button className="bg-primary text-background p-5 rounded-[2rem] shadow-xl shadow-primary/30 active:scale-90 transition-all group-hover:bg-accent group-hover:text-accent-foreground">
                <Play fill="currentColor" size={28} />
              </button>
            </Link>
          </div>
        </div>

        {/* Real-time Weather/Conditions Hub */}
        <section className="bg-secondary/30 border border-white/5 rounded-[2.5rem] p-6 space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
              <CloudSun size={14} className="text-primary" /> Conditions Hub
            </h2>
            <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold">LIVE</span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="bg-background/40 p-4 rounded-3xl border border-white/5 text-center">
              <Droplets size={20} className="mx-auto text-blue-400 mb-2" />
              <p className="text-[10px] font-bold text-muted-foreground uppercase">Rain</p>
              <p className="font-sport font-bold text-xl">10%</p>
            </div>
            <div className="bg-background/40 p-4 rounded-3xl border border-white/5 text-center">
              <Wind size={20} className="mx-auto text-primary mb-2" />
              <p className="text-[10px] font-bold text-muted-foreground uppercase">Wind</p>
              <p className="font-sport font-bold text-xl">12mph</p>
            </div>
            <div className="bg-background/40 p-4 rounded-3xl border border-white/5 text-center">
              <CloudSun size={20} className="mx-auto text-orange-400 mb-2" />
              <p className="text-[10px] font-bold text-muted-foreground uppercase">Temp</p>
              <p className="font-sport font-bold text-xl">74°</p>
            </div>
          </div>

          <div className="pt-2">
             <div className="flex justify-between items-center text-xs mb-3">
               <span className="font-bold">Hourly Forecast</span>
               <span className="text-muted-foreground">Today, Dec 30</span>
             </div>
             <div className="flex justify-between">
                {[
                  { time: '9AM', temp: '68°', icon: CloudSun },
                  { time: '12PM', temp: '74°', icon: Zap },
                  { time: '3PM', temp: '76°', icon: CloudSun },
                  { time: '6PM', temp: '70°', icon: CloudSun }
                ].map((h, i) => (
                  <div key={i} className="flex flex-col items-center gap-1">
                    <span className="text-[10px] text-muted-foreground font-bold">{h.time}</span>
                    <h.icon size={16} className={i === 1 ? "text-primary" : "text-muted-foreground"} />
                    <span className="font-bold">{h.temp}</span>
                  </div>
                ))}
             </div>
          </div>
        </section>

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
