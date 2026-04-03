const STORAGE_KEY = "geo-trainer:scores"

type ScoreData = Record<string, { wrongCount: number } | undefined>;

function read(): ScoreData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as ScoreData) : {}
  } catch {
    return {}
  }
}

function write(data: ScoreData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function getWrongCount(cityId: string): number {
  return read()[cityId]?.wrongCount ?? 0
}

export function incrementWrongCount(cityId: string): void {
  const data = read()
  data[cityId] = { wrongCount: (data[cityId]?.wrongCount ?? 0) + 1 }
  write(data)
}

export function getAllScores(): ScoreData {
  return read()
}
