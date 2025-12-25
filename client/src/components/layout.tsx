import { Link, useLocation } from "wouter";
import { Home, PlusCircle, History, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      {/* Main Content Area */}
      <main className="flex-1 pb-20 overflow-y-auto">
        {children}
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border h-16 flex items-center justify-around z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <Link href="/">
          <div className={cn(
            "flex flex-col items-center justify-center p-2 w-16 rounded-xl transition-all",
            location === "/" ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground"
          )}>
            <Home size={24} />
            <span className="text-[10px] font-medium mt-1">Home</span>
          </div>
        </Link>
        
        <Link href="/setup">
          <div className={cn(
            "flex flex-col items-center justify-center p-2 w-16 rounded-xl transition-all",
            location === "/setup" ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground"
          )}>
            <PlusCircle size={24} />
            <span className="text-[10px] font-medium mt-1">New Round</span>
          </div>
        </Link>

        <Link href="/history">
          <div className={cn(
            "flex flex-col items-center justify-center p-2 w-16 rounded-xl transition-all",
            location === "/history" ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground"
          )}>
            <History size={24} />
            <span className="text-[10px] font-medium mt-1">History</span>
          </div>
        </Link>
        
        {/* Placeholder for settings/profile */}
        <div className="flex flex-col items-center justify-center p-2 w-16 rounded-xl text-muted-foreground opacity-50">
          <Settings size={24} />
          <span className="text-[10px] font-medium mt-1">Settings</span>
        </div>
      </nav>
    </div>
  );
}
