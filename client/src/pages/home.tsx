import { useEffect, useState } from "react";
import { Link } from "wouter";
import Layout from "@/components/layout";
import { storage } from "@/lib/storage";
import { MOCK_SCHEDULED } from "@/lib/mock-data";
import { ScheduledGame } from "@/types/golf";
import { Calendar, CloudSun, ArrowRight, Play } from "lucide-react";
import heroImage from "@assets/generated_images/scenic_golf_course_fairway_at_sunrise.png";
import { format } from "date-fns";

export default function HomePage() {
  const [upcoming, setUpcoming] = useState<ScheduledGame[]>([]);

  useEffect(() => {
    // Load mock data if storage is empty, just for demo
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
      {/* Hero Section */}
      <div className="relative h-64 w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10" />
        <div className="absolute inset-0 bg-black/20 z-0" />
        <img 
          src={heroImage} 
          alt="Golf Course" 
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-4 left-6 z-20">
          <h1 className="text-4xl font-bold font-sport text-foreground tracking-wide">
            CADDIEMATE
          </h1>
          <p className="text-muted-foreground font-medium">Ready for your next round?</p>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Quick Actions */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold font-sport text-foreground">UPCOMING GAMES</h2>
            <button className="text-primary text-sm font-medium">View All</button>
          </div>
          
          <div className="space-y-4">
            {upcoming.map((game) => (
              <div key={game.id} className="bg-card rounded-2xl p-5 shadow-sm border border-border/50 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <CloudSun size={64} />
                 </div>
                 
                 <div className="relative z-10">
                   <div className="flex justify-between items-start mb-2">
                     <h3 className="text-lg font-bold text-foreground pr-8">{game.courseName}</h3>
                     <span className="bg-secondary text-secondary-foreground text-xs font-bold px-2 py-1 rounded-md uppercase">
                       {format(new Date(game.date), 'MMM d')}
                     </span>
                   </div>
                   
                   <div className="flex items-center text-muted-foreground text-sm mb-6">
                     <Calendar size={14} className="mr-2" />
                     <span>{game.teeTime} Tee Time</span>
                   </div>

                   {/* Weather Forecast Stub */}
                   <div className="flex items-center gap-3 mb-6 bg-secondary/50 p-3 rounded-lg w-fit">
                      <CloudSun className="text-primary" size={20} />
                      <div>
                        <p className="text-xs font-bold">72°F</p>
                        <p className="text-[10px] text-muted-foreground">Partly Cloudy</p>
                      </div>
                   </div>

                   <Link href={`/setup?gameId=${game.id}`}>
                     <button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors touch-target">
                       <Play size={18} fill="currentColor" />
                       START ROUND
                     </button>
                   </Link>
                 </div>
              </div>
            ))}
            
            {upcoming.length === 0 && (
              <div className="bg-card rounded-2xl p-8 text-center border border-dashed border-border">
                <p className="text-muted-foreground mb-4">No games scheduled.</p>
                <Link href="/schedule">
                  <button className="text-primary font-bold">Schedule a Game</button>
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* Recent Activity Stub */}
        <section>
          <h2 className="text-xl font-bold font-sport text-foreground mb-4">RECENT ACTIVITY</h2>
          <div className="bg-card rounded-2xl p-4 border border-border/50 opacity-60">
             <div className="flex items-center justify-between">
                <div>
                   <p className="font-bold">Pebble Beach</p>
                   <p className="text-xs text-muted-foreground">Oct 12 • 88 (+16)</p>
                </div>
                <ArrowRight size={16} className="text-muted-foreground" />
             </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
