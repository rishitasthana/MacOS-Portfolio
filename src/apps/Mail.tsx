import { useState } from 'react'
import { Check, CircleCheck, Copy, Send } from 'lucide-react'
import { Bar } from './Shell'
import { profile } from '../data/portfolio'
import { play } from '../sound'

const EMPTY = { name: '', email: '', subject: '', message: '' }
type Status = 'writing' | 'sending' | 'sent' | 'failed'

export default function Mail() {
  const [form, setForm] = useState(EMPTY)
  const [trap, setTrap] = useState('')
  const [status, setStatus] = useState<Status>('writing')
  const [copied, setCopied] = useState(false)
  const direct = !!profile.contactEndpoint

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(form.message)}`
  const set = (key: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

  const send = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!direct) {
      window.location.href = mailto
      return
    }
    // Only bots fill in the hidden field
    if (trap) return setStatus('sent')
    setStatus('sending')
    try {
      const res = await fetch(profile.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...form, _subject: `Portfolio: ${form.subject}`, _template: 'table' }),
        signal: AbortSignal.timeout(15_000),
      })
      const answer = await res.json()
      // The service answers 200 even when it did not deliver, so check what it says
      if (!res.ok || String(answer.success) !== 'true') throw new Error(answer.message)
      setStatus('sent')
      setForm(EMPTY)
      play('sent')
    } catch {
      setStatus('failed')
    }
  }

  const copy = () =>
    navigator.clipboard.writeText(profile.email).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    })

  if (status === 'sent')
    return (
      <div className="flex h-full flex-col items-center justify-center bg-win p-8 text-center" role="status">
        <CircleCheck size={56} strokeWidth={1.5} className="text-[#1f9d55]" />
        <h2 className="mt-4 text-2xl font-bold tracking-tight">Message sent</h2>
        <p className="mt-1 text-dim">Thanks for writing. {profile.firstName} will reply by email.</p>
        <button onClick={() => setStatus('writing')} className="mt-6 rounded-full bg-card px-5 py-2 font-semibold hover:bg-hover">Write another</button>
      </div>
    )

  const row = 'flex items-center gap-2 border-b border-line px-5 py-2.5'
  const input = 'w-full min-w-0 bg-transparent outline-none phone:text-base'
  return (
    <form onSubmit={send} className="flex h-full flex-col">
      <Bar title="New Message">
        <button disabled={status === 'sending'} className="flex shrink-0 items-center gap-2 rounded-full bg-accent px-4 py-1.5 font-semibold text-white disabled:opacity-60">
          <Send size={15} /> {status === 'sending' ? 'Sending…' : direct ? 'Send' : 'Open in email'}
        </button>
      </Bar>
      <div className="flex min-h-0 flex-1 flex-col border-t border-line bg-win">
        <div className={row}>
          <span className="text-dim">To</span>
          <span className="min-w-0 truncate">{profile.email}</span>
          <button type="button" onClick={copy} className="ml-auto flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 text-[13px] text-link hover:bg-hover">
            {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Copied' : 'Copy address'}
          </button>
        </div>
        {direct && (
          <>
            <label className={row}>
              <span className="shrink-0 text-dim">Your name</span>
              <input required maxLength={100} autoComplete="name" value={form.name} onChange={set('name')} className={input} />
            </label>
            <label className={row}>
              <span className="shrink-0 text-dim">Your email</span>
              <input required type="email" maxLength={200} autoComplete="email" value={form.email} onChange={set('email')} className={input} />
            </label>
            <input value={trap} onChange={(e) => setTrap(e.target.value)} name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
          </>
        )}
        <label className={row}>
          <span className="text-dim">Subject</span>
          <input required maxLength={150} value={form.subject} onChange={set('subject')} className={input} />
        </label>
        <textarea
          required
          maxLength={5000}
          aria-label="Message"
          placeholder={`Write to ${profile.firstName}`}
          value={form.message}
          onChange={set('message')}
          className="min-h-24 flex-1 resize-none bg-transparent p-5 text-base leading-relaxed outline-none placeholder:text-dim"
        />
        {status === 'failed' ? (
          <p role="alert" className="mx-4 mb-4 rounded-xl bg-[#d92d20]/12 px-4 py-3">
            That didn’t send, but your message is still here. <a href={mailto} className="font-semibold text-link underline">Send it from your email app</a> or try again.
          </p>
        ) : (
          <p className="px-5 pb-3 text-[13px] text-dim">
            {direct ? 'Delivered by FormSubmit. Your email is used only for the reply.' : 'Opens in your own email app to send.'}
          </p>
        )}
      </div>
    </form>
  )
}
