import { 
  BarChart3, LayoutDashboard, History, Trophy, Users, 
  Map, Settings, HelpCircle, LogOut 
} from "lucide-react";
import Layout from "@/components/layout";

export default function HubPage() {
  const categories = [
    {
      title: "Performance",
      items: [
        { icon: BarChart3, label: "Stats Overview", desc: "Detailed handicap and trend analysis" },
        { icon: History, label: "Round History", desc: "Review your past 20 scorecards" },
        { icon: Trophy, label: "Achievements", desc: "View your badges and milestones" },
      ]
    },
    {
      title: "Social",
      items: [
        { icon: Users, label: "My Group", desc: "Manage your playing partners" },
        { icon: Map, label: "Course Directory", desc: "Browse and favorite local courses" },
      ]
    },
    {
      title: "System",
      items: [
        { icon: Settings, label: "Settings", desc: "App preferences and display mode" },
        { icon: HelpCircle, label: "Support", desc: "Tutorials and documentation" },
      ]
    }
  ];

  return (
    <Layout>
      <div className="px-6 py-8 space-y-8">
        <header>
          <h1 className="text-4xl font-sport font-bold text-primary">HUB</h1>
          <p className="text-muted-foreground mt-1">Everything you need to manage your game.</p>
        </header>

        <div className="space-y-10">
          {categories.map((cat) => (
            <section key={cat.title} className="space-y-4">
              <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{cat.title}</h2>
              <div className="grid gap-3">
                {cat.items.map((item) => (
                  <div key={item.label} className="bg-secondary/30 border border-white/5 p-4 rounded-2xl flex items-center justify-between group hover:bg-secondary/50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background transition-colors">
                        <item.icon size={20} />
                      </div>
                      <div>
                        <p className="font-bold">{item.label}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </Layout>
  );
}
