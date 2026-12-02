import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { subscribe } from "../lib/eventBus"

export default function ActivityPanel() {
  const [activities, setActivities] = useState([])

  useEffect(() => {
    const unsubscribe = subscribe(message => {
      const activity = {
        id: crypto.randomUUID(),
        message,
        time: new Date().toLocaleTimeString("pt-BR")
      }

      setActivities(previous =>
        [activity, ...previous].slice(0, 5)
      )
    })

    // Remove a inscrição quando o painel é desmontado.
    return unsubscribe
  }, [])

  return (
    <Card className="bg-white border-sky-200 dark:bg-slate-800 dark:border-slate-700">
      <CardContent className="p-6">

        <h2 className="mb-4 text-2xl font-bold text-sky-900 dark:text-sky-200">
          Atividades recentes
        </h2>

        {activities.length === 0 ? (
          <p className="text-slate-500 dark:text-slate-300">
            Nenhuma atividade registrada.
          </p>
        ) : (
          activities.map(activity => (
            <div
              key={activity.id}
              className="border-b border-sky-200 py-3"
            >
              <p className="font-medium dark:text-white">
                {activity.message}
              </p>

              <p className="text-sm text-slate-500 dark:text-slate-300">
                {activity.time}
              </p>
            </div>
          ))
        )}

      </CardContent>
    </Card>
  )
}