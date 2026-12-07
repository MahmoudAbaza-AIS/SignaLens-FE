import { useState } from 'react'
import type { FormEvent } from 'react'
import { initialMessages, suggestions } from '../mockData'
import type { ChatMessage } from '../mockData'
import LineChart from './LineChart'

export default function ChatPanel() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages)
  const [input, setInput] = useState('')

  function sendMessage(text: string) {
    const clean = text.trim()
    if (!clean) return // validation: ignore empty messages

    const userMessage: ChatMessage = { id: Date.now(), role: 'user', text: clean }
    const fakeReply: ChatMessage = {
      id: Date.now() + 1,
      role: 'assistant',
      text: 'This is a demo reply. The real answer will come from the AI backend.',
    }
    // Build a NEW array (React needs a new array to notice the change)
    setMessages([...messages, userMessage, fakeReply])
    setInput('')
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault() // stop the browser from reloading the page
    sendMessage(input)
  }

  return (
    <aside className="chat">
      <header className="chat__header">
        <h2>AI Chat</h2>
        <div className="chat__actions">
          <select className="btn" defaultValue="pump3">
            <option value="pump3">Session: Pump 3</option>
          </select>
          <button className="btn">+ New</button>
        </div>
      </header>

      <div className="chat__messages">
        {messages.map((m) => (
          <div key={m.id} className={`bubble bubble--${m.role}`}>
            <p>{m.text}</p>
            {m.chart && (
              <>
                <div className="bubble__chart">
                  <LineChart data={m.chart} height={110} />
                </div>
                <div className="bubble__buttons">
                  <button className="btn">Pin to dashboard</button>
                  <button className="btn">View SQL</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      <div className="chat__suggestions">
        {suggestions.map((s) => (
          <button key={s} className="btn" onClick={() => sendMessage(s)}>
            {s}
          </button>
        ))}
      </div>

      <form className="chat__form" onSubmit={handleSubmit}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about your plant data..."
        />
        <button type="submit" className="chat__send" aria-label="Send">➤</button>
      </form>
    </aside>
  )
}