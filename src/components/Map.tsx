import { useRef, useCallback, useImperativeHandle, type Ref } from "react"
import ReactMapGL, { Marker, Source, Layer, type MapRef } from "react-map-gl/mapbox"
import type { MapMouseEvent } from "mapbox-gl"
import "mapbox-gl/dist/mapbox-gl.css"

// France bounds
const FRANCE_BOUNDS: [[number, number], [number, number]] = [
  [-5.5, 41.0],
  [10.0, 51.5],
]

const MIN_LAT_SPAN = 0.9
const MIN_LNG_SPAN = 1.3

export interface MapHandle {
  resetZoom: () => void
  fitToPins: (guessLat: number, guessLng: number, trueLat: number, trueLng: number) => void
}

interface GuessPin {
  lat: number
  lng: number
}

interface TruePin {
  lat: number
  lng: number
}

interface Props {
  ref?: Ref<MapHandle>
  guessPin: GuessPin | null
  truePin: TruePin | null
  onPlacePin: (lat: number, lng: number) => void
  disabled?: boolean
}

function Map({ ref, guessPin, truePin, onPlacePin, disabled }: Props) {
  const mapRef = useRef<MapRef>(null)

  useImperativeHandle(ref, () => ({
    resetZoom() {
      mapRef.current?.fitBounds(FRANCE_BOUNDS, { padding: 40, duration: 800 })
    },
    fitToPins(guessLat, guessLng, trueLat, trueLng) {
      const midLat = (guessLat + trueLat) / 2
      const midLng = (guessLng + trueLng) / 2
      const naturalLatSpan = Math.abs(guessLat - trueLat)
      const naturalLngSpan = Math.abs(guessLng - trueLng)
      const latSpan = Math.max(naturalLatSpan, MIN_LAT_SPAN)
      const lngSpan = Math.max(naturalLngSpan, MIN_LNG_SPAN)
      mapRef.current?.fitBounds(
        [
          [midLng - lngSpan / 2, midLat - latSpan / 2],
          [midLng + lngSpan / 2, midLat + latSpan / 2],
        ],
        { padding: 100, duration: 800 }
      )
    },
  }))

  const handleClick = useCallback(
    (e: MapMouseEvent) => {
      if (disabled) return
      onPlacePin(e.lngLat.lat, e.lngLat.lng)
    },
    [disabled, onPlacePin]
  )

  const lineGeoJSON: GeoJSON.Feature<GeoJSON.LineString> | null =
    guessPin && truePin
      ? {
          type: "Feature",
          geometry: {
            type: "LineString",
            coordinates: [
              [guessPin.lng, guessPin.lat],
              [truePin.lng, truePin.lat],
            ],
          },
          properties: {},
        }
      : null

  return (
    <ReactMapGL
      ref={mapRef}
      initialViewState={{ bounds: FRANCE_BOUNDS, fitBoundsOptions: { padding: 40 } }}
      style={{ width: "100%", height: "100%" }}
      mapStyle="mapbox://styles/julien-wff/cmnki1j7b002101s9d1ggfwky"
      mapboxAccessToken={import.meta.env.VITE_MAPBOX_TOKEN as string}
      projection="mercator"
      onClick={handleClick}
      cursor={disabled ? "default" : "crosshair"}
    >
      {/* Connecting line */}
      {lineGeoJSON && (
        <Source id="guess-line" type="geojson" data={lineGeoJSON}>
          <Layer
            id="guess-line-layer"
            type="line"
            paint={{ "line-color": "#f59e0b", "line-width": 2, "line-dasharray": [4, 2] }}
          />
        </Source>
      )}

      {/* Guess pin */}
      {guessPin && (
        <Marker latitude={guessPin.lat} longitude={guessPin.lng} anchor="bottom">
          <div className="flex flex-col items-center">
            <div className="
              size-4 rounded-full border-2 border-white bg-blue-500 shadow-lg
            " />
            <div className="h-3 w-0.5 bg-blue-500" />
          </div>
        </Marker>
      )}

      {/* True location pin */}
      {truePin && (
        <Marker latitude={truePin.lat} longitude={truePin.lng} anchor="bottom">
          <div className="flex flex-col items-center">
            <div className="
              size-4 rounded-full border-2 border-white bg-green-500 shadow-lg
            " />
            <div className="h-3 w-0.5 bg-green-500" />
          </div>
        </Marker>
      )}
    </ReactMapGL>
  )
}

export default Map
