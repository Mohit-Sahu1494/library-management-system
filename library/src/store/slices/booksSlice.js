import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [
    { id: 1, title: "Clean Code", author: "Robert C. Martin", status: "available", copies: 5, issued: 3, queue: 0, category: "Programming", cover: "bg-blue-400", imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800", reviews: [{id: 1, user: "Alex M.", rating: 5, comment: "A must-read for any software engineer.", date: "2023-10-15"}] },
    { id: 2, title: "Design Patterns", author: "Gang of Four", status: "borrowed", copies: 3, issued: 3, queue: 3, expectedReturn: "2 days", category: "Programming", cover: "bg-purple-400", imageUrl: "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?auto=format&fit=crop&q=80&w=800", reviews: [{id: 1, user: "Sam T.", rating: 4, comment: "Great foundational concepts.", date: "2023-11-02"}] },
    { id: 3, title: "Atomic Habits", author: "James Clear", status: "available", copies: 8, issued: 4, queue: 0, category: "Self-Help", cover: "bg-green-400", imageUrl: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800", reviews: [{id: 1, user: "Priya K.", rating: 5, comment: "Totally changed my daily routine!", date: "2024-01-10"}, {id: 2, user: "Rahul S.", rating: 4, comment: "Very practical advice.", date: "2024-02-12"}] },
    { id: 4, title: "The Pragmatic Programmer", author: "Andrew Hunt", status: "available", copies: 4, issued: 2, queue: 0, category: "Programming", cover: "bg-orange-400", imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800", reviews: [] },
    { id: 5, title: "Thinking Fast and Slow", author: "Daniel Kahneman", status: "borrowed", copies: 6, issued: 5, queue: 5, expectedReturn: "5 days", category: "Psychology", cover: "bg-pink-400", imageUrl: "https://images.unsplash.com/photo-1553095066-5014bc7b7f2d?auto=format&fit=crop&q=80&w=800", reviews: [{id: 1, user: "Maya R.", rating: 5, comment: "Deeply insightful.", date: "2024-03-01"}] },
    { id: 6, title: "Sapiens", author: "Yuval Noah Harari", status: "reserved", copies: 7, issued: 6, queue: 1, expectedReturn: "1 day", category: "History", cover: "bg-indigo-400", imageUrl: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&q=80&w=800", reviews: [{id: 1, user: "Amit V.", rating: 4, comment: "Fascinating perspective on human history.", date: "2023-12-20"}] },
  ],
  myBooks: []
};

export const booksSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {
    borrowBook: (state, action) => {
      const book = state.items.find(b => b.id === action.payload);
      if (book && book.status === 'available') {
        book.status = 'borrowed';
        book.expectedReturn = '7 days';
        book.issued += 1;
        state.myBooks.push(book.id);
      }
    },
    joinWaitlist: (state, action) => {
      const book = state.items.find(b => b.id === action.payload);
      if (book) {
        book.queue += 1;
      }
    },
    returnBook: (state, action) => {
      const book = state.items.find(b => b.id === action.payload);
      if (book) {
        state.myBooks = state.myBooks.filter(id => id !== action.payload);
        
        if (book.queue > 0) {
          book.queue -= 1;
          // Auto-allocated to next person - stays borrowed
          book.expectedReturn = '7 days'; 
        } else {
          book.status = 'available';
          delete book.expectedReturn;
          book.issued = Math.max(0, book.issued - 1);
        }
      }
    },
    addBook: (state, action) => {
      state.items.push({
        ...action.payload,
        id: state.items.length + 1,
        status: "available",
        issued: 0,
        queue: 0,
        reviews: [],
        imageUrl: action.payload.imageUrl || "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop"
      });
    },
    addReview: (state, action) => {
      const { bookId, user, rating, comment } = action.payload;
      const book = state.items.find(b => b.id === Number(bookId));
      if (book) {
        if (!book.reviews) book.reviews = [];
        book.reviews.unshift({
          id: Date.now(),
          user: user || "Anonymous",
          rating: Number(rating),
          comment,
          date: new Date().toISOString().split('T')[0]
        });
      }
    }
  },
});

export const { borrowBook, joinWaitlist, returnBook, addBook, addReview } = booksSlice.actions;
export default booksSlice.reducer;
