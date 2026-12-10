import { Bot } from 'lucide-react'

export default function AccentDots({ centered = false }) {
  return (
    <div className={`flex items-center gap-2.5 mb-4 ${centered ? 'justify-center' : ''}`}>
      <span className="brand-gradient-bg w-7 h-7 rounded-lg flex items-center justify-center text-white shadow-sm">
        <Bot size={15} className="animate-bounce" />
      </span>
      <span className="h-1 w-12 rounded-full bg-[var(--accent)]" />
    </div>
  )
}
