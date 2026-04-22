import { useState } from "react";
import { User, Clock } from "lucide-react";

export default function ReadingRoom() {
  const [seats] = useState(() => {
    const seatLayout = [];
    const statuses = ["available", "occupied", "reserved"];
    for (let i = 0; i < 48; i++) {
      seatLayout.push({
        id: `${String.fromCharCode(65 + Math.floor(i / 12))}-${(i % 12) + 1}`,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        timeRemaining: Math.floor(Math.random() * 120) + 10,
      });
    }
    return seatLayout;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "available":
        return "bg-green-100 dark:bg-green-900/30 border-green-500 hover:bg-green-200 dark:hover:bg-green-900/50";
      case "occupied":
        return "bg-red-100 dark:bg-red-900/30 border-red-500";
      case "reserved":
        return "bg-yellow-100 dark:bg-yellow-900/30 border-yellow-500";
      default:
        return "bg-gray-100 dark:bg-gray-800 border-gray-300";
    }
  };

  const stats = {
    available: seats.filter((s) => s.status === "available").length,
    occupied: seats.filter((s) => s.status === "occupied").length,
    reserved: seats.filter((s) => s.status === "reserved").length,
  };

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Smart Reading Room</h1>
          <p className="text-muted-foreground mt-1">Real-time seat availability across all zones</p>
        </div>
        <button className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:opacity-90 transition-opacity">
          Auto Allocate Seat
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-green-500"></div>
            <span className="text-muted-foreground">Available</span>
          </div>
          <h2 className="mt-2">{stats.available} seats</h2>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-red-500"></div>
            <span className="text-muted-foreground">Occupied</span>
          </div>
          <h2 className="mt-2">{stats.occupied} seats</h2>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
            <span className="text-muted-foreground">Reserved</span>
          </div>
          <h2 className="mt-2">{stats.reserved} seats</h2>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3>Floor 2 - Zone A</h3>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-accent rounded-full text-sm">60% Occupied</span>
          </div>
        </div>

        <div className="grid grid-cols-6 md:grid-cols-12 gap-3">
          {seats.map((seat) => (
            <button
              key={seat.id}
              className={`aspect-square rounded-lg border-2 transition-all relative group ${getStatusColor(
                seat.status
              )} ${seat.status === "available" ? "cursor-pointer" : "cursor-not-allowed"}`}
              disabled={seat.status !== "available"}
            >
              <div className="flex flex-col items-center justify-center h-full">
                <User className="w-4 h-4 mb-1" />
                <span className="text-xs">{seat.id}</span>
              </div>

              {seat.status === "occupied" && (
                <div className="absolute inset-0 bg-black/60 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="text-white text-center">
                    <Clock className="w-4 h-4 mx-auto mb-1" />
                    <span className="text-xs">{seat.timeRemaining}m</span>
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <p className="text-sm">
            <strong>Smart Allocation:</strong> Our AI will assign you the best available seat based on your preferences,
            study duration, and proximity to resources.
          </p>
        </div>
      </div>
    </div>
  );
}
