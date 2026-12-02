const listeners = new Set()

/** Inscreve uma função para receber eventos. */
export function subscribe(listener) {
  listeners.add(listener)

  return () => {
    listeners.delete(listener)
  }
}

/** Envia uma mensagem aos inscritos. */
export function emit(message) {
  listeners.forEach(listener => listener(message))
}