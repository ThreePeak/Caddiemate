import { useState, useEffect } from "react";
import { Battery, BatteryCharging, BatteryWarning } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function BatteryMonitor() {
  const [batteryLevel, setBatteryLevel] = useState<number | null>(null);
  const [showLowBatteryAlert, setShowLowBatteryAlert] = useState(false);
  const [isHighContrast, setIsHighContrast] = useState(false);

  useEffect(() => {
    // Try to access battery API
    // @ts-ignore - navigator.getBattery is experimental
    if (navigator.getBattery) {
      // @ts-ignore
      navigator.getBattery().then((battery) => {
        const updateBattery = () => {
          setBatteryLevel(battery.level * 100);
          
          // Trigger alert if <= 10%
          if (battery.level <= 0.10 && !isHighContrast) {
             setShowLowBatteryAlert(true);
          }
        };

        updateBattery();
        battery.addEventListener('levelchange', updateBattery);
        return () => battery.removeEventListener('levelchange', updateBattery);
      });
    } else {
        // Mock battery drain for demo purposes if API not supported
        // Simulate a drain from 15% down to 9% to trigger the alert
        let level = 15;
        const interval = setInterval(() => {
            level -= 1;
            setBatteryLevel(level);
            if (level <= 10 && !isHighContrast && level > 8) {
                setShowLowBatteryAlert(true);
            }
        }, 10000); // Drain 1% every 10s for demo
        return () => clearInterval(interval);
    }
  }, [isHighContrast]);

  const enableHighContrast = () => {
    setIsHighContrast(true);
    document.documentElement.classList.add('high-contrast');
    setShowLowBatteryAlert(false);
  };

  const cancelHighContrast = () => {
    setShowLowBatteryAlert(false);
    // Don't ask again this session maybe?
  };

  // DEBUG TOOL: Manual Toggle
  const toggleDebug = () => {
    if (isHighContrast) {
        setIsHighContrast(false);
        document.documentElement.classList.remove('high-contrast');
    } else {
        enableHighContrast();
    }
  };

  if (batteryLevel === null) return null;

  return (
    <>
      <div 
        onClick={toggleDebug}
        className="fixed top-2 right-2 z-50 bg-black/20 backdrop-blur-md text-white px-2 py-1 rounded-full text-[10px] flex items-center gap-1 cursor-pointer hover:bg-black/40 transition-colors"
      >
        {batteryLevel <= 20 ? <BatteryWarning size={10} className="text-red-400" /> : <Battery size={10} />}
        {Math.round(batteryLevel)}%
      </div>

      <AlertDialog open={showLowBatteryAlert} onOpenChange={setShowLowBatteryAlert}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Battery Low ({Math.round(batteryLevel)}%)</AlertDialogTitle>
            <AlertDialogDescription>
              Switch to High Contrast Mode to save power? This will use a pure black background.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={cancelHighContrast}>No, Keep Standard</AlertDialogCancel>
            <AlertDialogAction onClick={enableHighContrast}>Switch to High Contrast</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
