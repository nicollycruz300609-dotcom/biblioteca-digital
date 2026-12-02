import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function BookCard({ book, isLoaned, onLoan }) {
  const { title, author, genre, pages, available } = book

  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState("")

  async function checkAvailability() {
    setLoading(true)
    setResult("")

    console.log("sincrono")

    Promise.resolve().then(() => {
      console.log("microtask")
    })

    // Simula o tempo de resposta de uma consulta.
    await new Promise(resolve => {
      setTimeout(() => {
        console.log("macrotask")
        resolve()
      }, 1500)
    })

    setResult(
      available && !isLoaned
        ? "Disponível para empréstimo"
        : "Indisponível no momento"
    )

    setLoading(false)
  }

  return (
    <Card className="group overflow-hidden border-sky-200 bg-white dark:bg-slate-800 dark:border-slate-700 transition hover:shadow-xl">

      <CardContent className="p-4">

        <div className="h-52 overflow-hidden rounded-xl bg-sky-200 dark:bg-slate-700 flex items-center justify-center">
          <span className="text-6xl font-bold text-sky-700 dark:text-sky-200 transition-transform group-hover:scale-110">
            {title.charAt(0)}
          </span>
        </div>

        <span className="inline-block mt-4 rounded-full bg-sky-100 px-3 py-1 text-xs text-sky-800">
          {genre}
        </span>

        <h3 className="mt-3 text-xl font-bold text-sky-950 dark:text-white">
          {title}
        </h3>

        <p className="text-slate-500 dark:text-slate-300">
          {author}
        </p>

        <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
          {pages} páginas
        </p>

        <p className={`mt-3 text-sm font-medium ${
          available && !isLoaned
            ? "text-green-600"
            : "text-red-500"
        }`}>
          {isLoaned ? "Emprestado" : available ? "Disponível" : "Indisponível"}
        </p>

        <Button
          disabled={!available || isLoaned || loading}
          onClick={() => {
            onLoan(book)
            setResult("")
          }}
          className="mt-4 w-full bg-sky-600 text-white hover:bg-sky-700 focus:ring-2 focus:ring-sky-400"
        >
          {isLoaned ? "Emprestado" : available ? "Emprestar" : "Indisponível"}
        </Button>

        <Button
          disabled={loading}
          onClick={checkAvailability}
          className="mt-2 w-full bg-sky-100 text-sky-900 hover:bg-sky-300 dark:bg-slate-700 dark:text-white"
        >
          {loading ? "Consultando..." : "Consultar disponibilidade"}
        </Button>

        {result && (
          <p role="status" className="mt-3 text-center text-sm font-medium text-sky-700 dark:text-sky-300">
            {result}
          </p>
        )}

      </CardContent>
    </Card>
  )
}