interface GeminiResponse {
  candidates: {
    content: {
      parts: { text: string }[]
    }
  }[]
}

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

const API_KEY = String(import.meta.env.VITE_GEMINI_API_KEY)
const MODEL_NAME = 'gemini-flash-latest'
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent`

function validateApiKey() {
  const trimmedApiKey = API_KEY.trim()

  if (!trimmedApiKey || trimmedApiKey === 'undefined') {
    throw new Error(
      'Configure a chave VITE_GEMINI_API_KEY no arquivo .env.local e reinicie o servidor.',
    )
  }

  return trimmedApiKey
}

function parseInsightResponse(text?: string) {
  if (!text) {
    throw new Error('A IA nao retornou conteudo para gerar o diagnostico.')
  }

  const json = text
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim()

  return JSON.parse(json) as InsightData
}

const callGeminiAPI = async (prompt: string) => {
  const apiKey = validateApiKey()

  const response = await fetch(GEMINI_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  })

  if (!response.ok) {
    let detail = ''

    try {
      const errorBody = (await response.json()) as {
        error?: { message?: string }
      }
      detail = errorBody.error?.message ? `: ${errorBody.error.message}` : ''
    } catch {
      // Mantém a mensagem baseada no status quando a API não retorna JSON.
    }

    throw new Error(
      `Não foi possível consultar o Gemini (HTTP ${response.status})${detail}`,
    )
  }

  return (await response.json()) as GeminiResponse
}

export const getInsight = async (prompt: string) => {
  const response = await callGeminiAPI(prompt)
  const text = response.candidates?.[0]?.content?.parts?.[0]?.text

  if (!text) {
    throw new Error(
      'O Gemini não retornou um diagnóstico válido. Tente gerar a análise novamente.',
    )
  }

  return parseInsightResponse(text)
}
