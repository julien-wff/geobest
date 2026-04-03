export interface City {
  id: string
  name: string
  lat: number
  lng: number
  region: string
  population: number
}

export async function loadCities(): Promise<City[]> {
  const res = await fetch("/cities.json")
  if (!res.ok) throw new Error("Failed to load cities.json")
  return res.json() as Promise<City[]>
}

export function formatPopulation(population: number): string {
  if (population >= 1_000_000) return `${(population / 1_000_000).toFixed(1)}M`
  if (population >= 1_000) return `${String(Math.round(population / 1_000))}k`
  return population.toString()
}
