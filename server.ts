import { GoogleGenAI, Type } from '@google/genai'
import express from 'express'
import path from 'path'
import { createServer as createViteServer } from 'vite'

async function startServer() {
  const app = express()
  const PORT = 3000

  app.use(express.json())

  // Server-side Gemini initialization
  const getAi = () => {
    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not configured on the server.')
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  }

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' })
  })

  app.post('/api/insight', async (req, res) => {
    try {
      const { prompt } = req.body
      if (!prompt) {
        return res.status(400).json({ error: 'Prompt is required' })
      }

      const ai = getAi()

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              feasibility: {
                type: Type.OBJECT,
                properties: {
                  status: {
                    type: Type.STRING,
                    enum: ['viable', 'needs_adjustment', 'unfeasible'],
                  },
                  content: { type: Type.STRING },
                },
                required: ['status', 'content'],
              },
              diagnosis: {
                type: Type.OBJECT,
                properties: {
                  content: { type: Type.STRING },
                },
                required: ['content'],
              },
              suggestions: {
                type: Type.OBJECT,
                properties: {
                  items: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                },
                required: ['items'],
              },
              extraIncome: {
                type: Type.OBJECT,
                properties: {
                  items: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                },
                required: ['items'],
              },
              investment: {
                type: Type.OBJECT,
                properties: {
                  items: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                },
                required: ['items'],
              },
              motivation: {
                type: Type.OBJECT,
                properties: {
                  content: { type: Type.STRING },
                },
                required: ['content'],
              },
            },
            required: [
              'feasibility',
              'diagnosis',
              'suggestions',
              'extraIncome',
              'investment',
              'motivation',
            ],
          },
        },
      })

      const text = response.text
      if (!text) {
        throw new Error(
          'O Gemini não retornou conteúdo para gerar o diagnóstico.',
        )
      }

      const data = JSON.parse(text)
      res.json(data)
    } catch (error: unknown) {
      console.error('Error generating insight:', error)
      const message =
        error instanceof Error
          ? error.message
          : 'Erro ao gerar o diagnóstico financeiro.'
      res.status(500).json({
        error: message,
      })
    }
  })

  // Vite middleware in dev or static files in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    })
    app.use(vite.middlewares)
  } else {
    const distPath = path.join(process.cwd(), 'dist')
    app.use(express.static(distPath))
    app.use((_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'))
    })
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`)
  })
}

void startServer()
