import { Button } from "@/components/ui/button"
import { genres } from "../data/books"

export default function FilterBar({ activeGenre, onGenreChange }) {
  return (
    <div className="flex flex-wrap gap-3 mb-8">
      {genres.map(genre => (
        <Button
          key={genre}
          aria-pressed={activeGenre === genre}
          onClick={() => onGenreChange(genre)}
          className={`rounded-full focus:ring-2 focus:ring-sky-400 ${
            activeGenre === genre
              ? "bg-sky-700 text-white hover:bg-sky-800"
              : "bg-sky-100 text-sky-900 hover:bg-sky-300 dark:bg-slate-700 dark:text-white"
          }`}
        >
          {genre}
        </Button>
      ))}
    </div>
  )
}