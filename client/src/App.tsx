import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import HomePage from "@/pages/home";
import SetupPage from "@/pages/setup";
import ActiveRoundPage from "@/pages/active-round";
import HubPage from "@/pages/hub";
import StatsPage from "@/pages/stats";
import BatteryMonitor from "@/components/battery-monitor";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/setup" component={SetupPage} />
      <Route path="/round/:id" component={ActiveRoundPage} />
      <Route path="/hub" component={HubPage} />
      <Route path="/stats" component={StatsPage} />
      <Route path="/history">
        <div className="p-8 text-center min-h-screen bg-background">
          <h1 className="text-2xl font-sport font-bold mb-4">ROUND HISTORY</h1>
          <p className="text-muted-foreground">Your past rounds will appear here. Currently in mockup mode.</p>
          <button onClick={() => window.history.back()} className="mt-6 text-primary font-bold">Go Back</button>
        </div>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <BatteryMonitor />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
