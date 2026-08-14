import {
  type SimulationFormData,
  type SimulationRecord,
} from '@/data/simulation'

const LOCAL_STORAGE_KEY = 'simulation-data'

export const useSimulationStorage = () => {
  const getSavedData = () => {
    const storage = localStorage.getItem(LOCAL_STORAGE_KEY)
    return storage ? (JSON.parse(storage) as SimulationRecord[]) : []
  }

  const saveFormData = (formData: SimulationFormData) => {
    const id = crypto.randomUUID()
    const record: SimulationRecord = {
      ...formData,
      id,
      createdAt: new Date().toISOString(),
    }

    localStorage.setItem(
      LOCAL_STORAGE_KEY,
      JSON.stringify([...getSavedData(), record]),
    )

    return id
  }

  const getFormData = (id: string) => {
    return getSavedData().find((record) => record.id === id) || null
  }

  const updateSimulation = (id: string, data: SimulationRecord) => {
    const updated = getSavedData().map((record) =>
      record.id === id ? { ...data } : record,
    )

    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated))
  }

  const listSimulations = () => {
    return [...getSavedData()].sort((current, next) => {
      const currentDate = current.createdAt
        ? new Date(current.createdAt).getTime()
        : 0
      const nextDate = next.createdAt ? new Date(next.createdAt).getTime() : 0

      return nextDate - currentDate
    })
  }

  const deleteSimulation = (id: string) => {
    const updated = getSavedData().filter((record) => record.id !== id)
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated))
  }

  return {
    saveFormData,
    getFormData,
    updateSimulation,
    listSimulations,
    deleteSimulation,
  }
}
