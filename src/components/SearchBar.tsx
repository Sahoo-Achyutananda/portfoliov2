import { useState, type FormEvent } from 'react'
import { useTypewriter } from '../hooks/useTypewriter'

interface SearchBarProps {
  onAsk: (query: string) => void
}

const EXAMPLE_PROMPTS = [
  'What projects have you built?',
  "What's your tech stack?",
  'Tell me about your work experience.',
  'What awards have you won?',
  'Show me your GitHub stats.',
]

export function SearchBar({ onAsk }: SearchBarProps) {
  const [value, setValue] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const typedPlaceholder = useTypewriter(EXAMPLE_PROMPTS)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!value.trim()) return
    onAsk(value)
    setValue('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex h-14 w-full items-center gap-3 border-2 border-black bg-neutral-400 px-6"
    >
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={isFocused ? '' : `${typedPlaceholder}|`}
        className="flex-1 bg-transparent text-neutral-800 outline-none placeholder:text-neutral-700"
      />
      <button
        type="submit"
        className="shrink-0 border-2 border-black bg-neutral-900 px-4 py-1.5 font-display text-[10px] text-white hover:bg-neutral-700"
      >
        Ask
      </button>
    </form>
  )
}
