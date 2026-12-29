import { useState } from 'react'
import { profile } from '../data/portfolio'

/** GitHub profile picture, with initials when it can't load */
export default function Avatar({ className = '' }: { className?: string }) {
  const [failed, setFailed] = useState(false)
  return (
    <span
      aria-hidden="true"
      className={`@container grid shrink-0 place-items-center overflow-hidden rounded-full bg-linear-to-br from-[#ff9d5c] via-[#d6447f] to-[#4a35c9] font-semibold text-white ${className}`}
    >
      {failed ? (
        <span className="text-[38cqw] leading-none">{profile.initials}</span>
      ) : (
        <img src={`${profile.github}.png?size=240`} alt="" onError={() => setFailed(true)} className="size-full object-cover" />
      )}
    </span>
  )
}
