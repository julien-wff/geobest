import { useState, useEffect } from "react"
import { loadCities, type City } from "../../lib/cities"
import { useGameState } from "./useGameState"
import Map from "../../components/Map"
import ResultOverlay from "./ResultOverlay"

export default function CityPlacementGame() {
  const [cities, setCities] = useState<City[]>([])
  const [showLabels, setShowLabels] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadCities()
      .then(setCities)
      .catch(() => setError("Failed to load city data."))
      .finally(() => setLoading(false))
  }, [])

  const { city, phase, guessPin, result, elapsedSeconds, placePin, confirm, next } =
    useGameState(cities)

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center text-gray-500">
        Loading cities…
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center text-red-500">{error}</div>
    )
  }

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Header */}
      <header className="flex items-center justify-between px-5 py-3 bg-white shadow-sm z-10 shrink-0">
        <h1 className="text-lg font-bold text-gray-900 tracking-tight">GeoTrainer</h1>

        <div className="flex items-center gap-4">
          {/* Labels toggle */}
          <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer select-none">
            <span>City labels</span>
            <button
              role="switch"
              aria-checked={showLabels}
              onClick={() => setShowLabels((v) => !v)}
              className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                showLabels ? "bg-gray-900" : "bg-gray-300"
              }`}
            >
              <span
                className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform ${
                  showLabels ? "translate-x-4" : "translate-x-1"
                }`}
              />
            </button>
          </label>

          {/* Timer */}
          {phase === "guessing" && (
            <span className="tabular-nums text-sm font-medium text-gray-500">
              {elapsedSeconds}s
            </span>
          )}
        </div>
      </header>

      {/* Prompt bar */}
      {city && phase === "guessing" && (
        <div className="flex items-center justify-between px-5 py-2.5 bg-indigo-600 text-white shrink-0">
          <p className="text-sm font-medium">
            Where is <span className="font-bold">{city.name}</span>?
          </p>
          <button
            onClick={confirm}
            disabled={!guessPin}
            className="text-sm font-semibold bg-white text-indigo-700 px-4 py-1.5 rounded-lg disabled:opacity-40 hover:bg-indigo-50 transition-colors"
          >
            Confirm
          </button>
        </div>
      )}

      {/* Map */}
      <div className="relative flex-1">
        <Map
          guessPin={guessPin}
          truePin={phase === "result" && city ? { lat: city.lat, lng: city.lng } : null}
          showLabels={showLabels}
          onPlacePin={placePin}
          disabled={phase === "result"}
        />

        {/* Result overlay */}
        {phase === "result" && city && result && (
          <ResultOverlay city={city} result={result} onNext={next} />
        )}
      </div>
    </div>
  )
}
