import { useState, useEffect } from "react";
import { useRoute, useLocation } from "wouter";
import { storage } from "@/lib/storage";
import { Round, HoleScore, Player } from "@/types/golf";
import { ChevronLeft, ChevronRight, CheckSquare, Square, Flag, MoreHorizontal, PauseCircle, Table, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { MOCK_COURSES, MOCK_PLAYERS } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";

export default function ActiveRoundPage() {
  const [match, params] = useRoute("/round/:id");
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [round, setRound] = useState<Round | null>(null);
  const [players, setPlayers] = useState<Player[]>([]);
  const [showScorecard, setShowScorecard] = useState(false);
  
  // Timer for Pace of Play
  const [elapsedTime, setElapsedTime] = useState(0); // seconds
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (params?.id) {
      const storedRound = storage.getRound(params.id);
      if (storedRound) {
        setRound(storedRound);
        // Hydrate players
        const allPlayers = storage.getPlayers().length > 0 ? storage.getPlayers() : MOCK_PLAYERS;
        const roundPlayers = storedRound.players.map(rp => {
            const p = allPlayers.find(player => player.id === rp.playerId);
            return p || { id: rp.playerId, name: 'Unknown', handicap: 0 };
        });
        setPlayers(roundPlayers);
        
        // Init timer
        const start = new Date(storedRound.startTime || Date.now()).getTime();
        setElapsedTime(Math.floor((Date.now() - start) / 1000));
      } else {
        setLocation('/'); 
      }
    }
  }, [params?.id]);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setElapsedTime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isPaused]);

  if (!round || !params?.id) return <div className="p-8 text-center">Loading Round...</div>;

  const currentHoleIndex = round.currentHole - 1;
  const course = MOCK_COURSES.find(c => c.id === round.courseId) || MOCK_COURSES[0];
  const holeData = course.holes[currentHoleIndex];

  // Pace of Play Logic
  const targetTime = round.currentHole * 15 * 60; 
  const paceDiff = elapsedTime - targetTime;
  const paceStatus = paceDiff > 300 ? 'behind' : paceDiff < -120 ? 'ahead' : 'on-pace';

  const updateScore = (playerId: string, field: 'strokes' | 'putts', delta: number) => {
    const updatedRound = { ...round };
    const playerIndex = updatedRound.players.findIndex(p => p.playerId === playerId);
    if (playerIndex === -1) return;

    if (!updatedRound.players[playerIndex].scores[currentHoleIndex]) {
        updatedRound.players[playerIndex].scores[currentHoleIndex] = {
            holeNumber: round.currentHole,
            strokes: holeData.par,
            putts: 2,
            gimme: false
        };
    }

    const currentScore = updatedRound.players[playerIndex].scores[currentHoleIndex];
    if (field === 'strokes') {
        currentScore.strokes = Math.max(1, currentScore.strokes + delta);
    } else if (field === 'putts') {
        currentScore.putts = Math.max(0, currentScore.putts + delta);
    }

    setRound(updatedRound);
    storage.saveRound(updatedRound);
  };

  const toggleGimme = (playerId: string) => {
    const updatedRound = { ...round };
    const playerIndex = updatedRound.players.findIndex(p => p.playerId === playerId);
    
    if (!updatedRound.players[playerIndex].scores[currentHoleIndex]) {
        updatedRound.players[playerIndex].scores[currentHoleIndex] = {
            holeNumber: round.currentHole,
            strokes: holeData.par,
            putts: 2,
            gimme: false
        };
    }

    const currentScore = updatedRound.players[playerIndex].scores[currentHoleIndex];
    currentScore.gimme = !currentScore.gimme;
    
    setRound(updatedRound);
    storage.saveRound(updatedRound);
  };

  const changeHole = (delta: number) => {
    const newHole = round.currentHole + delta;
    if (newHole < 1 || newHole > 18) {
        if (newHole > 18) {
            if (confirm("End Round?")) {
                setLocation('/');
            }
        }
        return;
    }
    
    if (newHole === 10 && delta > 0) {
        toast({
            title: "Weather Update (Back 9)",
            description: "Wind picking up to 15mph NW. Chance of rain 10%.",
            duration: 5000,
        });
    }

    const updatedRound = { ...round, currentHole: newHole };
    setRound(updatedRound);
    storage.saveRound(updatedRound);
  };

  return (
    <div className="flex flex-col h-screen bg-background text-foreground font-sans relative">
      {/* HEADER */}
      <header className="bg-card shadow-sm border-b border-border z-10">
        <div className="px-4 py-3 flex justify-between items-center">
            <div className="flex flex-col">
                <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">{course.name}</span>
                <div className="flex items-baseline gap-2">
                    <h1 className="text-3xl font-sport font-bold text-foreground">Hole {round.currentHole}</h1>
                    <span className="text-sm font-medium text-muted-foreground">Par {holeData.par} • {holeData.distance}y</span>
                </div>
            </div>
            
            <div className="flex gap-2 items-center">
                <button 
                  onClick={() => setShowScorecard(true)}
                  className="p-2 bg-secondary rounded-lg text-muted-foreground hover:text-primary transition-colors"
                >
                    <Table size={20} />
                </button>
                <div className="flex flex-col items-end">
                    <div className={cn(
                        "px-2 py-1 rounded-md text-[10px] font-bold flex items-center gap-1",
                        paceStatus === 'behind' ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" :
                        paceStatus === 'ahead' ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" :
                        "bg-secondary text-muted-foreground"
                    )}>
                        {paceStatus === 'behind' ? '+' : paceStatus === 'ahead' ? '-' : ''}
                        {Math.abs(Math.floor(paceDiff / 60))}m
                    </div>
                </div>
            </div>
        </div>
      </header>

      {/* SCROLLABLE SCORING AREA */}
      <main className="flex-1 overflow-y-auto p-4 pb-32 space-y-4">
        {/* Hole Stats Card */}
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4 flex justify-between items-center">
           <div>
              <p className="text-[10px] font-bold text-primary uppercase mb-1">Hole {round.currentHole} Info</p>
              <div className="flex gap-4">
                 <div>
                    <p className="text-xs text-muted-foreground">Handicap</p>
                    <p className="font-bold">#{holeData.handicapIndex}</p>
                 </div>
                 <div>
                    <p className="text-xs text-muted-foreground">Strategy</p>
                    <p className="text-xs font-medium">Bunker left at 220y. Green slopes back-to-front.</p>
                 </div>
              </div>
           </div>
        </div>

        {round.players.map((rp, idx) => {
            const player = players.find(p => p.id === rp.playerId);
            if (!player) return null;
            
            const scoreData = rp.scores[currentHoleIndex] || { strokes: holeData.par, putts: 2, gimme: false };
            const relativeToPar = scoreData.strokes - holeData.par;

            return (
                <div key={rp.playerId} className="bg-card rounded-2xl p-5 border border-border shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center font-bold text-sm">
                                {player.name.charAt(0)}
                            </div>
                            <div className="flex flex-col">
                                <span className="font-bold text-lg">{player.name}</span>
                                <span className="text-[10px] text-muted-foreground uppercase">{rp.teeColor} Tee</span>
                            </div>
                        </div>
                        
                        <div className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center font-sport font-bold text-xl border-2",
                            relativeToPar < 0 ? "border-primary text-primary bg-primary/10" :
                            relativeToPar > 0 ? "border-destructive text-destructive bg-destructive/10" :
                            "border-muted-foreground/30 text-muted-foreground bg-secondary"
                        )}>
                            {scoreData.strokes}
                        </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 mb-6">
                        <button 
                          onClick={() => updateScore(rp.playerId, 'strokes', -1)}
                          className="w-16 h-16 rounded-xl bg-secondary flex items-center justify-center text-3xl font-bold"
                        >
                          -
                        </button>
                        
                        <div className="text-center">
                            <div className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest mb-1">STROKES</div>
                            <div className="text-5xl font-sport font-bold text-foreground">{scoreData.strokes}</div>
                        </div>

                        <button 
                          onClick={() => updateScore(rp.playerId, 'strokes', 1)}
                          className="w-16 h-16 rounded-xl bg-primary text-primary-foreground flex items-center justify-center text-3xl font-bold shadow-lg shadow-primary/20"
                        >
                          +
                        </button>
                    </div>

                    <div className="h-px bg-border my-4" />

                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col items-center p-2 bg-secondary/30 rounded-xl">
                            <span className="text-[10px] font-bold text-muted-foreground uppercase mb-2">PUTTS</span>
                            <div className="flex items-center gap-3">
                                <button onClick={() => updateScore(rp.playerId, 'putts', -1)} className="w-8 h-8 rounded-full bg-background border border-border flex items-center justify-center font-bold">-</button>
                                <span className="font-sport font-bold text-xl w-4 text-center">{scoreData.putts}</span>
                                <button onClick={() => updateScore(rp.playerId, 'putts', 1)} className="w-8 h-8 rounded-full bg-background border border-border flex items-center justify-center font-bold">+</button>
                            </div>
                        </div>

                        <div 
                          onClick={() => toggleGimme(rp.playerId)}
                          className={cn(
                            "flex flex-col items-center justify-center p-2 rounded-xl cursor-pointer border-2 transition-all",
                            scoreData.gimme ? "border-primary bg-primary/5" : "border-transparent bg-secondary/30"
                          )}
                        >
                            <span className="text-[10px] font-bold text-muted-foreground uppercase mb-1">GIMME?</span>
                            {scoreData.gimme ? <CheckSquare className="text-primary" size={24} /> : <Square className="text-muted-foreground/50" size={24} />}
                        </div>
                    </div>
                </div>
            );
        })}
      </main>

      {/* FULL SCORECARD MODAL */}
      {showScorecard && (
        <div className="fixed inset-0 bg-background/95 backdrop-blur-md z-[60] overflow-y-auto p-4 animate-in fade-in duration-200">
           <div className="max-w-4xl mx-auto">
              <div className="flex justify-between items-center mb-6">
                 <h2 className="text-2xl font-sport font-bold">FULL SCORECARD</h2>
                 <button onClick={() => setShowScorecard(false)} className="p-2 bg-secondary rounded-full"><X size={24}/></button>
              </div>

              <div className="bg-card border border-border rounded-2xl overflow-x-auto shadow-xl">
                 <table className="w-full text-left text-xs border-collapse">
                    <thead>
                       <tr className="bg-secondary/50 text-muted-foreground">
                          <th className="p-3 border-r border-border font-bold sticky left-0 bg-card">HOLE</th>
                          {Array.from({length: 18}).map((_, i) => (
                             <th key={i} className={cn("p-2 text-center border-r border-border min-w-[32px]", i === currentHoleIndex && "bg-primary/20 text-primary")}>
                                {i + 1}
                             </th>
                          ))}
                          <th className="p-3 text-center font-bold">OUT</th>
                       </tr>
                       <tr className="bg-secondary/30 text-[10px]">
                          <th className="p-3 border-r border-border sticky left-0 bg-card">PAR</th>
                          {course.holes.map((h, i) => (
                             <td key={i} className="p-2 text-center border-r border-border font-bold">
                                {h.par}
                             </td>
                          ))}
                          <td className="p-2 text-center font-bold">{course.holes.reduce((s, h) => s + h.par, 0)}</td>
                       </tr>
                    </thead>
                    <tbody>
                       {round.players.map((rp, pIdx) => {
                          const player = players.find(p => p.id === rp.playerId);
                          const total = rp.scores.reduce((s, score) => s + (score?.strokes || 0), 0);
                          return (
                             <tr key={rp.playerId} className="border-t border-border">
                                <th className="p-3 border-r border-border font-bold sticky left-0 bg-card whitespace-nowrap">
                                   {player?.name}
                                </th>
                                {Array.from({length: 18}).map((_, i) => {
                                   const holeScore = rp.scores[i];
                                   return (
                                      <td key={i} className={cn(
                                        "p-2 text-center border-r border-border font-sport text-sm",
                                        i === currentHoleIndex && "bg-primary/5 font-bold"
                                      )}>
                                         {holeScore?.strokes || '-'}
                                      </td>
                                   );
                                })}
                                <td className="p-2 text-center font-sport font-bold text-primary">{total || '-'}</td>
                             </tr>
                          );
                       })}
                    </tbody>
                 </table>
              </div>
              
              <div className="mt-8 grid grid-cols-2 gap-4">
                 <div className="p-4 bg-secondary/20 rounded-xl">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Elapsed Time</p>
                    <p className="text-xl font-sport font-bold">{Math.floor(elapsedTime/60)}m {elapsedTime%60}s</p>
                 </div>
                 <div className="p-4 bg-secondary/20 rounded-xl">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Course Pace</p>
                    <p className={cn("text-xl font-sport font-bold", paceStatus === 'behind' ? "text-red-500" : "text-green-500")}>
                       {paceStatus === 'behind' ? 'Behind' : paceStatus === 'ahead' ? 'Ahead' : 'On Pace'}
                    </p>
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* BOTTOM NAVIGATION */}
      <footer className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 pb-6 z-20 shadow-[-1px_-4px_10px_rgba(0,0,0,0.05)]">
        <div className="flex justify-between items-center max-w-md mx-auto">
            <button onClick={() => changeHole(-1)} disabled={round.currentHole === 1} className="flex items-center gap-2 text-muted-foreground disabled:opacity-30 font-bold px-4 py-3">
                <ChevronLeft size={20} /> Prev
            </button>

            <div className="flex flex-col items-center">
                <span className="text-xs text-muted-foreground">HOLE</span>
                <span className="font-sport font-bold text-2xl">{round.currentHole} <span className="text-sm font-sans font-normal text-muted-foreground">/ 18</span></span>
            </div>

            <button onClick={() => changeHole(1)} className="flex items-center gap-2 bg-foreground text-background font-bold px-6 py-3 rounded-xl touch-target">
                Next <ChevronRight size={20} />
            </button>
        </div>
      </footer>
    </div>
  );
}
