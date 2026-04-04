export interface City {
  id: string
  name: string
  lat: number
  lng: number
  region: string
  population: number
  nationalRank: number
}

export async function loadCities(): Promise<City[]> {
  const res = await fetch("/cities.json")
  if (!res.ok) throw new Error("Failed to load cities.json")
  const raw = (await res.json()) as Omit<City, "nationalRank">[]
  const sorted = [...raw].sort((a, b) => b.population - a.population)
  return sorted.map((city, index) => ({ ...city, nationalRank: index + 1 }))
}

export function formatPopulation(population: number): string {
  if (population >= 1_000_000) return `${(population / 1_000_000).toFixed(1)}M`
  if (population >= 1_000) return `${String(Math.round(population / 1_000))}k`
  return population.toString()
}

export function formatOrdinal(n: number): string {
  const v = n % 100
  if (v >= 11 && v <= 13) return `${String(n)}th`
  switch (v % 10) {
    case 1: return `${String(n)}st`
    case 2: return `${String(n)}nd`
    case 3: return `${String(n)}rd`
    default: return `${String(n)}th`
  }
}
