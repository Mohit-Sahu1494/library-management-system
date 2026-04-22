import { useSelector, useDispatch } from "react-redux";
import { reserveSeat, joinSeatWaitlist } from "../../store/slices/seatsSlice";
import { addNotification } from "../../store/slices/notificationsSlice";
import { User, Clock, Sparkles, Loader2 } from "lucide-react";

export default function StudentReadingRoom() {
  const dispatch = useDispatch();
  const seats = useSelector(state => state.seats.items);
  const isWaiting = useSelector(state => state.seats.isWaitingForSeat);
  const mySeat = useSelector(state => state.seats.mySeat);

  const stats = {
    available: seats.filter((s) => s.status === "available").length,
    occupied: seats.filter((s) => s.status === "occupied").length,
    reserved: seats.filter((s) => s.status === "reserved").length,
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-6 md:space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Smart Reading Room</h1>
          <p className="text-muted-foreground mt-1 text-sm md:text-base">Real-time seat availability</p>
        </div>
        {isWaiting ? (
          <button disabled className="flex items-center justify-center gap-2 bg-accent text-foreground px-6 py-3 rounded-xl cursor-wait w-full sm:w-auto">
            <Loader2 className="w-5 h-5 animate-spin" />
            Waiting for Seat...
          </button>
        ) : mySeat ? (
           <button disabled className="flex items-center justify-center gap-2 bg-green-500/20 text-green-700 px-6 py-3 rounded-xl w-full sm:w-auto">
            <Sparkles className="w-5 h-5" />
            Seat Active: {mySeat}
          </button>
        ) : (
          <button 
            onClick={() => {
              dispatch(joinSeatWaitlist());
              dispatch(addNotification({ text: "Joined seat waitlist. Auto-allocation active.", type: "info" }));
            }} 
            className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl hover:opacity-90 transition-opacity w-full sm:w-auto"
          >
            <Sparkles className="w-5 h-5" />
            Queue for Next Seat
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
        <div className="bg-card border border-border rounded-2xl p-5 md:p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]"></div>
            <span className="text-muted-foreground text-sm font-medium">Available</span>
          </div>
          <h2 className="text-2xl font-bold">{stats.available}</h2>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5 md:p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.4)]"></div>
            <span className="text-muted-foreground text-sm font-medium">Occupied</span>
          </div>
          <h2 className="text-2xl font-bold">{stats.occupied}</h2>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5 md:p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-3 h-3 rounded-full bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.4)]"></div>
            <span className="text-muted-foreground text-sm font-medium">Reserved</span>
          </div>
          <h2 className="text-2xl font-bold">{stats.reserved}</h2>
        </div>
      </div>

      <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
          <h3 className="text-lg font-semibold">Floor 2 - Zone A</h3>
          <span className="px-4 py-2 bg-accent/50 rounded-full text-xs font-bold border border-border">
            {Math.round((stats.occupied / seats.length) * 100)}% Room Occupied
          </span>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 xl:grid-cols-12 gap-2 md:gap-3 mb-8">
          {seats.map((seat) => {
            const colors = {
              available: "bg-green-100 dark:bg-green-900/30 border-green-500/50 hover:border-green-500 hover:bg-green-200 dark:hover:bg-green-900/50 cursor-pointer",
              occupied: "bg-red-100 dark:bg-red-900/30 border-red-500/50 cursor-not-allowed opacity-80",
              reserved: "bg-yellow-100 dark:bg-yellow-900/30 border-yellow-500/50 cursor-not-allowed opacity-80",
            };

            return (
              <button
                key={seat.id}
                onClick={() => {
                  if (seat.status === "available") {
                    dispatch(reserveSeat(seat.id));
                    dispatch(addNotification({ text: `Assigned to Seat ${seat.id}`, type: "success" }));
                  }
                }}
                className={`aspect-square rounded-xl border transition-all relative group ${colors[seat.status]}`}
                disabled={seat.status !== "available"}
              >
                <div className="flex flex-col items-center justify-center h-full">
                  <User className={`w-4 h-4 mb-1 ${seat.status === 'available' ? 'text-green-600 dark:text-green-400' : 'text-muted-foreground'}`} />
                  <span className="text-[10px] md:text-xs font-bold">{seat.id}</span>
                </div>

                {seat.status === "occupied" && (
                  <div className="absolute inset-0 bg-black/60 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="text-white text-center">
                      <Clock className="w-3 h-3 md:w-4 h-4 mx-auto mb-1" />
                      <span className="text-[10px]">{seat.timeRemaining}m</span>
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
          <p className="text-sm">
            <strong>Smart Allocation:</strong> AI will assign the best seat based on your study duration and preferences.
          </p>
        </div>
      </div>
    </div>
  );
}
