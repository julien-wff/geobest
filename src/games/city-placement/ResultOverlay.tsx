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

function VerdictBadge({ result }: { result: GuessResult }) {
  if (result.gaveUp) {
    return (
      <span className="text-sm font-semibold px-3 py-1 rounded-full bg-amber-100 text-amber-700">
        Gave up
      </span>
    )
  }
  return (
    <span
      className={`text-sm font-semibold px-3 py-1 rounded-full ${
        result.correct ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
      }`}
    >
      {result.correct ? "Correct" : "Miss"}
    </span>
  )
}

export default function ResultOverlay({ city, result, onNext }: Props) {
  return (
    <div className="absolute bottom-0 left-0 right-0 z-10 sm:bottom-6 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-full sm:max-w-sm sm:px-4">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl p-5 flex flex-col gap-4">
        {/* City name + verdict */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">{city.region}</p>
            <h2 className="text-2xl font-bold text-gray-900">{city.name}</h2>
          </div>
          <VerdictBadge result={result} />
        </div>

        {/* Stats row */}
        <div className={`grid gap-2 text-center ${result.gaveUp ? "grid-cols-2" : "grid-cols-3"}`}>
          {!result.gaveUp && (
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-lg font-bold text-gray-900">{formatDistance(result.distanceKm)}</p>
              <p className="text-xs text-gray-500 mt-0.5">Distance</p>
            </div>
          )}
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
          className="w-full bg-gray-900 hover:bg-gray-700 text-white font-semibold py-3 rounded-xl transition-colors min-h-[44px]"
        >
          Next city
        </button>
      </div>
    </div>
  )
}
