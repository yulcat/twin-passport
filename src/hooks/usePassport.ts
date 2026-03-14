import { useState, useCallback } from 'react'
import type { PassportData, BabyKey, StampRecord } from '../types'

const STORAGE_KEY = 'twin-passport-v1'
const DEFAULT_BIRTH = '2026-04-09'

function defaultBabyData() {
  return { stamps: {} as Record<number, StampRecord> }
}

function load(): PassportData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw) as PassportData
  } catch {}
  return {
    version: 1,
    birthDate: DEFAULT_BIRTH,
    babies: { a: defaultBabyData(), b: defaultBabyData() },
  }
}

function save(data: PassportData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function usePassport() {
  const [data, setData] = useState<PassportData>(load)

  const setStamp = useCallback((
    baby: BabyKey,
    day: number,
    updates: Partial<StampRecord>,
  ) => {
    setData(prev => {
      const next: PassportData = {
        ...prev,
        babies: {
          ...prev.babies,
          [baby]: {
            ...prev.babies[baby],
            stamps: {
              ...prev.babies[baby].stamps,
              [day]: {
                ...{ achieved: false },
                ...prev.babies[baby].stamps[day],
                ...updates,
              },
            },
          },
        },
      }
      save(next)
      return next
    })
  }, [])

  const setBirthDate = useCallback((date: string) => {
    setData(prev => {
      const next = { ...prev, birthDate: date }
      save(next)
      return next
    })
  }, [])

  // Returns ISO date string for milestone day
  const milestoneDate = useCallback((day: number) => {
    if (!data.birthDate) return null
    const d = new Date(data.birthDate)
    d.setDate(d.getDate() + day - 1)
    return d.toISOString().split('T')[0]
  }, [data.birthDate])

  // Has the milestone date passed?
  const isPast = useCallback((day: number) => {
    const md = milestoneDate(day)
    if (!md) return false
    return md <= new Date().toISOString().split('T')[0]
  }, [milestoneDate])

  return { data, setStamp, setBirthDate, milestoneDate, isPast }
}
