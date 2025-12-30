import { 
  TrendingUp, Target, BarChart3, 
  Calendar, MapPin, ChevronRight,
  CircleDot, Wind
} from "lucide-react";
import Layout from "@/components/layout";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const data = [
  { name: '10/1', handicap: 12.4 },
  { name: '10/15', handicap: 11.8 },
  { name: '11/2', handicap: 11.2 },
  { name: '11/20', handicap: 11.5 },
  { name: '12/5', handicap: 10.9 },
  { name: '12/28', handicap: 10.4 },
];

export default function StatsPage() {
  return (
    <Layout>
      <div className="px-6 py-8 space-y-8">
        <header>
          <h1 className="text-4xl font-sport font-bold text-primary">STATS</h1>
          <p className="text-muted-foreground mt-1">Deep performance analytics.</p>
        </header>

        {/* Handicap Card */}
        <div className="bg-gradient-to-br from-primary to-primary/60 p-6 rounded-[2.5rem] text-background">
          <div className="flex justify-between items-start mb-8">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Current Index</p>
              <h2 className="text-6xl font-sport font-bold leading-none">10.4</h2>
            </div>
            <div className="bg-background/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase">
              Top 15% Locally
            </div>
          </div>
          
          <div className="h-32 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <Line type="monotone" dataKey="handicap" stroke="currentColor" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: "Fairways", value: "62%", icon: CircleDot, color: "text-blue-400" },
            { label: "Greens", value: "48%", icon: Target, color: "text-green-400" },
            { label: "Avg Putts", value: "31.2", icon: CircleDot, color: "text-purple-400" },
            { icon: Wind, label: "Scrambling", value: "35%", color: "text-orange-400" }
          ].map((stat) => (
            <div key={stat.label} className="bg-secondary/30 border border-white/5 p-5 rounded-[2rem] space-y-3">
              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center bg-white/5", stat.color)}>
                <stat.icon size={20} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                <p className="text-2xl font-sport font-bold">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}
