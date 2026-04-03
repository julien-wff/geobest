import { useEffect, useRef, useCallback, useReducer } from "react"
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

interface State {
  city: City | null
  phase: GamePhase
  guessPin: { lat: number; lng: number } | null
  result: GuessResult | null
  elapsedSeconds: number
}

type Action =
  | { type: "START_ROUND"; city: City }
  | { type: "PLACE_PIN"; lat: number; lng: number }
  | { type: "CONFIRM"; distanceKm: number; elapsed: number; correct: boolean }
  | { type: "GIVE_UP"; elapsed: number }
  | { type: "TICK"; seconds: number }

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "START_ROUND":
      return { city: action.city, phase: "guessing", guessPin: null, result: null, elapsedSeconds: 0 }
    case "PLACE_PIN":
      if (state.phase !== "guessing") return state
      return { ...state, guessPin: { lat: action.lat, lng: action.lng } }
    case "CONFIRM":
      return { ...state, result: { distanceKm: action.distanceKm, elapsedSeconds: action.elapsed, correct: action.correct }, phase: "result" }
    case "GIVE_UP":
      return { ...state, guessPin: null, result: { distanceKm: Infinity, elapsedSeconds: action.elapsed, correct: false, gaveUp: true }, phase: "result" }
    case "TICK":
      return { ...state, elapsedSeconds: action.seconds }
  }
}

const initialState: State = {
  city: null,
  phase: "guessing",
  guessPin: null,
  result: null,
  elapsedSeconds: 0,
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
  const [state, dispatch] = useReducer(reducer, initialState)
  const startTimeRef = useRef(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const startRound = useCallback(
    (excludeId?: string) => {
      if (cities.length === 0) return
      const next = pickWeightedRandom(cities, excludeId)
      startTimeRef.current = Date.now()
      dispatch({ type: "START_ROUND", city: next })
    },
    [cities]
  )

  // Start first round once cities are loaded
  useEffect(() => {
    if (cities.length > 0 && state.city === null) startRound()
  }, [cities, state.city, startRound])

  // Timer
  useEffect(() => {
    if (state.phase !== "guessing") {
      if (timerRef.current) clearInterval(timerRef.current)
      return
    }
    timerRef.current = setInterval(() => {
      dispatch({ type: "TICK", seconds: Math.floor((Date.now() - startTimeRef.current) / 1000) })
    }, 1000)
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [state.phase])

  const placePin = useCallback((lat: number, lng: number) => {
    dispatch({ type: "PLACE_PIN", lat, lng })
  }, [])

  const confirm = useCallback(() => {
    if (!state.guessPin || !state.city || state.phase !== "guessing") return
    const distanceKm = haversineDistance(state.guessPin.lat, state.guessPin.lng, state.city.lat, state.city.lng)
    const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000)
    const correct = distanceKm <= CORRECT_THRESHOLD_KM
    if (!correct) incrementWrongCount(state.city.id)
    dispatch({ type: "CONFIRM", distanceKm, elapsed, correct })
  }, [state.guessPin, state.city, state.phase])

  const giveUp = useCallback(() => {
    if (!state.city || state.phase !== "guessing") return
    const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000)
    incrementWrongCount(state.city.id)
    dispatch({ type: "GIVE_UP", elapsed })
  }, [state.city, state.phase])

  const next = useCallback(() => {
    startRound(state.city?.id)
  }, [startRound, state.city])

  return { ...state, placePin, confirm, giveUp, next }
}
