
import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

export default function CopyButton({ text }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)

      window.setTimeout(() => setCopied(false), 1800)
    } catch (error) {
      console.error('Unable to copy code:', error)
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-xs text-slate-300 transition hover:bg-slate-800 hover:text-white"
      aria-label="Copy code"
    >
      {copied ? (
        <>
          <Check size={14} />
          Copied
        </>
      ) : (
        <>
          <Copy size={14} />
          Copy
        </>
      )}
    </button>
  )
}
