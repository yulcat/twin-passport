export type BabyKey = 'a' | 'b'

export interface Milestone {
  day: number
  emoji: string
  title: string
  shortTitle: string
  desc: string
  stampColor: 'navy' | 'crimson' | 'gold' | 'emerald' | 'violet'
  stampShape: 'circle' | 'hexagon' | 'diamond'
}

export interface StampRecord {
  achieved: boolean
  achievedDate?: string   // YYYY-MM-DD
  photo?: string          // base64
  memo?: string
}

export interface BabyData {
  stamps: Record<number, StampRecord>
}

export interface PassportData {
  version: number
  birthDate: string       // YYYY-MM-DD (출생일, 기본값 2026-04-09)
  babies: {
    a: BabyData
    b: BabyData
  }
}
