import { useState } from "react";
import { Search, FileText, Download, Eye } from "lucide-react";

export default function StudentELibrary() {
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const ebooks = [
    { id: 1, title: "Introduction to Algorithms", author: "CLRS", category: "books", pages: 1312, cover: "bg-blue-400" },
    { id: 2, title: "Data Structures Notes", author: "CS Department", category: "notes", pages: 45, cover: "bg-green-400" },
    { id: 3, title: "Machine Learning Basics", author: "Stanford", category: "papers", pages: 28, cover: "bg-purple-400" },
    { id: 4, title: "Operating Systems", author: "Silberschatz", category: "books", pages: 976, cover: "bg-orange-400" },
    { id: 5, title: "Database Management", author: "Korth", category: "books", pages: 1376, cover: "bg-pink-400" },
    { id: 6, title: "Calculus Study Guide", author: "Math Dept", category: "notes", pages: 67, cover: "bg-indigo-400" },
  ];

  const filtered = ebooks.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === "all" || book.category === activeTab;
    return matchesSearch && matchesTab;
  });

  const tabs = [
    { id: "all", label: "All" },
    { id: "books", label: "Books" },
    { id: "notes", label: "Notes" },
    { id: "papers", label: "Papers" },
  ];

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-6 md:space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">E-Library 📚</h1>
        <p className="text-muted-foreground mt-1 text-sm md:text-base">Access digital books, notes, and papers</p>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search digital resources..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-4 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-2.5 rounded-xl transition-all whitespace-nowrap text-sm font-semibold border ${
              activeTab === tab.id
                ? "bg-primary text-primary-foreground border-primary shadow-md shadow-primary/20"
                : "bg-card border-border hover:bg-accent text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {filtered.map((book) => (
          <div key={book.id} className="group bg-card border border-border rounded-2xl p-5 md:p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className={`${book.cover} rounded-xl h-48 md:h-52 mb-4 flex items-center justify-center relative overflow-hidden group-hover:brightness-110 transition-all`}>
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
              <FileText className="w-12 h-12 text-white/90 drop-shadow-lg" />
              <div className="absolute top-3 right-3 bg-black/20 backdrop-blur-md px-3 py-1 rounded-full text-white text-[10px] font-bold uppercase tracking-wider border border-white/20">
                PDF
              </div>
            </div>

            <h4 className="font-bold text-lg line-clamp-1">{book.title}</h4>
            <p className="text-sm text-muted-foreground mt-1 font-medium">{book.author}</p>
            <p className="text-xs text-muted-foreground mt-2 font-bold opacity-60 uppercase">{book.pages} pages</p>

            <div className="flex gap-3 mt-6">
              <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-primary text-primary-foreground rounded-xl hover:opacity-90 transition-all active:scale-95 font-semibold text-sm shadow-sm">
                <Eye className="w-4 h-4" />
                Preview
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-accent/50 hover:bg-accent rounded-xl transition-all active:scale-95 text-sm font-semibold border border-border">
                <Download className="w-4 h-4" />
                Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
