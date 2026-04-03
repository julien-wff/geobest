import { useState, useEffect, useRef, useCallback } from "react"
import { loadCities, type City } from "../../lib/cities"
import { useGameState } from "./useGameState"
import Map, { type MapHandle } from "../../components/Map"
import ResultOverlay from "./ResultOverlay"

interface Props {
  onBack: () => void
}

export default function CityPlacementGame({ onBack }: Props) {
  const [cities, setCities] = useState<City[]>([])
  const [showLabels, setShowLabels] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const mapRef = useRef<MapHandle>(null)

  useEffect(() => {
    loadCities()
      .then(setCities)
      .catch(() => setError("Failed to load city data."))
      .finally(() => setLoading(false))
  }, [])

  const { city, phase, guessPin, result, elapsedSeconds, placePin, confirm, giveUp, next } =
    useGameState(cities)

  const handleConfirm = useCallback(() => {
    if (!guessPin || !city) return
    confirm()
    mapRef.current?.fitToPins(guessPin.lat, guessPin.lng, city.lat, city.lng)
  }, [confirm, guessPin, city])

  const handleNext = useCallback(() => {
    next()
    mapRef.current?.resetZoom()
  }, [next])

  const handleGiveUp = useCallback(() => {
    giveUp()
    mapRef.current?.resetZoom()
  }, [giveUp])

  // Keyboard shortcuts: Space/Enter to confirm or advance, Escape to give up
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault()
        if (phase === "guessing" && guessPin) {
          handleConfirm()
        } else if (phase === "result") {
          handleNext()
        }
      } else if (e.key === "Escape" && phase === "guessing") {
        handleGiveUp()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [phase, guessPin, handleConfirm, handleGiveUp, handleNext])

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
      {/* Compact header — single row, max ~48px */}
      <header className="flex items-center gap-2 px-3 sm:px-4 h-11 sm:h-12 bg-white shadow-sm z-10 shrink-0">
        <button
          onClick={onBack}
          className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-gray-100 transition-colors text-gray-500 shrink-0"
          aria-label="Back to launcher"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <h1 className="text-sm font-bold text-gray-900 tracking-tight">GeoTrainer</h1>

        <div className="flex items-center gap-2 sm:gap-3 ml-auto">
          {/* City labels toggle */}
          <label className="flex items-center gap-1.5 text-xs text-gray-600 cursor-pointer select-none">
            <span className="hidden sm:inline">City labels</span>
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
            <span className="tabular-nums text-xs font-medium text-gray-400 w-8 text-right">
              {elapsedSeconds}s
            </span>
          )}
        </div>
      </header>

      {/* Prompt bar — only during guessing */}
      {city && phase === "guessing" && (
        <div className="flex items-center justify-between gap-2 px-3 sm:px-4 py-1.5 bg-indigo-600 text-white shrink-0">
          <p className="text-sm font-medium truncate">
            Where is <span className="font-bold">{city.name}</span>?
          </p>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={handleGiveUp}
              className="text-xs font-medium text-indigo-200 hover:text-white px-2.5 py-2 rounded-lg hover:bg-indigo-700 transition-colors min-h-9 sm:min-h-11"
            >
              Give up
            </button>
            <button
              onClick={handleConfirm}
              disabled={!guessPin}
              className="text-sm font-semibold bg-white text-indigo-700 px-3 py-2 rounded-lg disabled:opacity-40 hover:bg-indigo-50 transition-colors min-h-9 sm:min-h-11"
            >
              Confirm
            </button>
          </div>
        </div>
      )}

      {/* Map fills remaining space */}
      <div className="relative flex-1 min-h-0">
        <Map
          ref={mapRef}
          guessPin={guessPin}
          truePin={phase === "result" && city ? { lat: city.lat, lng: city.lng } : null}
          showLabels={showLabels}
          onPlacePin={placePin}
          disabled={phase === "result"}
        />

        {/* Result overlay */}
        {phase === "result" && city && result && (
          <ResultOverlay city={city} result={result} onNext={handleNext} />
        )}
      </div>
    </div>
  )
}
