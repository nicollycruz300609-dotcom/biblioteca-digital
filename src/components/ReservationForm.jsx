import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"

export default function ReservationForm() {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  function handleSubmit(event) {
    event.preventDefault()

    const cleanEmail = email.trim()
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!validEmail.test(cleanEmail)) {
      setError("Digite seu e-mail para continuar.")
      setSuccess("")
      return
    }

    setSuccess(`Reserva realizada com sucesso para ${cleanEmail}!`)
    setError("")
    setEmail("")
  }

  return (
    <Card className="bg-white border-sky-200 dark:bg-slate-800 dark:border-slate-700">
      <CardContent className="p-6">

        <h2 className="mb-3 text-2xl font-bold text-sky-900 dark:text-sky-200">
          Reserve sua próxima leitura
        </h2>

        <p className="mb-5 text-slate-500 dark:text-slate-300">
          Cadastre seu e-mail para solicitar uma reserva.
        </p>

        <form onSubmit={handleSubmit} noValidate>

          <label htmlFor="email" className="text-sm font-medium">
            Seu e-mail
          </label>

          <Input
            id="email"
            type="email"
            placeholder="Digite seu e-mail"
            value={email}
            onChange={event => {
              setEmail(event.target.value)
              setError("")
              setSuccess("")
            }}
            className="mt-2 border-sky-200 focus:ring-2 focus:ring-sky-400 dark:bg-slate-700"
          />

          {error && (
            <p role="alert" className="mt-2 text-sm text-red-500">
              {error}
            </p>
          )}

          {success && (
            <p role="status" className="mt-2 text-sm text-green-600">
              {success}
            </p>
          )}

          <Button
            type="submit"
            className="mt-4 bg-sky-600 text-white hover:bg-sky-700 focus:ring-2 focus:ring-sky-400"
          >
            Solicitar reserva
          </Button>

        </form>

      </CardContent>
    </Card>
  )
}import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"

export default function ReservationForm() {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  function handleSubmit(event) {
    event.preventDefault()

    const cleanEmail = email.trim()
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!validEmail.test(cleanEmail)) {
      setError("Digite seu e-mail para continuar.")
      setSuccess("")
      return
    }

    setSuccess(`Reserva realizada com sucesso para ${cleanEmail}!`)
    setError("")
    setEmail("")
  }

  return (
    <Card className="bg-white border-sky-200 dark:bg-slate-800 dark:border-slate-700">
      <CardContent className="p-6">

        <h2 className="mb-3 text-2xl font-bold text-sky-900 dark:text-sky-200">
          Reserve sua próxima leitura
        </h2>

        <p className="mb-5 text-slate-500 dark:text-slate-300">
          Cadastre seu e-mail para solicitar uma reserva.
        </p>

        <form onSubmit={handleSubmit} noValidate>

          <label htmlFor="email" className="text-sm font-medium">
            Seu e-mail
          </label>

          <Input
            id="email"
            type="email"
            placeholder="Digite seu e-mail"
            value={email}
            onChange={event => {
              setEmail(event.target.value)
              setError("")
              setSuccess("")
            }}
            className="mt-2 border-sky-200 focus:ring-2 focus:ring-sky-400 dark:bg-slate-700"
          />

          {error && (
            <p role="alert" className="mt-2 text-sm text-red-500">
              {error}
            </p>
          )}

          {success && (
            <p role="status" className="mt-2 text-sm text-green-600">
              {success}
            </p>
          )}

          <Button
            type="submit"
            className="mt-4 bg-sky-600 text-white hover:bg-sky-700 focus:ring-2 focus:ring-sky-400"
          >
            Solicitar reserva
          </Button>

        </form>

      </CardContent>
    </Card>
  )
}