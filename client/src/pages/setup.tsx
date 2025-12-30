import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import Layout from "@/components/layout";
import { MOCK_COURSES, MOCK_PLAYERS } from "@/lib/mock-data";
import { storage } from "@/lib/storage";
import { Course, Player, Round, TeeColor } from "@/types/golf";
import { Camera, Search, UserPlus, Check, ChevronRight, User, Hash } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

// Simple ID generator
const generateId = () => Math.random().toString(36).substring(2, 9);

export default function SetupPage() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<1 | 2>(1);
  
  // State for Step 1: Course
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isScanning, setIsScanning] = useState(false); // Mock scanning state
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Course[]>([]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    setIsScanning(true); // Reuse scanning state for "Searching"
    
    // Simulate an external API/Search call
    setTimeout(() => {
      const query = searchQuery.toLowerCase();
      
      // Match from mock courses
      const localMatches = MOCK_COURSES.filter(c => 
        c.name.toLowerCase().includes(query) ||
        c.location.toLowerCase().includes(query)
      );
      
      if (localMatches.length > 0) {
        setSearchResults(localMatches);
      } else {
        // "Internet Search" Fallback: Generate a synthetic course based on search term
        const syntheticCourse: Course = {
          id: `ext-${generateId()}`,
          name: searchQuery.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
          location: "Location found via web search",
          holes: Array.from({ length: 18 }, (_, i) => ({
            number: i + 1,
            par: [4, 4, 3, 5, 4, 3, 4, 5, 3, 5, 4, 4, 3, 4, 4, 5, 3, 4][i],
            handicapIndex: i + 1,
            distance: 400,
          })),
          teeBoxes: [
            { color: 'Blue', rating: 72.5, slope: 130, holes: [] },
            { color: 'White', rating: 70.0, slope: 125, holes: [] },
            { color: 'Red', rating: 68.0, slope: 120, holes: [] },
          ]
        };
        setSearchResults([syntheticCourse]);
      }
      setIsScanning(false);
    }, 1000);
  };

  const handleScan = () => {
    setIsScanning(true);
    // Mock delay for OCR
    setTimeout(() => {
      setSelectedCourse(MOCK_COURSES[0]); // Auto-select Pinehurst
      setIsScanning(false);
    }, 1500);
  };

  // State for Step 2: Players
  const [selectedPlayers, setSelectedPlayers] = useState<{player: Player, tee: TeeColor}[]>([]);
  const [availablePlayers, setAvailablePlayers] = useState<Player[]>([]);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [newPlayer, setNewPlayer] = useState({ name: "", handicap: "0" });

  useEffect(() => {
    setAvailablePlayers(storage.getPlayers().length > 0 ? storage.getPlayers() : MOCK_PLAYERS);
  }, []);

  const togglePlayer = (player: Player) => {
    if (selectedPlayers.find(p => p.player.id === player.id)) {
      setSelectedPlayers(selectedPlayers.filter(p => p.player.id !== player.id));
    } else {
      setSelectedPlayers([...selectedPlayers, { player, tee: player.defaultTee || 'White' }]);
    }
  };

  const updatePlayerTee = (playerId: string, tee: TeeColor) => {
    setSelectedPlayers(selectedPlayers.map(p => 
      p.player.id === playerId ? { ...p, tee } : p
    ));
  };

  const handleAddNewPlayer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlayer.name.trim()) return;

    const created: Player = {
      id: generateId(),
      name: newPlayer.name,
      handicap: parseFloat(newPlayer.handicap) || 0,
    };

    storage.savePlayer(created);
    setAvailablePlayers([...availablePlayers, created]);
    setSelectedPlayers([...selectedPlayers, { player: created, tee: 'White' }]);
    setIsAddingNew(false);
    setNewPlayer({ name: "", handicap: "0" });
  };

  const startRound = () => {
    if (!selectedCourse || selectedPlayers.length === 0) return;

    const newRound: Round = {
      id: generateId(),
      courseId: selectedCourse.id,
      courseName: selectedCourse.name,
      date: new Date().toISOString(),
      status: 'active',
      currentHole: 1,
      startTime: new Date().toISOString(),
      players: selectedPlayers.map(p => ({
        playerId: p.player.id,
        teeColor: p.tee,
        scores: [], // Empty scores to start
      }))
    };

    storage.saveRound(newRound);
    setLocation(`/round/${newRound.id}`);
  };

  return (
    <Layout>
      <div className="p-6 pb-32">
        <h1 className="text-3xl font-bold font-sport mb-6">ROUND SETUP</h1>

        {/* STEP 1: COURSE SELECTION */}
        {step === 1 && (
          <div className="space-y-6 animate-in slide-in-from-right duration-300">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <span className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
              Select Course
            </h2>

            {/* Course Selector Cards */}
            {!selectedCourse ? (
              <div className="grid grid-cols-1 gap-4">
                <button 
                  onClick={handleScan}
                  className="bg-card hover:bg-secondary/50 border-2 border-dashed border-primary/30 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 transition-all touch-target"
                >
                  <div className={cn("p-4 bg-primary/10 rounded-full text-primary", isScanning && "animate-pulse")}>
                    <Camera size={32} />
                  </div>
                  <span className="font-bold text-lg">{isScanning ? "Scanning Scorecard..." : "Scan Scorecard"}</span>
                  <p className="text-xs text-muted-foreground">Auto-detect course & pars</p>
                </button>

                <form onSubmit={handleSearch} className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-muted-foreground">
                    <Search size={20} />
                  </div>
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for course..."
                    className="w-full bg-card border border-border rounded-xl py-4 pl-10 pr-4 text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary focus:outline-none"
                  />
                  <button type="submit" className="absolute inset-y-0 right-3 flex items-center text-primary font-bold px-2">
                    GO
                  </button>
                </form>

                {searchResults.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Search Results</p>
                    {searchResults.map(course => (
                      <button 
                        key={course.id}
                        onClick={() => setSelectedCourse(course)}
                        className="w-full bg-card border border-border p-4 rounded-xl text-left hover:border-primary transition-colors flex justify-between items-center"
                      >
                        <div>
                          <p className="font-bold">{course.name}</p>
                          <p className="text-xs text-muted-foreground">{course.location}</p>
                        </div>
                        <ChevronRight size={16} className="text-muted-foreground" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              // Selected Course Display
              <div className="bg-card rounded-2xl p-6 border border-primary/50 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 p-3">
                   <button onClick={() => { setSelectedCourse(null); setSearchResults([]); }} className="text-xs text-muted-foreground underline">Change</button>
                </div>
                <h3 className="text-2xl font-bold font-sport mb-1">{selectedCourse.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{selectedCourse.location}</p>
                
                <div className="grid grid-cols-3 gap-2 text-center bg-secondary/30 rounded-lg p-3">
                  <div>
                    <div className="text-xs text-muted-foreground uppercase">Holes</div>
                    <div className="font-bold">{selectedCourse.holes.length}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase">Par</div>
                    <div className="font-bold">{selectedCourse.holes.reduce((sum, h) => sum + h.par, 0)}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase">Rating</div>
                    <div className="font-bold">{selectedCourse.teeBoxes[0].rating}</div>
                  </div>
                </div>
                
                <div className="mt-4 flex items-center gap-2 text-green-700 bg-green-100 dark:bg-green-900/30 dark:text-green-400 p-2 rounded-lg text-sm">
                   <Check size={16} />
                   <span>Course Data Verified</span>
                </div>
              </div>
            )}

            {selectedCourse && (
               <button 
                 onClick={() => setStep(2)}
                 className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-xl flex items-center justify-center gap-2 mt-8 touch-target shadow-lg shadow-primary/20"
               >
                 Next: Players <ChevronRight size={20} />
               </button>
            )}
          </div>
        )}

        {/* STEP 2: PLAYERS & TEES */}
        {step === 2 && (
          <div className="space-y-6 animate-in slide-in-from-right duration-300">
             <h2 className="text-xl font-semibold flex items-center gap-2">
              <span className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
              Players & Tees
            </h2>

            {/* Selected Players List (with Tee Selector) */}
            <div className="space-y-4">
              {selectedPlayers.map(({ player, tee }) => (
                <div key={player.id} className="bg-card rounded-2xl p-4 border border-border shadow-sm">
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center font-bold text-secondary-foreground">
                        {player.name.charAt(0)}
                      </div>
                      <div>
                         <h3 className="font-bold text-lg leading-tight">{player.name}</h3>
                         <div className="flex items-center gap-2">
                            <p className="text-xs text-muted-foreground">Hcp: {player.handicap > 0 ? '+' : ''}{player.handicap}</p>
                         </div>
                      </div>
                    </div>
                    <button 
                      onClick={() => togglePlayer(player)}
                      className="text-muted-foreground hover:text-destructive p-2"
                    >
                      Remove
                    </button>
                  </div>

                  {/* Tee Selector */}
                  <div className="bg-secondary/30 rounded-xl p-2 flex gap-2 overflow-x-auto scrollbar-hide">
                    {selectedCourse?.teeBoxes.map((box) => (
                      <button
                        key={box.color}
                        onClick={() => updatePlayerTee(player.id, box.color)}
                        className={cn(
                          "flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all border",
                          tee === box.color 
                            ? "bg-background border-primary text-primary shadow-sm" 
                            : "bg-transparent border-transparent text-muted-foreground hover:bg-background/50"
                        )}
                      >
                         <span className={cn(
                           "inline-block w-2 h-2 rounded-full mr-1",
                           box.color === 'Blue' ? "bg-blue-500" :
                           box.color === 'White' ? "bg-slate-200 border border-slate-400" :
                           box.color === 'Red' ? "bg-red-500" :
                           box.color === 'Black' ? "bg-black" : 
                           box.color === 'Gold' ? "bg-yellow-600" : "bg-yellow-400"
                         )} />
                         {box.color}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Add Player Section */}
            <div className="pt-4 border-t border-border">
              {!isAddingNew ? (
                <>
                  <p className="text-sm font-bold text-muted-foreground mb-3 uppercase tracking-wider">Add Player</p>
                  <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide mb-4">
                    <button 
                      onClick={() => setIsAddingNew(true)}
                      className="flex items-center gap-2 bg-primary/10 text-primary py-2 px-4 rounded-full text-sm font-bold transition-colors border border-primary/20"
                    >
                      <PlusIcon size={14} /> Create New
                    </button>
                    {availablePlayers.filter(p => !selectedPlayers.find(sp => sp.player.id === p.id)).map(player => (
                      <button 
                        key={player.id}
                        onClick={() => togglePlayer(player)}
                        className="flex items-center gap-2 bg-secondary hover:bg-secondary/80 text-secondary-foreground py-2 px-4 rounded-full text-sm font-medium whitespace-nowrap transition-colors"
                      >
                        <UserPlus size={14} /> {player.name}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <form onSubmit={handleAddNewPlayer} className="bg-card border border-border rounded-2xl p-5 space-y-4 animate-in zoom-in-95 duration-200">
                  <h3 className="font-bold flex items-center gap-2"><User size={18}/> New Player</h3>
                  <div className="space-y-3">
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16}/>
                      <input 
                        type="text" 
                        value={newPlayer.name}
                        onChange={(e) => setNewPlayer({ ...newPlayer, name: e.target.value })}
                        placeholder="Name" 
                        className="w-full bg-secondary/50 border border-border rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-primary focus:outline-none"
                        autoFocus
                      />
                    </div>
                    <div className="relative">
                      <Hash className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16}/>
                      <input 
                        type="number" 
                        step="0.1"
                        value={newPlayer.handicap}
                        onChange={(e) => setNewPlayer({ ...newPlayer, handicap: e.target.value })}
                        placeholder="Handicap Index" 
                        className="w-full bg-secondary/50 border border-border rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-primary focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <button type="button" onClick={() => setIsAddingNew(false)} className="flex-1 py-3 text-sm font-bold text-muted-foreground">Cancel</button>
                    <button type="submit" className="flex-2 bg-primary text-primary-foreground py-3 rounded-xl text-sm font-bold">Add Player</button>
                  </div>
                </form>
              )}
            </div>

            <div className="flex gap-3 mt-8">
               <button 
                 onClick={() => setStep(1)}
                 className="flex-1 bg-secondary text-secondary-foreground font-bold py-4 rounded-xl touch-target"
               >
                 Back
               </button>
               <button 
                 onClick={startRound}
                 disabled={selectedPlayers.length === 0}
                 className="flex-[2] bg-primary hover:bg-primary/90 disabled:opacity-50 text-primary-foreground font-bold py-4 rounded-xl shadow-lg shadow-primary/20 touch-target flex items-center justify-center gap-2"
               >
                 TEE OFF <PlayIcon size={18} />
               </button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

function PlusIcon({size}: {size:number}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function PlayIcon({size}: {size:number}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 3L19 12L5 21V3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
