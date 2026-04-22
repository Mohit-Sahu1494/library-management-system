import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { borrowBook, joinWaitlist, addReview } from "../../store/slices/booksSlice";
import { addNotification } from "../../store/slices/notificationsSlice";
import { ArrowLeft, BookOpen, Clock, Users, ShieldCheck, Tag, Star, MessageSquare } from "lucide-react";

export default function StudentBookDetails() {
  const location = useLocation();
  const id = location.pathname.split("/")[2];
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const book = useSelector(state => state.books.items.find(b => b.id === Number(id)));
  const myBooks = useSelector(state => state.books.myBooks);
  const user = useSelector(state => state.auth?.user);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    dispatch(addReview({
      bookId: book.id,
      user: user?.name || "Student",
      rating,
      comment
    }));
    setComment("");
    dispatch(addNotification({ text: "Feedback submitted successfully!", type: "success" }));
  };
  if (!book) {
    return (
      <div className="p-8 text-center">
        <h2>Book not found</h2>
        <button onClick={() => navigate("/books")} className="mt-4 text-primary">Go back</button>
      </div>
    );
  }

  const isBorrowedByMe = myBooks.includes(book.id);

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-5xl mx-auto pb-10 animate-fade-in">
      <button 
        onClick={() => navigate("/books")}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Collection
      </button>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Cover Image */}
        <div className="md:col-span-1">
          <div className="rounded-3xl overflow-hidden shadow-2xl aspect-[3/4] bg-muted relative">
            {book.imageUrl ? (
              <img src={book.imageUrl} alt={book.title} className="w-full h-full object-cover" />
            ) : (
              <div className={`${book.cover} w-full h-full flex items-center justify-center`}>
                <BookOpen className="w-24 h-24 text-white/50" />
              </div>
            )}
            <div className="absolute top-4 right-4 backdrop-blur-md bg-black/40 text-white px-3 py-1 rounded-full text-xs font-semibold">
              {book.status.toUpperCase()}
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="md:col-span-2 space-y-6 md:space-y-8">
          <div>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-2">{book.title}</h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-4">by {book.author}</p>
            <div className="flex items-center gap-2">
              <div className="flex text-yellow-500">
                <Star className="w-5 h-5 fill-current" />
              </div>
              <span className="font-semibold text-lg">
                {book.reviews?.length > 0 ? (book.reviews.reduce((acc, r) => acc + r.rating, 0) / book.reviews.length).toFixed(1) : "New"}
              </span>
              <span className="text-muted-foreground text-sm">({book.reviews?.length || 0} reviews)</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <span className="px-4 py-2 bg-accent rounded-xl text-sm font-medium flex items-center gap-2">
              <Tag className="w-4 h-4" /> {book.category}
            </span>
            <span className="px-4 py-2 bg-accent rounded-xl text-sm font-medium flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" /> Copies: {book.copies}
            </span>
          </div>

          <div className="space-y-4 pt-6 border-t border-border">
            <h3 className="font-semibold text-lg">Availability Status</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-card border border-border rounded-2xl flex flex-col justify-center items-center">
                <span className="text-3xl font-bold text-green-500">{book.copies - book.issued}</span>
                <span className="text-xs text-muted-foreground mt-1">Available</span>
              </div>
              <div className="p-4 bg-card border border-border rounded-2xl flex flex-col justify-center items-center">
                <span className="text-3xl font-bold text-orange-500">{book.queue}</span>
                <span className="text-xs text-muted-foreground mt-1">Waitlist</span>
              </div>
              {book.expectedReturn && (
                <div className="p-4 bg-card border border-border rounded-2xl flex flex-col justify-center items-center">
                  <Clock className="w-6 h-6 text-blue-500 mb-1" />
                  <span className="text-xs text-muted-foreground text-center">in {book.expectedReturn}</span>
                </div>
              )}
            </div>
          </div>

          <div className="pt-6">
            {isBorrowedByMe ? (
              <button disabled className="w-full sm:w-auto px-8 py-4 rounded-xl font-medium bg-green-500/20 text-green-700 dark:text-green-400 cursor-not-allowed">
                ✓ Currently Issued to You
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
                className={`w-full sm:w-auto px-8 py-4 rounded-xl font-medium transition-all duration-300 shadow-lg ${
                  book.status === "available"
                    ? "bg-primary text-primary-foreground hover:scale-105 shadow-primary/20"
                    : "bg-orange-500 text-white hover:scale-105 shadow-orange-500/20"
                }`}
              >
                {book.status === "available" ? "Borrow Now " : "Reserve to Waitlist"}
              </button>
            )}
            <p className="text-xs text-muted-foreground mt-4">
              {book.status === "available" ? "Collect from Issue Desk within 24 hours of borrowing." : "You will receive a notification when it's your turn."}
            </p>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-16 pt-10 border-t border-border">
        <div className="flex items-center gap-2 mb-8">
          <MessageSquare className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-bold">Feedback & Reviews</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-6">
            {book.reviews && book.reviews.length > 0 ? (
              book.reviews.map(review => (
                <div key={review.id} className="bg-card border border-border p-5 rounded-2xl">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-semibold">{review.user}</span>
                    <span className="text-xs text-muted-foreground">{review.date}</span>
                  </div>
                  <div className="flex text-yellow-500 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-muted-foreground/30'}`} />
                    ))}
                  </div>
                  <p className="text-sm text-foreground/80 leading-relaxed">{review.comment}</p>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground">No reviews yet. Be the first to rate this book!</p>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-secondary/40 border border-border p-6 rounded-3xl sticky top-24">
              <h3 className="font-semibold text-lg mb-4">Write a Review</h3>
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div>
                  <label className="text-sm text-muted-foreground block mb-2">Rating</label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className={`p-1 transition-colors ${rating >= star ? 'text-yellow-500' : 'text-muted-foreground/30 hover:text-yellow-500/50'}`}
                      >
                        <Star className={`w-6 h-6 ${rating >= star ? 'fill-current' : ''}`} />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground block mb-2">Your Experience</label>
                  <textarea 
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    required
                    placeholder="Did you find this book helpful?"
                    className="w-full p-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary outline-none transition-all resize-none h-24 text-sm"
                  ></textarea>
                </div>
                <button type="submit" className="w-full py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-colors">
                  Submit Feedback
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
