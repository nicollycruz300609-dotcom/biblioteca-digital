import BookCard from "./BookCard"

export default function BookGrid({ books, loans, onLoan }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {books.map(book => (
        <BookCard
          key={book.id}
          book={book}
          isLoaned={loans.some(loan => loan.id === book.id)}
          onLoan={onLoan}
        />
      ))}
    </div>
  )
}