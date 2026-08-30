export interface InsightData {
  feasibility: {
    status: 'viable' | 'needs_adjustment' | 'unfeasible'
    content: string
  }
  diagnosis: {
    content: string
  }
  suggestions: {
    items: string[]
  }
  extraIncome: {
    items: string[]
  }
  investment: {
    items: string[]
  }
  motivation: {
    content: string
  }
}

export const getInsight = async (prompt: string): Promise<InsightData> => {
  const response = await fetch('/api/insight', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ prompt }),
  })

  if (!response.ok) {
    let detail = ''
    try {
      const errorBody = (await response.json()) as { error?: string }
      detail = errorBody.error ? `: ${errorBody.error}` : ''
    } catch {
      // Mantém a mensagem baseada no status HTTP
    }

    throw new Error(
      `Não foi possível consultar o diagnóstico (HTTP ${response.status})${detail}`,
    )
  }

  return (await response.json()) as InsightData
}
