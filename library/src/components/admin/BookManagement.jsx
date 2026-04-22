import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addBook } from "../../store/slices/booksSlice";
import { Plus, Search, BookOpen, Edit, Trash2, Users, X } from "lucide-react";

export default function BookManagement() {
  const dispatch = useDispatch();
  const [searchQuery, setSearchQuery] = useState("");
  const books = useSelector(state => state.books.items);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newBook, setNewBook] = useState({ title: "", author: "", copies: 1, category: "Programming" });

  const handleAddBook = (e) => {
    e.preventDefault();
    dispatch(addBook({ ...newBook, copies: Number(newBook.copies) }));
    setIsAddModalOpen(false);
    setNewBook({ title: "", author: "", copies: 1, category: "Programming" });
  };

  const filtered = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-6 md:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Book Management</h1>
          <p className="text-muted-foreground mt-1 text-sm md:text-base">Add, edit, and track library books</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl hover:opacity-90 transition-opacity whitespace-nowrap"
        >
          <Plus className="w-5 h-5" />
          Add New Book
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-card border border-border rounded-2xl p-5 md:p-6">
          <div className="bg-blue-100 dark:bg-blue-900/30 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
            <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <h2 className="text-2xl font-bold">12,456</h2>
          <p className="text-muted-foreground mt-1 text-sm">Total Books</p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5 md:p-6">
          <div className="bg-green-100 dark:bg-green-900/30 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
            <BookOpen className="w-6 h-6 text-green-600 dark:text-green-400" />
          </div>
          <h2 className="text-2xl font-bold">8,234</h2>
          <p className="text-muted-foreground mt-1 text-sm">Available</p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5 md:p-6">
          <div className="bg-orange-100 dark:bg-orange-900/30 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
            <BookOpen className="w-6 h-6 text-orange-600 dark:text-orange-400" />
          </div>
          <h2 className="text-2xl font-bold">4,222</h2>
          <p className="text-muted-foreground mt-1 text-sm">Issued</p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5 md:p-6">
          <div className="bg-purple-100 dark:bg-purple-900/30 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
            <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
          </div>
          <h2 className="text-2xl font-bold">156</h2>
          <p className="text-muted-foreground mt-1 text-sm">In Queue</p>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search books..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-4 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-sm md:text-base shadow-sm"
        />
      </div>

      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm md:text-base min-w-[800px]">
            <thead className="bg-accent/50 border-b border-border">
              <tr>
                <th className="text-left py-4 px-6 font-semibold">Book Title</th>
                <th className="text-left py-4 px-6 font-semibold">Author</th>
                <th className="text-center py-4 px-6 font-semibold">Total</th>
                <th className="text-center py-4 px-6 font-semibold">Issued</th>
                <th className="text-center py-4 px-6 font-semibold">Available</th>
                <th className="text-center py-4 px-6 font-semibold">Queue</th>
                <th className="text-center py-4 px-6 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((book) => (
                <tr key={book.id} className="border-b border-border last:border-0 hover:bg-accent/30 transition-colors">
                  <td className="py-4 px-6 font-medium">{book.title}</td>
                  <td className="py-4 px-6 text-muted-foreground">{book.author}</td>
                  <td className="py-4 px-6 text-center">{book.copies}</td>
                  <td className="py-4 px-6 text-center">{book.issued}</td>
                  <td className="py-4 px-6 text-center">
                    <span
                      className={`inline-block min-w-[2.5rem] px-3 py-1 rounded-full text-xs font-bold ${
                        book.copies - book.issued > 0
                          ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800"
                          : "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800"
                      }`}
                    >
                      {book.copies - book.issued}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    {book.queue > 0 ? (
                      <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-full text-xs font-bold border border-yellow-200 dark:border-yellow-800">
                        {book.queue}
                      </span>
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-2 hover:bg-accent rounded-lg transition-colors" aria-label="Edit book">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors text-red-600 dark:text-red-400" aria-label="Delete book">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card w-full max-w-md rounded-3xl p-8 shadow-2xl relative border border-border animate-fade-in">
            <button 
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-6 right-6 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <h2 className="text-2xl font-bold mb-6">Add New Book</h2>
            <form onSubmit={handleAddBook} className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Book Title</label>
                <input 
                  required
                  type="text" 
                  value={newBook.title}
                  onChange={(e) => setNewBook({...newBook, title: e.target.value})}
                  className="w-full p-3 rounded-xl border border-border bg-background"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Author</label>
                <input 
                  required
                  type="text" 
                  value={newBook.author}
                  onChange={(e) => setNewBook({...newBook, author: e.target.value})}
                  className="w-full p-3 rounded-xl border border-border bg-background"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Total Copies</label>
                  <input 
                    required
                    type="number" 
                    min="1"
                    value={newBook.copies}
                    onChange={(e) => setNewBook({...newBook, copies: e.target.value})}
                    className="w-full p-3 rounded-xl border border-border bg-background"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Category</label>
                  <select 
                    value={newBook.category}
                    onChange={(e) => setNewBook({...newBook, category: e.target.value})}
                    className="w-full p-3 rounded-xl border border-border bg-background text-foreground"
                  >
                    <option value="Programming">Programming</option>
                    <option value="Science">Science</option>
                    <option value="History">History</option>
                    <option value="Fiction">Fiction</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="w-full py-3.5 mt-4 bg-primary text-primary-foreground rounded-xl font-semibold hover:opacity-90">
                Save Book to Library
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
