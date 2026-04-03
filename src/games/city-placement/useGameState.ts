import { useState, useEffect, useRef, useCallback } from "react"
import type { City } from "../../lib/cities"
import { haversineDistance } from "../../lib/geo"
import { getAllScores, incrementWrongCount } from "../../lib/storage"

const CORRECT_THRESHOLD_KM = 20

function pickWeightedRandom(cities: City[], excludeId?: string): City {
  const scores = getAllScores()
  const pool = cities.filter((c) => c.id !== excludeId)
  const weights = pool.map((c) => 1 + (scores[c.id]?.wrongCount ?? 0))
  const total = weights.reduce((sum, w) => sum + w, 0)
  let rand = Math.random() * total
  for (let i = 0; i < pool.length; i++) {
    rand -= weights[i]
    if (rand <= 0) return pool[i]
  }
  return pool[pool.length - 1]
}

export type GamePhase = "guessing" | "result"

export interface GuessResult {
  distanceKm: number
  elapsedSeconds: number
  correct: boolean
  gaveUp?: boolean
}

export interface GameState {
  city: City | null
  phase: GamePhase
  guessPin: { lat: number; lng: number } | null
  result: GuessResult | null
  elapsedSeconds: number
  placePin: (lat: number, lng: number) => void
  confirm: () => void
  giveUp: () => void
  next: () => void
}

export function useGameState(cities: City[]): GameState {
  const [city, setCity] = useState<City | null>(null)
  const [phase, setPhase] = useState<GamePhase>("guessing")
  const [guessPin, setGuessPin] = useState<{ lat: number; lng: number } | null>(null)
  const [result, setResult] = useState<GuessResult | null>(null)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const startTimeRef = useRef<number>(Date.now())
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const startRound = useCallback(
    (excludeId?: string) => {
      if (cities.length === 0) return
      const next = pickWeightedRandom(cities, excludeId)
      setCity(next)
      setPhase("guessing")
      setGuessPin(null)
      setResult(null)
      setElapsedSeconds(0)
      startTimeRef.current = Date.now()
    },
    [cities]
  )

  // Start first round once cities are loaded
  useEffect(() => {
    if (cities.length > 0 && city === null) startRound()
  }, [cities, city, startRound])

  // Timer
  useEffect(() => {
    if (phase !== "guessing") {
      if (timerRef.current) clearInterval(timerRef.current)
      return
    }
    timerRef.current = setInterval(() => {
      setElapsedSeconds(Math.floor((Date.now() - startTimeRef.current) / 1000))
    }, 1000)
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [phase])

  const placePin = useCallback((lat: number, lng: number) => {
    if (phase !== "guessing") return
    setGuessPin({ lat, lng })
  }, [phase])

  const confirm = useCallback(() => {
    if (!guessPin || !city || phase !== "guessing") return
    const distanceKm = haversineDistance(guessPin.lat, guessPin.lng, city.lat, city.lng)
    const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000)
    const correct = distanceKm <= CORRECT_THRESHOLD_KM
    if (!correct) incrementWrongCount(city.id)
    setResult({ distanceKm, elapsedSeconds: elapsed, correct })
    setPhase("result")
  }, [guessPin, city, phase])

  const giveUp = useCallback(() => {
    if (!city || phase !== "guessing") return
    const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000)
    incrementWrongCount(city.id)
    setGuessPin(null)
    setResult({ distanceKm: Infinity, elapsedSeconds: elapsed, correct: false, gaveUp: true })
    setPhase("result")
  }, [city, phase])

  const next = useCallback(() => {
    startRound(city?.id)
  }, [startRound, city])

  return { city, phase, guessPin, result, elapsedSeconds, placePin, confirm, giveUp, next }
}
