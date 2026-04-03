import { useState } from "react"
import GameLauncher from "./components/GameLauncher"
import CityPlacementGame from "./games/city-placement"

export default function App() {
  const [activeGame, setActiveGame] = useState<string | null>(null)

  if (activeGame === "city-placement") {
    return <CityPlacementGame onBack={() => { setActiveGame(null); }} />
  }

  return <GameLauncher onSelect={setActiveGame} />
}
