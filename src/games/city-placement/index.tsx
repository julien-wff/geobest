import { useState, useEffect, useRef, useCallback } from "react"
import { loadCities, type City } from "../../lib/cities"
import { getAllScores } from "../../lib/storage"
import { useGameState } from "./useGameState"
import Map, { type MapHandle } from "../../components/Map"
import ResultOverlay from "./ResultOverlay"

interface Props {
  onBack: () => void
  reviewMode?: boolean
}

export default function CityPlacementGame({ onBack, reviewMode }: Props) {
  const [cities, setCities] = useState<City[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const mapRef = useRef<MapHandle>(null)

  useEffect(() => {
    loadCities()
      .then((all) => {
        if (reviewMode) {
          const scores = getAllScores()
          const missed = all.filter((c) => (scores[c.id]?.score ?? 0) > 0)
          setCities(missed)
        } else {
          setCities(all)
        }
      })
      .catch(() => { setError("Failed to load city data."); })
      .finally(() => { setLoading(false); })
  }, [reviewMode])

  const { city, phase, guessPin, result, elapsedSeconds, correctCount, wrongCount, streak, placeAndConfirm, giveUp, next } =
    useGameState(cities)

  const handlePlacePin = useCallback(
    (lat: number, lng: number) => {
      if (!city) return
      placeAndConfirm(lat, lng)
      mapRef.current?.fitToPins(lat, lng, city.lat, city.lng)
    },
    [placeAndConfirm, city]
  )

  const handleNext = useCallback(() => {
    next()
    mapRef.current?.resetZoom()
  }, [next])

  const handleGiveUp = useCallback(() => {
    giveUp()
    mapRef.current?.resetZoom()
  }, [giveUp])

  // Keyboard shortcuts: Space/Enter → next (result phase), Escape → give-up (guessing phase)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault()
        if (phase === "result") handleNext()
      } else if (e.key === "Escape" && phase === "guessing") {
        handleGiveUp()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => { window.removeEventListener("keydown", handleKeyDown); }
  }, [phase, handleGiveUp, handleNext])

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

  if (reviewMode && cities.length === 0) {
    return (
      <div className="
        flex h-screen flex-col items-center justify-center gap-4 bg-gray-50 p-6
        text-center
      ">
        <p className="text-lg font-semibold text-gray-700">No missed cities yet.</p>
        <p className="text-sm text-gray-500">Play some rounds first to build your review list!</p>
        <button
          onClick={onBack}
          className="
            mt-2 rounded-xl bg-gray-900 px-6 py-3 font-semibold text-white
            transition-colors
            hover:bg-gray-700
          "
        >
          Back to launcher
        </button>
      </div>
    )
  }

  const guessing = city !== null && phase === "guessing"

  return (
    <div className="flex h-screen flex-col bg-gray-100">
      {/* Single-row unified header */}
      <header className={`
        z-10 flex h-11 shrink-0 items-center gap-2 px-3 shadow-sm
        transition-colors
        sm:h-12 sm:px-4
        ${guessing ? "bg-indigo-600" : "bg-white"}
      `}>
        <button
          onClick={onBack}
          className={`
            flex size-8 shrink-0 items-center justify-center rounded-lg
            transition-colors
            ${guessing ? `
              text-white/70
              hover:bg-indigo-700
            ` : `
              text-gray-500
              hover:bg-gray-100
            `}
          `}
          aria-label="Back to launcher"
        >
          <svg className="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Center: city question while guessing, title otherwise */}
        {guessing ? (
          <p className="min-w-0 flex-1 truncate text-sm font-medium text-white">
            Where is <span className="font-bold">{city.name}</span>?
          </p>
        ) : (
          <h1 className="text-sm font-bold tracking-tight text-gray-900">GeoTrainer</h1>
        )}

        <div className="
          ml-auto flex shrink-0 items-center gap-2
          sm:gap-3
        ">
          {/* Session stats */}
          <div className="flex items-center gap-2 text-xs">
            <span className={`
              font-medium
              ${guessing ? "text-white" : `text-green-600`}
            `}>✓ {correctCount}</span>
            <span className={`
              font-medium
              ${guessing ? "text-white" : `text-red-500`}
            `}>✗ {wrongCount}</span>
            {streak >= 2 && <span className="font-semibold text-orange-200">🔥 {streak}</span>}
          </div>

          {/* Timer */}
          {phase === "guessing" && (
            <span className="
              w-8 text-right text-xs font-medium text-white/80 tabular-nums
            ">
              {elapsedSeconds}s
            </span>
          )}

          {/* Give up — desktop only (mobile uses bottom bar) */}
          {guessing && (
            <button
              onClick={handleGiveUp}
              className="
                hidden items-center rounded-lg border border-white/40 px-3
                py-1.5 text-xs font-medium text-white transition-colors
                hover:border-white/60 hover:bg-indigo-500
                sm:flex
              "
            >
              Give up
            </button>
          )}
        </div>
      </header>

      {/* Mobile-only prompt bar — fixed to bottom */}
      {guessing && (
        <div className="
          fixed inset-x-0 bottom-0 z-20 flex items-center justify-between gap-2
          bg-indigo-600 px-3 py-1.5 text-white
          sm:hidden
        ">
          <p className="truncate text-sm font-medium">
            Where is <span className="font-bold">{city.name}</span>?
          </p>
          <button
            onClick={handleGiveUp}
            className="
              min-h-9 shrink-0 rounded-lg px-2.5 py-2 text-xs font-medium
              text-white/80 transition-colors
              hover:bg-indigo-700 hover:text-white
            "
          >
            Give up
          </button>
        </div>
      )}

      {/* Map fills remaining space */}
      <div className={`
        relative min-h-0 flex-1
        ${guessing ? `
          pb-[42px]
          sm:pb-0
        ` : ""}
      `}>
        <Map
          ref={mapRef}
          guessPin={guessPin}
          truePin={phase === "result" && city ? { lat: city.lat, lng: city.lng } : null}
          onPlacePin={handlePlacePin}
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
