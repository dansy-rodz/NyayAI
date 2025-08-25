import { useState } from 'react'
import { useAppStore } from '../../store/useAppStore'
import { useSTT, useTTS } from '../../hooks/useSpeech'
import { askGemini } from '../../services/gemini'
import { STRINGS } from '../../i18n'

const LANG_MAP = { en:'en-IN', hi:'hi-IN', mr:'mr-IN', te:'te-IN' }

export default function Chatbot() {
  const { lang, messages, addMessage, clearMessages } = useAppStore()
  const [pending, setPending] = useState(false)
  const { listening, transcript, start, stop, setTranscript } = useSTT({ lang: LANG_MAP[lang] })
  const { speak } = useTTS()
  const t = STRINGS[lang]

  async function send(text) {
    if (!text?.trim()) return
    const history = [...messages, { role: 'user', text }]
    addMessage({ role: 'user', text })
    setPending(true)
    try {
      const sys = `You are an Indian legal rights assistant. Explain clearly in ${lang}. Add relevant Indian legal context. Add a brief disclaimer: "This is informational, not legal advice."`
      const reply = await askGemini(sys + "\n\nUser: " + text, history)
      addMessage({ role: 'assistant', text: reply })
      speak(reply, LANG_MAP[lang])
    } catch (err) {
      addMessage({ role: 'assistant', text: 'Error: ' + err.message })
    } finally {
      setPending(false)
      setTranscript('')
    }
  }

  return (
    <div className="mx-auto rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 backdrop-blur p-3">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-semibold">AI Assistant</h3>
        <button onClick={clearMessages} className="text-xs underline">{t.newChat}</button>
      </div>

      <div className="max-h-72 overflow-y-auto space-y-2 pr-1">
        {messages.map((m, i) => (
          <div key={i}
            className={`px-3 py-2 rounded-xl text-sm whitespace-pre-wrap ${
              m.role === 'user'
                ? 'bg-zinc-100 dark:bg-zinc-800 ml-auto max-w-[85%]'
                : 'bg-zinc-50 dark:bg-zinc-800/60 max-w-[90%]'
            }`}
          >
            {m.text}
          </div>
        ))}
        {pending && <div className="text-xs opacity-70">Thinking…</div>}
      </div>

      <div className="mt-2 flex gap-2 items-center">
        <input
          value={listening ? transcript : undefined}
          onChange={(e) => setTranscript(e.target.value)}
          placeholder={t.searchPlaceholder}
          className="flex-1 px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 outline-none"
        />
        {!listening ? (
          <button
            onClick={start}
            className="px-3 py-2 rounded-xl bg-blue-500 text-white text-sm"
          >
            🎤
          </button>
        ) : (
          <button
            onClick={stop}
            className="px-3 py-2 rounded-xl bg-red-500 text-white text-sm"
          >
            ⏹
          </button>
        )}
        <button
          onClick={() => send(transcript)}
          disabled={pending}
          className="px-3 py-2 rounded-xl bg-green-500 text-white text-sm disabled:opacity-50"
        >
          ➤
        </button>
      </div>
    </div>
  )
}
