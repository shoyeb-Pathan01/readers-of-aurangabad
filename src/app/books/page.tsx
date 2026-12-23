import type { Metadata } from "next"
import { SectionHeader } from "@/components/ui/section-header"
import { BookOpen } from "lucide-react"
import { LibraryCard, LibraryLink } from "@/components/library/primitives"

export const metadata: Metadata = {
  title: "Books",
  description: "Explore books recommended by the Readers of Aurangabad community — curated reads from fellow members.",
}

// Existing repository recommendations, unchanged from the previous redesign commit.
const books = [
  { title: "The Alchemist", author: "Paulo Coelho", category: "Fiction", difficulty: "Easy", suggestedBy: "Community Pick", rating: 4.5, pages: 208, summary: "A journey of following your dreams." },
  { title: "Atomic Habits", author: "James Clear", category: "Self-Development", difficulty: "Easy", suggestedBy: "Ananya P.", rating: 4.5, pages: 320, summary: "Small changes, remarkable results." },
  { title: "Sapiens", author: "Yuval Noah Harari", category: "Non-Fiction", difficulty: "Medium", suggestedBy: "Rahul D.", rating: 4.5, pages: 464, summary: "The history of humankind." },
  { title: "The God of Small Things", author: "Arundhati Roy", category: "Fiction", difficulty: "Medium", suggestedBy: "Priya S.", rating: 4, pages: 340, summary: "A story of love and tragedy." },
  { title: "Thinking, Fast and Slow", author: "Daniel Kahneman", category: "Psychology", difficulty: "Hard", suggestedBy: "Vikram M.", rating: 4, pages: 512, summary: "Two systems that shape our judgments." },
  { title: "Wings of Fire", author: "A.P.J. Abdul Kalam", category: "Biography", difficulty: "Easy", suggestedBy: "Neha K.", rating: 4.5, pages: 180, summary: "An autobiography of a dreamer." },
  { title: "1984", author: "George Orwell", category: "Fiction", difficulty: "Medium", suggestedBy: "Arjun R.", rating: 4.5, pages: 328, summary: "A dystopian masterpiece." },
  { title: "Deep Work", author: "Cal Newport", category: "Productivity", difficulty: "Medium", suggestedBy: "Community Pick", rating: 4, pages: 296, summary: "Focused success in a distracted world." },
]

export default function BooksPage() {
  return (
    <div className="ll-interior">
      <div className="ll-shell">
        <SectionHeader primary title="Books" subtitle="Curated recommendations from our community — find your next read" />
        <ul className="ll-book-index">
          {books.map((book) => (
            <li key={book.title}>
              <LibraryCard featured={book.suggestedBy === "Community Pick"} className="ll-index-book">
                <div className="ll-book-meta"><BookOpen size={16} aria-hidden="true" />{book.category}</div>
                <h2>{book.title}</h2>
                <p className="ll-book-author">{book.author}</p>
                <p>{book.summary}</p>
                <p className="ll-book-details">{book.difficulty} · {book.pages} pages · {book.rating}/5</p>
                <p className="ll-book-credit">Suggested by {book.suggestedBy}</p>
              </LibraryCard>
            </li>
          ))}
        </ul>
        <div className="ll-index-entry ll-index-cta">
          <p>Have a book to recommend?</p>
          <LibraryLink href="/contact">Suggest it here</LibraryLink>
        </div>
      </div>
    </div>
  )
}
