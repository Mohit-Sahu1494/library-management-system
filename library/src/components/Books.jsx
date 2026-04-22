import { useState } from "react";
import { Search, Filter, BookOpen, Users, Clock } from "lucide-react";

export default function Books() {
  const [searchQuery, setSearchQuery] = useState("");

  const books = [
    {
      id: 1,
      title: "Clean Code",
      author: "Robert C. Martin",
      status: "available",
      queue: 0,
      category: "Programming",
    },
    {
      id: 2,
      title: "Design Patterns",
      author: "Gang of Four",
      status: "borrowed",
      queue: 3,
      category: "Programming",
      expectedReturn: "2 days",
    },
    {
      id: 3,
      title: "The Pragmatic Programmer",
      author: "Andrew Hunt",
      status: "available",
      queue: 0,
      category: "Programming",
    },
    {
      id: 4,
      title: "Atomic Habits",
      author: "James Clear",
      status: "available",
      queue: 0,
      category: "Self-Help",
    },
    {
      id: 5,
      title: "Thinking, Fast and Slow",
      author: "Daniel Kahneman",
      status: "borrowed",
      queue: 5,
      category: "Psychology",
      expectedReturn: "5 days",
    },
    {
      id: 6,
      title: "Sapiens",
      author: "Yuval Noah Harari",
      status: "reserved",
      queue: 1,
      category: "History",
      expectedReturn: "1 day",
    },
  ];

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case "available":
        return "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400";
      case "borrowed":
        return "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400";
      case "reserved":
        return "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400";
      default:
        return "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400";
    }
  };

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1>Book Collection</h1>
        <p className="text-muted-foreground mt-1">Browse and reserve books from our digital catalog</p>
      </div>

      <div className="flex gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by title or author..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-input-background dark:bg-input rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-card border border-border rounded-xl hover:bg-accent transition-colors">
          <Filter className="w-5 h-5" />
          <span>Filters</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredBooks.map((book) => (
          <div
            key={book.id}
            className="bg-card border border-border rounded-xl p-5 hover:shadow-lg transition-all hover:-translate-y-1"
          >
            <div className="flex gap-4">
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-lg w-24 h-32 flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              </div>

              <div className="flex-1 min-w-0">
                <h4 className="truncate">{book.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">{book.author}</p>
                <span className="inline-block mt-2 px-2 py-1 text-xs rounded-full bg-accent">{book.category}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-border space-y-3">
              <div className="flex items-center justify-between">
                <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(book.status)}`}>
                  {book.status.charAt(0).toUpperCase() + book.status.slice(1)}
                </span>
                {book.queue > 0 && (
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span>{book.queue} in queue</span>
                  </div>
                )}
              </div>

              {book.status !== "available" && book.expectedReturn && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>Available in {book.expectedReturn}</span>
                </div>
              )}

              <button
                className={`w-full py-2 rounded-lg transition-all ${
                  book.status === "available"
                    ? "bg-primary text-primary-foreground hover:opacity-90"
                    : "bg-accent text-accent-foreground hover:bg-accent/80"
                }`}
              >
                {book.status === "available" ? "Borrow Now" : "Join Queue"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
