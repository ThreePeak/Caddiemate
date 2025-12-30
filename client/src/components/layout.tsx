import { Link, useLocation } from "wouter";
import { 
  Home, PlusCircle, History, Settings, 
  Map, Trophy, Users, LayoutDashboard, 
  CloudSun, Zap, MoreHorizontal, Compass,
  ChevronRight, Calendar, BarChart3, Bell,
  Play
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { storage } from "@/lib/storage";

interface NavItem {
  icon: any;
  label: string;
  path: string;
  category: 'play' | 'stats' | 'social' | 'system';
}

const mainNav: NavItem[] = [
  { icon: Home, label: "Feed", path: "/", category: 'play' },
  { icon: LayoutDashboard, label: "Hub", path: "/hub", category: 'play' },
  { icon: PlusCircle, label: "Play", path: "/setup", category: 'play' },
  { icon: BarChart3, label: "Stats", path: "/stats", category: 'stats' },
  { icon: MoreHorizontal, label: "More", path: "/menu", category: 'system' },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [showFullMenu, setShowFullMenu] = useState(false);
  const [activeRoundId, setActiveRoundId] = useState<string | null>(null);

  useEffect(() => {
    const rounds = storage.getRounds();
    const active = rounds.find(r => r.status === 'active');
    if (active) {
      setActiveRoundId(active.id);
    } else {
      setActiveRoundId(null);
    }
  }, [location]);

  const isRoundScreen = location.startsWith('/round/');

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-primary/30">
      {/* Top Experience Bar */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-background/80 backdrop-blur-xl border-b border-white/5 z-50 px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Zap size={18} fill="currentColor" className="text-background" />
          </div>
          <span className="text-xl font-bold font-sport tracking-tighter">CADDIEMATE</span>
        </Link>
        <div className="flex items-center gap-4">
          <button className="p-2 text-muted-foreground hover:text-primary transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full" />
          </button>
          <div className="w-8 h-8 rounded-full bg-secondary border border-white/10 overflow-hidden">
            <img src="https://avatar.vercel.sh/golf" alt="Profile" />
          </div>
        </div>
      </header>

      {/* Active Round Banner (only if NOT on round screen) */}
      {activeRoundId && !isRoundScreen && (
        <Link href={`/round/${activeRoundId}`}>
          <div className="fixed top-16 left-0 right-0 h-12 bg-primary text-background z-40 flex items-center justify-center gap-2 font-bold text-sm animate-in slide-in-from-top duration-300">
            <Play size={14} fill="currentColor" />
            LIVE ROUND ACTIVE • TAP TO RETURN
          </div>
        </Link>
      )}

      {/* Primary Content Scrollable */}
      <main className={cn("flex-1 pt-16 pb-24 overflow-y-auto", activeRoundId && !isRoundScreen && "pt-28")}>
        {children}
      </main>

      {/* Advanced Drawer Menu (Multi-level approach) */}
      {showFullMenu && (
        <div className="fixed inset-0 bg-background/95 backdrop-blur-2xl z-[60] p-8 animate-in fade-in zoom-in-95 duration-200 overflow-y-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-sport font-bold text-primary">NAVIGATION</h2>
            <button onClick={() => setShowFullMenu(false)} className="p-2 bg-secondary rounded-full text-foreground">
              <PlusCircle className="rotate-45" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Category: Play */}
            <section className="space-y-4">
              <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                <Compass size={14} className="text-primary" /> GAME CENTER
              </h3>
              <div className="grid gap-2">
                {[
                  { icon: PlusCircle, label: "Start New Round", path: "/setup", desc: "Live scoring & GPS" },
                  { icon: Calendar, label: "Scheduled Games", path: "/schedule", desc: "Tee times & forecasts" },
                  { icon: Map, label: "Course Directory", path: "/courses", desc: "Browse 40k+ courses" },
                ].map((item) => (
                  <Link key={item.path} href={item.path} onClick={() => setShowFullMenu(false)}>
                    <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-2xl hover:bg-primary/10 transition-colors group">
                      <div className="flex items-center gap-4">
                        <item.icon className="text-primary" size={24} />
                        <div>
                          <p className="font-bold">{item.label}</p>
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                        </div>
                      </div>
                      <ChevronRight size={16} className="text-muted-foreground group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* Category: Stats & Data */}
            <section className="space-y-4">
              <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                <BarChart3 size={14} className="text-primary" /> PERFORMANCE
              </h3>
              <div className="grid gap-2">
                {[
                  { icon: History, label: "Round History", path: "/history", desc: "Past scores & scorecards" },
                  { icon: Trophy, label: "Season Analytics", path: "/stats", desc: "Trends, FIR, GIR & Putts" },
                  { icon: Users, label: "My Group", path: "/group", desc: "Connect with playing partners" },
                ].map((item) => (
                  <Link key={item.path} href={item.path} onClick={() => setShowFullMenu(false)}>
                    <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-2xl hover:bg-primary/10 transition-colors group">
                      <div className="flex items-center gap-4">
                        <item.icon className="text-primary" size={24} />
                        <div>
                          <p className="font-bold">{item.label}</p>
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                        </div>
                      </div>
                      <ChevronRight size={16} className="text-muted-foreground group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}

      {/* Floating Bottom Nav */}
      <nav className="fixed bottom-6 left-6 right-6 bg-card/80 backdrop-blur-xl border border-white/10 h-16 rounded-3xl flex items-center justify-around z-50 shadow-2xl">
        {mainNav.map((item) => (
          <button 
            key={item.path}
            onClick={() => {
              if (item.label === "More") {
                setShowFullMenu(true);
              } else {
                window.location.href = item.path;
              }
            }}
            className={cn(
              "flex flex-col items-center justify-center p-2 w-14 rounded-2xl transition-all duration-300",
              location === item.path ? "text-primary scale-110" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <item.icon size={22} strokeWidth={location === item.path ? 2.5 : 2} />
            <span className="text-[9px] font-bold mt-1 uppercase tracking-tighter">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
