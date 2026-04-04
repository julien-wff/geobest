import { useState, useEffect, useCallback } from "react"
import GameLauncher from "./components/GameLauncher"
import CityPlacementGame from "./games/city-placement"

function getGameFromUrl(): string | null {
  return new URLSearchParams(window.location.search).get("game")
}

export default function App() {
  const [activeGame, setActiveGame] = useState<string | null>(getGameFromUrl)
  const [reviewMode, setReviewMode] = useState(false)

  // Sync URL → state on back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setActiveGame(getGameFromUrl())
      setReviewMode(false)
    }
    window.addEventListener("popstate", handlePopState)
    return () => { window.removeEventListener("popstate", handlePopState); }
  }, [])

  const handleSelect = useCallback((gameId: string, review = false) => {
    history.pushState(null, "", `?game=${gameId}`)
    setReviewMode(review)
    setActiveGame(gameId)
  }, [])

  const handleBack = useCallback(() => {
    history.pushState(null, "", window.location.pathname)
    setReviewMode(false)
    setActiveGame(null)
  }, [])

  if (activeGame === "city-placement") {
    return <CityPlacementGame onBack={handleBack} reviewMode={reviewMode} />
  }

  return <GameLauncher onSelect={handleSelect} />
}
