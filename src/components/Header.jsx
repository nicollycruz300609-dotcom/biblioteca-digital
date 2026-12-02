import { Button } from "@/components/ui/button"

export default function Header({ loanCount, darkMode, toggleTheme }) {
  return (
    <header className="bg-sky-200 dark:bg-slate-800 p-5">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-sky-900 dark:text-sky-200">
            Biblioteca Digital
          </h1>

          <p className="hidden text-sky-700 dark:text-sky-300 sm:inline">
            Seu próximo livro está aqui
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-medium text-sky-900 dark:text-white">
            {`Empréstimos (${loanCount})`}
          </span>

          <Button
            onClick={toggleTheme}
            className="bg-sky-700 text-white hover:bg-sky-800 focus:ring-2 focus:ring-sky-400"
          >
            {darkMode ? "☀️ Claro" : "🌙 Escuro"}
          </Button>
        </div>
      </div>
    </header>
  )
}