const STORAGE_KEY = "geo-trainer:scores"

interface ScoreRecord { score: number }
interface LegacyRecord { wrongCount: number }
type RawRecord = ScoreRecord | LegacyRecord | undefined
type ScoreData = Record<string, ScoreRecord | undefined>

function migrate(record: RawRecord): number {
  if (!record) return 0
  if ("score" in record) return record.score
  return (record).wrongCount * 5
}

function read(): Record<string, RawRecord> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Record<string, RawRecord>) : {}
  } catch {
    return {}
  }
}

function write(data: ScoreData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function getScore(cityId: string): number {
  return migrate(read()[cityId])
}

export function incrementScore(cityId: string, distanceKm: number): void {
  const data = read()
  const current = migrate(data[cityId])
  const updated: ScoreData = {}
  for (const [id, record] of Object.entries(data)) {
    updated[id] = { score: migrate(record) }
  }
  updated[cityId] = { score: current + distanceKm / 20 }
  write(updated)
}

export function resetAllScores(): void {
  localStorage.removeItem(STORAGE_KEY)
}

export function getAllScores(): ScoreData {
  const raw = read()
  const migrated: ScoreData = {}
  for (const [id, record] of Object.entries(raw)) {
    migrated[id] = { score: migrate(record) }
  }
  return migrated
}
