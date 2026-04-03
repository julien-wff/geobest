interface GameMode {
  id: string
  name: string
  description: string
}

const GAME_MODES: GameMode[] = [
  {
    id: "city-placement",
    name: "City Placement",
    description: "Guess where French cities are located on the map",
  },
]

interface Props {
  onSelect: (gameId: string) => void
}

export default function GameLauncher({ onSelect }: Props) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900">GeoTrainer</h1>
        <p className="text-gray-500 mt-2">Choose a game mode</p>
      </div>
      <div className="w-full max-w-sm flex flex-col gap-3">
        {GAME_MODES.map((mode) => (
          <button
            key={mode.id}
            onClick={() => onSelect(mode.id)}
            className="w-full text-left bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-indigo-300 transition-all min-h-11 cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center shrink-0">
                <svg
                  className="w-5 h-5 text-indigo-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-gray-900">{mode.name}</p>
                <p className="text-sm text-gray-500 mt-0.5">{mode.description}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
