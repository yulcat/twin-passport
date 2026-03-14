import { useEffect, useState } from 'react'
import type { Milestone, StampRecord } from '../types'
import { STAMP_COLORS } from '../data/milestones'

interface Props {
  milestone: Milestone
  stamp?: StampRecord
  isPast: boolean
  onClick: () => void
  animateOnMount?: boolean
}

export function Stamp({ milestone, stamp, isPast, onClick, animateOnMount }: Props) {
  const [animating, setAnimating] = useState(false)
  const colors = STAMP_COLORS[milestone.stampColor]
  const achieved = stamp?.achieved ?? false

  useEffect(() => {
    if (animateOnMount && achieved) {
      setAnimating(true)
      const t = setTimeout(() => setAnimating(false), 700)
      return () => clearTimeout(t)
    }
  }, [animateOnMount, achieved])

  const handleClick = () => {
    if (!animating) onClick()
  }

  // Shape clip paths
  const shapeStyle: React.CSSProperties = milestone.stampShape === 'hexagon'
    ? { clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }
    : milestone.stampShape === 'diamond'
    ? { clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }
    : { borderRadius: '50%' }

  return (
    <button
      onClick={handleClick}
      className="relative flex flex-col items-center gap-1.5 group focus:outline-none"
      title={`${milestone.title} (D+${milestone.day})`}
    >
      {/* Stamp circle */}
      <div
        className="transition-all"
        style={{
          width: 72, height: 72,
          ...shapeStyle,
          background: achieved ? colors.bg : isPast ? '#e8e0d0' : '#f0e8d8',
          border: `3px solid ${achieved ? colors.border : isPast ? '#c8bca8' : '#d8ccbc'}`,
          boxShadow: achieved
            ? `0 0 12px ${colors.glow}, inset 0 0 8px ${colors.ink}44`
            : 'none',
          transform: animating ? 'scale(1.15) rotate(-8deg)' : 'scale(1) rotate(0deg)',
          transition: animating ? 'transform 0.15s ease-out' : 'all 0.3s ease',
          opacity: isPast || achieved ? 1 : 0.55,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Ink texture overlay (achieved) */}
        {achieved && (
          <div style={{
            position: 'absolute', inset: 0,
            background: `radial-gradient(circle at 40% 40%, ${colors.border}33, transparent 60%)`,
          }} />
        )}

        {/* Stamp ink animation */}
        {animating && (
          <div className="stamp-ink" style={{
            position: 'absolute', inset: 0,
            borderRadius: 'inherit',
            animation: 'stampInk 0.5s ease-out forwards',
          }} />
        )}

        {/* Content */}
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center gap-0.5 px-1">
          <span style={{ fontSize: achieved ? 22 : 18, filter: achieved ? 'none' : 'grayscale(0.8)' }}>
            {milestone.emoji}
          </span>
          {achieved && (
            <span className="text-center font-bold leading-tight"
              style={{ fontSize: 8, color: colors.text, letterSpacing: '0.04em' }}>
              {milestone.shortTitle.toUpperCase()}
            </span>
          )}
        </div>

        {/* Stamp border ring (achieved) */}
        {achieved && (
          <div style={{
            position: 'absolute', inset: 4,
            ...shapeStyle,
            border: `1.5px dashed ${colors.border}66`,
            pointerEvents: 'none',
          }} />
        )}
      </div>

      {/* Label below */}
      <div className="text-center leading-tight" style={{ maxWidth: 80 }}>
        <p className="text-xs font-semibold truncate"
          style={{ color: achieved ? '#2a1a0a' : isPast ? '#6b5c44' : '#9b8a72' }}>
          D+{milestone.day}
        </p>
        {stamp?.achievedDate && (
          <p className="text-[9px]" style={{ color: '#9b8a72' }}>
            {stamp.achievedDate.slice(5).replace('-', '/')}
          </p>
        )}
      </div>

      {/* Hover indicator */}
      <div className="absolute -inset-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ background: '#00000008', border: '1px solid #c8b89866' }} />
    </button>
  )
}
