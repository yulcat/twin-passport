import { useState } from 'react'
import { PassportBook } from './components/PassportBook'
import { SettingsPanel } from './components/SettingsPanel'
import { usePassport } from './hooks/usePassport'
import type { BabyKey } from './types'

const BABY_NAMES: Record<BabyKey, string> = {
  a: '아둥이',
  b: '바둥이',
}

export default function App() {
  const { data, setStamp, setBirthDate, milestoneDate, isPast } = usePassport()
  const [activeBaby, setActiveBaby] = useState<BabyKey>('a')
  const [showSettings, setShowSettings] = useState(false)

  return (
    <div className="min-h-screen" style={{ background: '#f0ead8' }}>
      {/* Top nav */}
      <header style={{ background: '#1a2744', borderBottom: '1px solid #2a3d6b' }}
        className="sticky top-0 z-40">
        <div className="max-w-lg mx-auto flex items-center justify-between px-4 py-3">
          <div>
            <h1 className="text-lg font-bold" style={{ color: '#e8d8a0', fontFamily: 'serif' }}>
              🛂 둥이들 성장 여권
            </h1>
            <p className="text-[10px] tracking-widest opacity-50" style={{ color: '#c8d8ff' }}>
              TWIN GROWTH PASSPORT
            </p>
          </div>
          <div className="flex items-center gap-2">
            {/* Baby selector */}
            <div className="flex rounded-xl overflow-hidden" style={{ border: '1px solid #2a4d88' }}>
              {(['a', 'b'] as BabyKey[]).map(b => (
                <button key={b}
                  onClick={() => setActiveBaby(b)}
                  className="px-3.5 py-1.5 text-sm font-semibold transition"
                  style={{
                    background: activeBaby === b ? '#2a4d88' : 'transparent',
                    color: activeBaby === b ? '#e8d8a0' : '#6a80b0',
                  }}>
                  {BABY_NAMES[b]}
                </button>
              ))}
            </div>
            <button onClick={() => setShowSettings(true)}
              className="w-8 h-8 flex items-center justify-center rounded-lg transition hover:opacity-70"
              style={{ background: '#2a3d6b', color: '#c8d8ff' }}>
              ⚙️
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-lg mx-auto px-4 py-6">
        <PassportBook
          key={activeBaby}
          baby={activeBaby}
          babyName={BABY_NAMES[activeBaby]}
          stamps={data.babies[activeBaby].stamps}
          isPast={isPast}
          milestoneDate={milestoneDate}
          onSetStamp={(day, updates) => setStamp(activeBaby, day, updates)}
        />
      </main>

      {/* Settings modal */}
      {showSettings && (
        <SettingsPanel
          birthDate={data.birthDate}
          onSave={setBirthDate}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  )
}
