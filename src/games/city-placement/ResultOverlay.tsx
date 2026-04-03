import type { City } from "../../lib/cities"
import { formatPopulation } from "../../lib/cities"
import type { GuessResult } from "./useGameState"

interface Props {
  city: City
  result: GuessResult
  onNext: () => void
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return m > 0 ? `${m}m ${s}s` : `${s}s`
}

function formatDistance(km: number): string {
  if (km < 1) return `${Math.round(km * 1000)} m`
  return `${Math.round(km)} km`
}

export default function ResultOverlay({ city, result, onNext }: Props) {
  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 w-full max-w-sm px-4">
      <div className="bg-white rounded-2xl shadow-2xl p-5 flex flex-col gap-4">
        {/* City name + verdict */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">{city.region}</p>
            <h2 className="text-2xl font-bold text-gray-900">{city.name}</h2>
          </div>
          <span
            className={`text-sm font-semibold px-3 py-1 rounded-full ${
              result.correct
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {result.correct ? "Correct" : "Miss"}
          </span>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="bg-gray-50 rounded-xl p-3">
            <p className="text-lg font-bold text-gray-900">{formatDistance(result.distanceKm)}</p>
            <p className="text-xs text-gray-500 mt-0.5">Distance</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-3">
            <p className="text-lg font-bold text-gray-900">{formatTime(result.elapsedSeconds)}</p>
            <p className="text-xs text-gray-500 mt-0.5">Time</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-3">
            <p className="text-lg font-bold text-gray-900">{formatPopulation(city.population)}</p>
            <p className="text-xs text-gray-500 mt-0.5">Population</p>
          </div>
        </div>

        {/* Next button */}
        <button
          onClick={onNext}
          className="w-full bg-gray-900 hover:bg-gray-700 text-white font-semibold py-3 rounded-xl transition-colors"
        >
          Next city
        </button>
      </div>
    </div>
  )
}
