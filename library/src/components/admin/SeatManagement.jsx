import { useSelector, useDispatch } from "react-redux";
import { adminReleaseSeat } from "../../store/slices/seatsSlice";
import { User, CheckCircle, XCircle, Clock } from "lucide-react";

export default function SeatManagement() {
  const dispatch = useDispatch();
  const seats = useSelector(state => state.seats.items);

  const stats = {
    available: seats.filter((s) => s.status === "available").length,
    occupied: seats.filter((s) => s.status === "occupied").length,
    reserved: seats.filter((s) => s.status === "reserved").length,
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-6 md:space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Seat Management</h1>
        <p className="text-muted-foreground mt-1 text-sm md:text-base">Monitor and manage all library seats</p>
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

      <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm">
        <h3 className="text-lg font-semibold mb-6">All Seats - Floor 2, Zone A</h3>

        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 xl:grid-cols-12 gap-2 md:gap-3 mb-10">
          {seats.map((seat) => {
            const colors = {
              available: "bg-green-100 dark:bg-green-900/30 border-green-500/50 hover:bg-green-200",
              occupied: "bg-red-100 dark:bg-red-900/30 border-red-500/50",
              reserved: "bg-yellow-100 dark:bg-yellow-900/30 border-yellow-500/50",
            };

            return (
              <div
                key={seat.id}
                className={`aspect-square rounded-xl border transition-all ${colors[seat.status]} flex flex-col items-center justify-center cursor-pointer hover:scale-110 shadow-sm`}
              >
                <User className={`w-3 h-3 md:w-4 h-4 mb-1 ${seat.status === 'available' ? 'text-green-600 dark:text-green-400' : 'text-muted-foreground'}`} />
                <span className="text-[10px] md:text-xs font-bold">{seat.id}</span>
              </div>
            );
          })}
        </div>

        <h3 className="text-lg font-semibold mb-4">Occupied Seats Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {seats
            .filter((s) => s.status === "occupied")
            .slice(0, 8)
            .map((seat, i) => (
              <div key={i} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-accent/30 rounded-xl border border-border gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
                    <User className="w-5 h-5 text-red-600 dark:text-red-400" />
                  </div>
                  <div>
                    <p className="font-medium">{seat.student}</p>
                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Seat {seat.id}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between w-full sm:w-auto gap-4 border-t sm:border-t-0 border-border pt-3 sm:pt-0">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium">{seat.timeRemaining}m left</span>
                  </div>
                  <button 
                    onClick={() => dispatch(adminReleaseSeat(seat.id))} 
                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm font-semibold shadow-sm"
                  >
                    Release
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
