export default function Footer() {
  return (
    <footer className="bg-sky-200 dark:bg-slate-800 text-sky-900 dark:text-sky-200 p-6">
      <div className="max-w-7xl mx-auto flex flex-col justify-between gap-4 sm:flex-row">
        <div>
          <h2 className="font-bold">Biblioteca Digital</h2>
          <p>Outros capítulos estão à sua espera.</p>
        </div>

        <div>
          <h2 className="font-bold">Horário de funcionamento</h2>
          <p>Segunda a sexta, das 8h às 18h</p>
        </div>

        <div>
          <h2 className="font-bold">Links rápidos</h2>
          <a href="#catalogo" className="hover:underline">
            Catálogo de livros
          </a>
          <p>© 2026 Biblioteca Digital</p>
        </div>
      </div>
    </footer>
  )
}