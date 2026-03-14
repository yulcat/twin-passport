import { useState } from 'react'
import { MILESTONES } from '../data/milestones'
import { Stamp } from './Stamp'
import { StampModal } from './StampModal'
import type { BabyKey, Milestone, StampRecord } from '../types'

interface Props {
  baby: BabyKey
  babyName: string
  stamps: Record<number, StampRecord>
  isPast: (day: number) => boolean
  milestoneDate: (day: number) => string | null
  onSetStamp: (day: number, updates: Partial<StampRecord>) => void
}

export function PassportBook({ baby, babyName, stamps, isPast, milestoneDate, onSetStamp }: Props) {
  const [activeMs, setActiveMs] = useState<Milestone | null>(null)
  const [view, setView] = useState<'stamps' | 'timeline'>('stamps')

  const achievedCount = MILESTONES.filter(m => stamps[m.day]?.achieved).length

  return (
    <div className="flex flex-col gap-4">
      {/* Passport header bar */}
      <div className="rounded-2xl overflow-hidden shadow-lg" style={{ background: '#1a2744' }}>
        {/* Passport cover design */}
        <div className="px-6 py-5 flex items-center justify-between">
          <div>
            <p className="text-xs tracking-widest opacity-60" style={{ color: '#c8d8ff', fontFamily: 'serif' }}>
              REPUBLIC OF TWINS
            </p>
            <h2 className="text-2xl font-bold mt-0.5" style={{ color: '#e8d8a0', fontFamily: 'serif' }}>
              {babyName}의 여권
            </h2>
            <p className="text-xs mt-1 opacity-70" style={{ color: '#c8d8ff' }}>
              PASSPORT DES JUMEAUX
            </p>
          </div>
          <div className="text-right">
            <div className="text-5xl" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.4))' }}>
              {baby === 'a' ? '🌙' : '⭐'}
            </div>
            <p className="text-xs mt-1 opacity-60" style={{ color: '#c8d8ff' }}>
              {achievedCount}/{MILESTONES.length} 스탬프
            </p>
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ background: '#0d1a33', padding: '0 24px 16px' }}>
          <div className="rounded-full overflow-hidden" style={{ background: '#2a3d6b', height: 6 }}>
            <div className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${(achievedCount / MILESTONES.length) * 100}%`,
                background: 'linear-gradient(90deg, #4a90d9, #e8d8a0)',
              }} />
          </div>
          <p className="text-right text-xs mt-1 opacity-50" style={{ color: '#c8d8ff' }}>
            {Math.round((achievedCount / MILESTONES.length) * 100)}% 완료
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex border-t" style={{ borderColor: '#2a3d6b' }}>
          {(['stamps', 'timeline'] as const).map(v => (
            <button key={v}
              onClick={() => setView(v)}
              className="flex-1 py-2.5 text-sm font-medium transition"
              style={{
                color: view === v ? '#e8d8a0' : '#6a80b0',
                borderBottom: view === v ? '2px solid #e8d8a0' : '2px solid transparent',
                background: 'transparent',
              }}>
              {v === 'stamps' ? '🗂️ 스탬프' : '📋 타임라인'}
            </button>
          ))}
        </div>
      </div>

      {/* Stamps grid */}
      {view === 'stamps' && (
        <div className="rounded-2xl p-5 shadow-inner"
          style={{ background: '#f5f0e8', border: '1px solid #d8ccbc' }}>
          {/* Passport page watermark */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.04]"
              style={{ fontSize: 120, fontFamily: 'serif', color: '#1a2744' }}>
              {baby === 'a' ? 'A' : 'B'}
            </div>
            <div className="grid gap-4 relative z-10"
              style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))' }}>
              {MILESTONES.map(m => (
                <div key={m.day} className="flex justify-center">
                  <Stamp
                    milestone={m}
                    stamp={stamps[m.day]}
                    isPast={isPast(m.day)}
                    onClick={() => setActiveMs(m)}
                  />
                </div>
              ))}
            </div>
          </div>
          {/* Passport page lines decoration */}
          <div className="mt-4 space-y-2 opacity-20">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-px" style={{ background: '#8a7a62' }} />
            ))}
          </div>
        </div>
      )}

      {/* Timeline view */}
      {view === 'timeline' && (
        <div className="rounded-2xl overflow-hidden shadow"
          style={{ background: '#f5f0e8', border: '1px solid #d8ccbc' }}>
          <div className="divide-y" style={{ borderColor: '#e8e0d0' }}>
            {MILESTONES.map(m => {
              const stamp = stamps[m.day]
              const achieved = stamp?.achieved
              const past = isPast(m.day)
              const mDate = milestoneDate(m.day)
              return (
                <button key={m.day}
                  onClick={() => setActiveMs(m)}
                  className="w-full flex items-start gap-4 px-5 py-4 text-left transition hover:bg-amber-50/60">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg"
                    style={{
                      background: achieved ? '#1a2744' : past ? '#d8d0c0' : '#e8e0d0',
                    }}>
                    {achieved ? '✅' : past ? m.emoji : '⬜'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-sm"
                        style={{ color: achieved ? '#1a2744' : past ? '#6b5c44' : '#9b8a72' }}>
                        {m.title}
                      </p>
                      <span className="text-xs px-1.5 py-0.5 rounded font-mono"
                        style={{ background: '#1a274420', color: '#1a2744' }}>
                        D+{m.day}
                      </span>
                    </div>
                    <p className="text-xs mt-0.5 text-gray-500">
                      {mDate ? `기준일: ${mDate.replace(/-/g, '/')}` : ''}
                      {achieved && stamp?.achievedDate ? ` · 달성: ${stamp.achievedDate.replace(/-/g, '/')}` : ''}
                    </p>
                    {stamp?.memo && (
                      <p className="text-xs text-gray-600 mt-1 italic line-clamp-2">"{stamp.memo}"</p>
                    )}
                  </div>
                  {stamp?.photo && (
                    <img src={stamp.photo} alt="" className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Stamp modal */}
      {activeMs && (
        <StampModal
          milestone={activeMs}
          stamp={stamps[activeMs.day]}
          milestoneDate={milestoneDate(activeMs.day)}
          babyName={babyName}
          onSave={updates => onSetStamp(activeMs.day, updates)}
          onClose={() => setActiveMs(null)}
        />
      )}
    </div>
  )
}
