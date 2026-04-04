import { resetAllScores } from "../lib/storage"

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
  onSelect: (gameId: string, reviewMode?: boolean) => void
}

export default function GameLauncher({ onSelect }: Props) {
  function handleResetProgress() {
    if (window.confirm("Reset all progress? This will wipe your stored scores.")) {
      resetAllScores()
    }
  }

  return (
    <div className="
      flex min-h-screen flex-col items-center justify-center bg-gray-50 p-6
    ">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900">GeoBest</h1>
        <p className="mt-2 text-gray-500">Choose a game mode</p>
      </div>
      <div className="flex w-full max-w-sm flex-col gap-3">
        {GAME_MODES.map((mode) => (
          <button
            key={mode.id}
            onClick={() => { onSelect(mode.id); }}
            className="
              min-h-11 w-full cursor-pointer rounded-2xl border border-gray-200
              bg-white p-5 text-left shadow-sm transition-all
              hover:border-indigo-300 hover:shadow-md
            "
          >
            <div className="flex items-center gap-4">
              <div className="
                flex size-10 shrink-0 items-center justify-center rounded-xl
                bg-indigo-100
              ">
                <svg
                  className="size-5 text-indigo-600"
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
                <p className="mt-0.5 text-sm text-gray-500">{mode.description}</p>
              </div>
            </div>
          </button>
        ))}

        {/* Review mode button */}
        <button
          onClick={() => { onSelect("city-placement", true); }}
          className="
            min-h-11 w-full cursor-pointer rounded-2xl border border-amber-200
            bg-amber-50 px-5 py-3 text-left shadow-sm transition-all
            hover:border-amber-400 hover:shadow-md
          "
        >
          <div className="flex items-center gap-3">
            <span className="text-xl">📚</span>
            <div>
              <p className="font-semibold text-amber-900">Review missed cities</p>
              <p className="mt-0.5 text-sm text-amber-700">Practice only cities you've previously missed</p>
            </div>
          </div>
        </button>

        {/* Reset progress */}
        <button
          onClick={handleResetProgress}
          className="
            mt-2 text-xs text-gray-400 underline transition-colors
            hover:text-red-500
          "
        >
          Reset all progress
        </button>
      </div>
    </div>
  )
}
