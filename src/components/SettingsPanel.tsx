import { useState } from 'react'

interface Props {
  birthDate: string
  onSave: (date: string) => void
  onClose: () => void
}

export function SettingsPanel({ birthDate, onSave, onClose }: Props) {
  const [date, setDate] = useState(birthDate)

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.75)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl"
        style={{ background: '#f5f0e8' }}>
        <div className="px-6 pt-6 pb-4">
          <h3 className="text-lg font-bold text-gray-800" style={{ fontFamily: 'serif' }}>
            ⚙️ 설정
          </h3>
        </div>
        <div className="px-6 pb-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              둥이들 출생일
            </label>
            <input type="date" value={date}
              onChange={e => setDate(e.target.value)}
              className="w-full border rounded-xl px-3 py-2 text-gray-800"
              style={{ borderColor: '#d0c8b8', background: '#faf8f3' }} />
            <p className="text-xs text-gray-400 mt-1">
              기본값: 2026-04-09 (예정일 기준)
            </p>
          </div>
          <div className="flex gap-2">
            <button onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border font-medium text-gray-600 transition hover:bg-gray-100"
              style={{ borderColor: '#d0c8b8' }}>
              취소
            </button>
            <button onClick={() => { onSave(date); onClose() }}
              className="flex-1 py-2.5 rounded-xl font-bold text-white transition hover:opacity-90"
              style={{ background: '#1a2744' }}>
              저장
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
