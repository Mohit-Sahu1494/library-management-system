import { createSlice } from '@reduxjs/toolkit';

const generateSeats = () => {
  const layout = [];
  const floors = [1, 2, 3];
  const zones = ["Quiet", "Discussion", "Computer"];
  
  for (let i = 1; i <= 60; i++) {
    const statusRand = Math.random();
    let status = "available";
    if (statusRand > 0.8) status = "maintenance";
    else if (statusRand > 0.4) status = "occupied";

    layout.push({
      id: `A-${i}`,
      floor: floors[Math.floor(Math.random() * floors.length)],
      zone: zones[Math.floor(Math.random() * zones.length)],
      status: status,
      occupant: status === "occupied" ? "User" : null,
    });
  }
  return layout;
};

const initialState = {
  items: generateSeats(),
  mySeat: null,
  isWaitingForSeat: false
};

export const seatsSlice = createSlice({
  name: 'seats',
  initialState,
  reducers: {
    reserveSeat: (state, action) => {
      const seat = state.items.find(s => s.id === action.payload);
      if (seat && seat.status === 'available') {
        if(state.mySeat) { // release old
           const old = state.items.find(s => s.id === state.mySeat);
           if(old) old.status = 'available';
        }
        seat.status = 'occupied';
        state.mySeat = seat.id;
      }
    },
    releaseSeat: (state) => {
      if(state.mySeat) {
        const seat = state.items.find(s => s.id === state.mySeat);
        if(seat) {
          seat.status = 'available';
          state.mySeat = null;
          // In a real app we'd allocate to the NEXT user in queue, but we simulate it here:
        }
      }
    },
    adminReleaseSeat: (state, action) => {
      const seat = state.items.find(s => s.id === action.payload);
      if(seat) {
        if (state.isWaitingForSeat) {
           seat.status = 'occupied';
           state.mySeat = seat.id;
           state.isWaitingForSeat = false;
        } else {
           seat.status = 'available';
        }
      }
    },
    joinSeatWaitlist: (state) => {
       state.isWaitingForSeat = true;
    }
  },
});

export const { reserveSeat, releaseSeat, adminReleaseSeat, joinSeatWaitlist } = seatsSlice.actions;
export default seatsSlice.reducer;
