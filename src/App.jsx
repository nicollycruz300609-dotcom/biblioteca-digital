import { useState } from "react"
import Header from "./components/Header"
import Footer from "./components/Footer"

export default function App() {
  const [darkMode, setDarkMode] = useState(false)

  function toggleTheme() {
    setDarkMode(previous => !previous)
  }

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen flex flex-col bg-sky-50 text-sky-950 dark:bg-slate-950 dark:text-white">

        <Header
          loanCount={0}
          darkMode={darkMode}
          toggleTheme={toggleTheme}
        />

        <main className="flex-1">
          <section id="catalogo" className="py-16 px-6 text-center">
            <h2 className="text-3xl font-bold text-sky-900 dark:text-sky-200 sm:text-5xl">
              Outros capítulos estão à sua espera
            </h2>

            <p className="mt-4 text-sky-700 dark:text-sky-300">
              Descubra novas histórias e encontre sua próxima leitura.
            </p>
          </section>
        </main>

        <Footer />

      </div>
    </div>
  )
}