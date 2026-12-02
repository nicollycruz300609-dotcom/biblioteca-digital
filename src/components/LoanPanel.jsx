import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function LoanPanel({ loans, onReturn }) {
  return (
    <Card className="bg-white border-sky-200 dark:bg-slate-800 dark:border-slate-700">
      <CardContent className="p-6">

        <h2 className="mb-4 text-2xl font-bold text-sky-900 dark:text-sky-200">
          Meus empréstimos
        </h2>

        {loans.length === 0 ? (
          <p className="text-slate-500 dark:text-slate-300">
            Você ainda não possui livros emprestados.
          </p>
        ) : (
          loans.map(book => (
            <div
              key={book.id}
              className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-200 py-4"
            >
              <div>
                <h3 className="font-bold dark:text-white">
                  {book.title}
                </h3>

                <p className="text-sm text-slate-500 dark:text-slate-300">
                  {book.author}
                </p>
              </div>

              <Button
                onClick={() => onReturn(book.id)}
                className="bg-sky-600 text-white hover:bg-sky-700"
              >
                Devolver
              </Button>
            </div>
          ))
        )}

      </CardContent>
    </Card>
  )
}