import { useState } from "react"
import Header from "./components/Header"
import Footer from "./components/Footer"
import BookGrid from "./components/BookGrid"
import FilterBar from "./components/FilterBar"
import LoanPanel from "./components/LoanPanel"
import ReservationForm from "./components/ReservationForm"
import ActivityPanel from "./components/ActivityPanel"
import { books } from "./data/books"
import { emit } from "./lib/eventBus"

export default function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [activeGenre, setActiveGenre] = useState("Todos")
  const [loans, setLoans] = useState([])

  function toggleTheme() {
    setDarkMode(previous => !previous)
  }

  function changeGenre(genre) {
    setActiveGenre(genre)
    emit(`Filtro aplicado: ${genre}`)
  }

  function borrowBook(book) {
    if (!book.available) return
    if (loans.some(loan => loan.id === book.id)) return

    setLoans(previous => {
      if (previous.some(loan => loan.id === book.id)) {
        return previous
      }

      return [...previous, book]
    })

    emit(`Livro emprestado: ${book.title}`)
  }

  function returnBook(id) {
    const book = loans.find(loan => loan.id === id)

    if (!book) return

    setLoans(previous =>
      previous.filter(book => book.id !== id)
    )

    emit(`Livro devolvido: ${book.title}`)
  }

  const filteredBooks = activeGenre === "Todos"
    ? books
    : books.filter(book => book.genre === activeGenre)

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen flex flex-col bg-sky-50 text-sky-950 dark:bg-slate-950 dark:text-white">

        <Header
          loanCount={loans.length}
          darkMode={darkMode}
          toggleTheme={toggleTheme}
        />

        <main className="flex-1">

          <section className="py-16 px-6 text-center">
            <h2 className="text-3xl font-bold text-sky-900 dark:text-sky-200 sm:text-5xl">
              Outros capítulos estão à sua espera
            </h2>

            <p className="mt-4 text-sky-700 dark:text-sky-300">
              Descubra novas histórias e encontre sua próxima leitura.
            </p>
          </section>

          <section id="catalogo" className="max-w-7xl mx-auto px-6 pb-12">

            <h2 className="mb-6 text-2xl font-bold">
              Nosso catálogo
            </h2>

            <FilterBar
              activeGenre={activeGenre}
              onGenreChange={changeGenre}
            />

            <p className="mb-4 text-sm text-sky-700 dark:text-sky-300">
              {filteredBooks.length} livros encontrados
            </p>

            <BookGrid
              books={filteredBooks}
              loans={loans}
              onLoan={borrowBook}
            />

          </section>

          <section className="max-w-7xl mx-auto px-6 pb-12">
            <LoanPanel
              loans={loans}
              onReturn={returnBook}
            />
          </section>

          <section className="max-w-7xl mx-auto px-6 pb-12">
            <ReservationForm />
          </section>

          <section className="max-w-7xl mx-auto px-6 pb-12">
            <ActivityPanel />
          </section>

        </main>

        <Footer />

      </div>
    </div>
  )
}