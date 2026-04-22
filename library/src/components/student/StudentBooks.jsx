import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { borrowBook, joinWaitlist } from "../../store/slices/booksSlice";
import { addNotification } from "../../store/slices/notificationsSlice";
import { Search, BookOpen, Users, Clock, Star } from "lucide-react";

export default function StudentBooks() {
  const dispatch = useDispatch();
  const books = useSelector(state => state.books.items);
  const myBooks = useSelector(state => state.books.myBooks);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-6 md:space-y-8 pb-8 animate-fade-in">
      <div>
        <h1>Book Collection</h1>
        <p className="text-muted-foreground mt-1">Browse and reserve from our catalog</p>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search by title or author..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-4 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
        {filteredBooks.map((book) => {
          const isBorrowedByMe = myBooks.includes(book.id);
          const avgRating = book.reviews?.length > 0 
            ? (book.reviews.reduce((acc, r) => acc + r.rating, 0) / book.reviews.length).toFixed(1)
            : "New";
          
          return (
          <div key={book.id} className="group flex flex-col bg-card border border-border rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
            {/* Image Section */}
            <Link to={`/books/${book.id}`} className="relative h-40 md:h-60 w-full overflow-hidden bg-muted group-hover:cursor-pointer block">
              {book.imageUrl ? (
                <img 
                  src={book.imageUrl} 
                  alt={book.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className={`${book.cover} w-full h-full flex items-center justify-center`}>
                  <BookOpen className="w-12 h-12 md:w-16 md:h-16 text-white/50" />
                </div>
              )}
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>
              
              {/* Status Badge */}
              <div className="absolute top-2 right-2 md:top-4 md:right-4">
                <span
                  className={`px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[10px] md:text-xs font-semibold shadow-sm backdrop-blur-md ${
                    book.status === "available"
                      ? "bg-green-500/90 text-white"
                      : book.status === "borrowed"
                      ? "bg-red-500/90 text-white"
                      : "bg-yellow-500/90 text-white"
                  }`}
                >
                  {book.status.charAt(0).toUpperCase() + book.status.slice(1)}
                </span>
              </div>
            </Link>

            {/* Content Section */}
            <div className="flex flex-col flex-1 p-3 md:p-6 relative">
              <div className="flex justify-between items-start gap-1 md:gap-2 mb-1">
                <h4 className="text-sm md:text-xl font-bold line-clamp-1 group-hover:text-primary transition-colors flex-1" title={book.title}>{book.title}</h4>
                <div className="flex shrink-0 items-center gap-1 bg-yellow-500/10 text-yellow-600 dark:text-yellow-500 px-1.5 md:px-2 py-0.5 rounded-full text-[10px] md:text-xs font-bold border border-yellow-500/20">
                  <Star className="w-2.5 h-2.5 md:w-3 md:h-3 fill-current" />
                  {avgRating}
                </div>
              </div>
              <p className="text-xs md:text-sm text-muted-foreground line-clamp-1 mb-3 md:mb-4 flex-1">{book.author}</p>

              <div className="space-y-3 md:space-y-4">
                <div className="flex flex-col 2xl:flex-row 2xl:items-center justify-between text-[10px] md:text-sm gap-2">
                  {book.queue > 0 ? (
                    <div className="flex items-center gap-1.5 md:gap-2 text-muted-foreground font-medium">
                      <div className="p-1 md:p-1.5 bg-accent rounded-md"><Users className="w-3 h-3 md:w-4 md:h-4 text-primary" /></div>
                      <span>{book.queue} wait</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 md:gap-2 text-muted-foreground font-medium">
                      <div className="p-1 md:p-1.5 bg-accent rounded-md"><BookOpen className="w-3 h-3 md:w-4 md:h-4 text-green-600" /></div>
                      <span>Ready</span>
                    </div>
                  )}

                  {book.status !== "available" && book.expectedReturn && (
                    <div className="flex items-center gap-1.5 md:gap-2 text-muted-foreground font-medium">
                      <div className="p-1 md:p-1.5 bg-accent rounded-md"><Clock className="w-3 h-3 md:w-4 md:h-4 text-yellow-600" /></div>
                      <span>in {book.expectedReturn}</span>
                    </div>
                  )}
                </div>

                {isBorrowedByMe ? (
                  <button
                    disabled
                    className="w-full py-2 md:py-3.5 text-xs md:text-sm rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 bg-green-500/20 text-green-700 dark:text-green-400 cursor-not-allowed"
                  >
                    Issued
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      if (book.status === "available") {
                        dispatch(borrowBook(book.id));
                        dispatch(addNotification({ text: `Successfully borrowed ${book.title}`, type: "success" }));
                      } else {
                        dispatch(joinWaitlist(book.id));
                        dispatch(addNotification({ text: `Reserved waitlist for ${book.title}. We will auto-allocate when returns happens!`, type: "info" }));
                      }
                    }}
                    className={`w-full py-2 md:py-3.5 text-xs md:text-sm rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
                      book.status === "available"
                        ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-[1.02] shadow-md shadow-primary/20"
                        : "bg-accent/50 text-foreground hover:bg-accent hover:scale-[1.02] border border-border"
                    }`}
                  >
                    {book.status === "available" ? "Borrow Now" : "Reserve"}
                  </button>
                )}
              </div>
            </div>
          </div>
        )})}
      </div>
    </div>
  );
}
