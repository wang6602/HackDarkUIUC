'use client'

import { useState } from 'react'
import { MessageSquare, ThumbsUp, ThumbsDown } from 'lucide-react'

export function AIChatPanel() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<{ role: string; text: string }[]>([])
  const [input, setInput] = useState('')

  const handleSend = async () => {
    if (!input) return
    setMessages((prev) => [...prev, { role: 'user', text: input }])

    // Rule-based mock LLM handling required by spec
    let reply = 'I can help with industrial machinery inquiries.'

    if (input.toLowerCase().includes('theme to dark')) {
      document.documentElement.classList.add('dark')
      reply = 'Changed theme to dark mode.'
    } else if (input.toLowerCase().includes('compare')) {
      reply =
        'Comparing X1 Excavator and D9 Dozer: \nX1: 400 HP, 3.5m3 capacity\nD9: 450 HP, 15m3 capacity.'
    } else if (input.toLowerCase().includes('checklist')) {
      reply =
        'Generated heavy usage checklist for urn:oem:product:dozer-d9:\n1. Check hydraulic fluid (daily)\n2. Inspect tracks (weekly)'
    }

    setMessages((prev) => [...prev, { role: 'agent', text: reply }])
    setInput('')
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={() => setOpen(!open)}
        className="bg-primary text-black p-4 rounded-full shadow-lg"
      >
        <MessageSquare />
      </button>

      {open && (
        <div className="absolute bottom-16 right-0 w-80 bg-surface border border-white/10 rounded-xl shadow-2xl flex flex-col overflow-hidden">
          <div className="p-4 border-b border-white/10 font-bold bg-background text-primary">
            AI Assistant
          </div>
          <div className="p-4 h-64 overflow-y-auto flex flex-col gap-3 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`p-2 rounded max-w-[85%] ${
                  m.role === 'user'
                    ? 'bg-primary/20 self-end text-right'
                    : 'bg-white/5 self-start'
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>
          <div className="p-2 border-t border-white/10 flex">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 bg-transparent px-2 text-sm outline-none"
              placeholder="Ask about products..."
            />
            <div className="flex gap-1">
              <button className="p-1 hover:text-green-400">
                <ThumbsUp size={16} />
              </button>
              <button className="p-1 hover:text-red-400">
                <ThumbsDown size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
