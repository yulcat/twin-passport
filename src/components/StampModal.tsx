import { useState, useRef } from 'react'
import type { Milestone, StampRecord } from '../types'
import { STAMP_COLORS } from '../data/milestones'

interface Props {
  milestone: Milestone
  stamp?: StampRecord
  milestoneDate?: string | null
  babyName: string
  onSave: (updates: Partial<StampRecord>) => void
  onClose: () => void
}

export function StampModal({ milestone, stamp, milestoneDate, babyName, onSave, onClose }: Props) {
  const [memo, setMemo] = useState(stamp?.memo ?? '')
  const [photo, setPhoto] = useState(stamp?.photo)
  const [achieved, setAchieved] = useState(stamp?.achieved ?? false)
  const [achievedDate, setAchievedDate] = useState(
    stamp?.achievedDate ?? new Date().toISOString().split('T')[0]
  )
  const fileRef = useRef<HTMLInputElement>(null)
  const colors = STAMP_COLORS[milestone.stampColor]

  function handlePhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setPhoto(reader.result as string)
    reader.readAsDataURL(file)
  }

  function handleSave() {
    onSave({ achieved, achievedDate: achieved ? achievedDate : undefined, memo, photo })
    onClose()
  }

  function toggleAchieved() {
    setAchieved(v => !v)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.75)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl"
        style={{ background: '#f5f0e8', maxHeight: '90vh', overflowY: 'auto' }}>
        
        {/* Header with stamp color */}
        <div className="p-6 text-center relative" style={{ background: colors.bg }}>
          <div className="text-5xl mb-2">{milestone.emoji}</div>
          <h2 className="text-xl font-bold" style={{ color: colors.text, fontFamily: 'serif' }}>
            {milestone.title}
          </h2>
          <p className="text-sm mt-1 opacity-80" style={{ color: colors.text }}>
            D+{milestone.day} · {babyName}
          </p>
          {milestoneDate && (
            <p className="text-xs mt-1 opacity-60" style={{ color: colors.text }}>
              {milestoneDate.replace(/-/g, '/')} 기준일
            </p>
          )}
          <button onClick={onClose}
            className="absolute top-3 right-3 text-2xl opacity-60 hover:opacity-100 transition"
            style={{ color: colors.text }}>✕</button>
        </div>

        <div className="p-5 space-y-5">
          {/* Description */}
          <p className="text-gray-700 text-sm leading-relaxed text-center italic">
            "{milestone.desc}"
          </p>

          {/* Achieved toggle */}
          <div className="flex items-center justify-between p-4 rounded-xl border-2"
            style={{ borderColor: achieved ? colors.border : '#e0d8c8', background: achieved ? `${colors.bg}22` : '#faf8f3' }}>
            <div>
              <p className="font-semibold text-gray-800">스탬프 찍기</p>
              <p className="text-xs text-gray-500">{achieved ? '이정표 달성! 🎉' : '아직 달성 전'}</p>
            </div>
            <button onClick={toggleAchieved}
              className="w-14 h-7 rounded-full transition-all relative"
              style={{ background: achieved ? colors.border : '#d0c8b8' }}>
              <span className="absolute top-0.5 transition-all w-6 h-6 bg-white rounded-full shadow"
                style={{ left: achieved ? '30px' : '2px' }} />
            </button>
          </div>

          {/* Achieved date */}
          {achieved && (
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">달성 날짜</label>
              <input type="date" value={achievedDate}
                onChange={e => setAchievedDate(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-gray-800 text-sm"
                style={{ borderColor: '#d0c8b8', background: '#faf8f3' }} />
            </div>
          )}

          {/* Photo */}
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-2">사진</label>
            {photo ? (
              <div className="relative">
                <img src={photo} alt="milestone" className="w-full rounded-xl object-cover max-h-48" />
                <button onClick={() => setPhoto(undefined)}
                  className="absolute top-2 right-2 bg-black/50 text-white rounded-full w-6 h-6 text-xs flex items-center justify-center">✕</button>
              </div>
            ) : (
              <button onClick={() => fileRef.current?.click()}
                className="w-full border-2 border-dashed rounded-xl py-8 flex flex-col items-center gap-2 transition hover:opacity-70"
                style={{ borderColor: '#c8b898', background: '#faf5ec' }}>
                <span className="text-3xl">📷</span>
                <span className="text-sm text-gray-500">사진 추가</span>
              </button>
            )}
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handlePhoto} />
          </div>

          {/* Memo */}
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">메모</label>
            <textarea value={memo} onChange={e => setMemo(e.target.value)}
              rows={3} placeholder="이 날의 기억을 적어두세요..."
              className="w-full border rounded-xl px-3 py-2 text-sm text-gray-800 resize-none"
              style={{ borderColor: '#d0c8b8', background: '#faf8f3' }} />
          </div>

          {/* Save button */}
          <button onClick={handleSave}
            className="w-full py-3 rounded-xl font-bold text-white transition hover:opacity-90 active:scale-95"
            style={{ background: colors.bg }}>
            저장
          </button>
        </div>
      </div>
    </div>
  )
}
