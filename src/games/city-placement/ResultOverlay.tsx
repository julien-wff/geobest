import type { City } from "../../lib/cities"
import { formatPopulation, formatOrdinal } from "../../lib/cities"
import type { GuessResult } from "./useGameState"

interface Props {
  city: City
  result: GuessResult
  onNext: () => void
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return m > 0 ? `${String(m)}m ${String(s)}s` : `${String(s)}s`
}

function formatDistance(km: number): string {
  if (km < 1) return `${String(Math.round(km * 1000))} m`
  return `${String(Math.round(km))} km`
}

function VerdictBadge({ result }: { result: GuessResult }) {
  if (result.gaveUp) {
    return (
      <span className="
        rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-700
      ">
        Gave up
      </span>
    )
  }
  return (
    <span
      className={`
        rounded-full px-3 py-1 text-sm font-semibold
        ${
        result.correct ? "bg-green-100 text-green-700" : `
          bg-red-100 text-red-700
        `
      }
      `}
    >
      {result.correct ? "Correct" : "Miss"}
    </span>
  )
}

export default function ResultOverlay({ city, result, onNext }: Props) {
  return (
    <div className="
      absolute inset-x-0 bottom-0 z-10
      sm:right-auto sm:bottom-6 sm:left-1/2 sm:w-full sm:max-w-sm
      sm:-translate-x-1/2 sm:px-4
    ">
      <div className="
        flex flex-col gap-4 rounded-t-2xl bg-white p-5 shadow-2xl
        sm:rounded-2xl
      ">
        {/* City name + verdict */}
        <div className="flex items-center justify-between">
          <div>
            <p className="
              text-xs font-medium tracking-wide text-gray-400 uppercase
            ">{city.region}</p>
            <h2 className="text-2xl font-bold text-gray-900">{city.name}</h2>
          </div>
          <VerdictBadge result={result} />
        </div>

        {/* Stats row */}
        <div className={`
          grid gap-2 text-center
          ${result.gaveUp ? "grid-cols-2" : `grid-cols-3`}
        `}>
          {!result.gaveUp && (
            <div className="rounded-xl bg-gray-50 p-3">
              <p className="text-lg font-bold text-gray-900">{formatDistance(result.distanceKm)}</p>
              <p className="mt-0.5 text-xs text-gray-500">Distance</p>
            </div>
          )}
          <div className="rounded-xl bg-gray-50 p-3">
            <p className="text-lg font-bold text-gray-900">{formatTime(result.elapsedSeconds)}</p>
            <p className="mt-0.5 text-xs text-gray-500">Time</p>
          </div>
          <div className="rounded-xl bg-gray-50 p-3">
            <p className="text-lg font-bold text-gray-900">{formatPopulation(city.population)}</p>
            <p className="mt-0.5 text-xs text-gray-500">Population</p>
          </div>
        </div>

        {/* National rank */}
        <p className="text-center text-xs text-gray-500">
          {formatOrdinal(city.nationalRank)} most populated city in France
        </p>

        {/* Next button */}
        <button
          onClick={onNext}
          className="
            min-h-[44px] w-full rounded-xl bg-gray-900 py-3 font-semibold
            text-white transition-colors
            hover:bg-gray-700
          "
        >
          Next city
        </button>
      </div>
    </div>
  )
}
