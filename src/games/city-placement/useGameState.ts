import { useEffect, useRef, useCallback, useReducer } from "react"
import type { City } from "../../lib/cities"
import { haversineDistance } from "../../lib/geo"
import { getAllScores, incrementScore } from "../../lib/storage"

const CORRECT_THRESHOLD_KM = 20
const RECENT_BUFFER_SIZE = 10

function pickWeightedRandom(cities: City[], excludeIds: string[]): City {
  const scores = getAllScores()
  const excludeSet = new Set(excludeIds)
  let pool = cities.filter((c) => !excludeSet.has(c.id))
  if (pool.length === 0) pool = cities
  const weights = pool.map((c) => 1 + (scores[c.id]?.score ?? 0))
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
  recentIds: string[]
  correctCount: number
  wrongCount: number
  streak: number
}

type Action =
  | { type: "START_ROUND"; city: City }
  | { type: "CONFIRM"; lat: number; lng: number; distanceKm: number; elapsed: number; correct: boolean }
  | { type: "GIVE_UP"; elapsed: number }
  | { type: "TICK"; seconds: number }

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "START_ROUND": {
      const newRecentIds = [...state.recentIds, action.city.id].slice(-RECENT_BUFFER_SIZE)
      return {
        ...state,
        city: action.city,
        phase: "guessing",
        guessPin: null,
        result: null,
        elapsedSeconds: 0,
        recentIds: newRecentIds,
      }
    }
    case "CONFIRM":
      return {
        ...state,
        guessPin: { lat: action.lat, lng: action.lng },
        result: { distanceKm: action.distanceKm, elapsedSeconds: action.elapsed, correct: action.correct },
        phase: "result",
        correctCount: state.correctCount + (action.correct ? 1 : 0),
        wrongCount: state.wrongCount + (action.correct ? 0 : 1),
        streak: action.correct ? state.streak + 1 : 0,
      }
    case "GIVE_UP":
      return {
        ...state,
        guessPin: null,
        result: { distanceKm: Infinity, elapsedSeconds: action.elapsed, correct: false, gaveUp: true },
        phase: "result",
        wrongCount: state.wrongCount + 1,
        streak: 0,
      }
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
  recentIds: [],
  correctCount: 0,
  wrongCount: 0,
  streak: 0,
}

export interface GameState {
  city: City | null
  phase: GamePhase
  guessPin: { lat: number; lng: number } | null
  result: GuessResult | null
  elapsedSeconds: number
  correctCount: number
  wrongCount: number
  streak: number
  placeAndConfirm: (lat: number, lng: number) => void
  giveUp: () => void
  next: () => void
}

export function useGameState(cities: City[]): GameState {
  const [state, dispatch] = useReducer(reducer, initialState)
  const startTimeRef = useRef(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const startRound = useCallback(
    (excludeIds: string[]) => {
      if (cities.length === 0) return
      const next = pickWeightedRandom(cities, excludeIds)
      startTimeRef.current = Date.now()
      dispatch({ type: "START_ROUND", city: next })
    },
    [cities]
  )

  // Start first round once cities are loaded
  useEffect(() => {
    if (cities.length > 0 && state.city === null) startRound([])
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

  const placeAndConfirm = useCallback(
    (lat: number, lng: number) => {
      if (!state.city || state.phase !== "guessing") return
      const distanceKm = haversineDistance(lat, lng, state.city.lat, state.city.lng)
      const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000)
      const correct = distanceKm <= CORRECT_THRESHOLD_KM
      if (!correct) incrementScore(state.city.id, distanceKm)
      // navigator.vibrate is absent on iOS Safari despite being in DOM types
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
      if (navigator.vibrate) {
        if (correct) {
          navigator.vibrate(50)
        } else {
          navigator.vibrate([30, 30, 30])
        }
      }
      dispatch({ type: "CONFIRM", lat, lng, distanceKm, elapsed, correct })
    },
    [state.city, state.phase]
  )

  const giveUp = useCallback(() => {
    if (!state.city || state.phase !== "guessing") return
    const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000)
    incrementScore(state.city.id, 10 * 20) // fixed +10 score (10 = distanceKm/20 * 20)
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
    if (navigator.vibrate) navigator.vibrate([30, 30, 30])
    dispatch({ type: "GIVE_UP", elapsed })
  }, [state.city, state.phase])

  const next = useCallback(() => {
    startRound(state.recentIds)
  }, [startRound, state.recentIds])

  return {
    ...state,
    placeAndConfirm,
    giveUp,
    next,
  }
}
