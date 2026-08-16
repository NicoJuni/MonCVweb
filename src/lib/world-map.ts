// ────────────────────────────────────────────────────────────────────────────
// Carte du monde réelle — contours géographiques (world-atlas TopoJSON 110m)
// projetés en Mercator via d3-geo. Calculé une seule fois à l'import.
// ────────────────────────────────────────────────────────────────────────────

import { geoMercator, geoPath, geoGraticule10 } from 'd3-geo'
import { feature } from 'topojson-client'
import type { Feature, FeatureCollection, Geometry } from 'geojson'
import worldData from 'world-atlas/countries-110m.json'

export const MAP_W = 1000
export const MAP_H = 620

/* eslint-disable @typescript-eslint/no-explicit-any */
const topo = worldData as any
const countries = feature(topo, topo.objects.countries) as unknown as FeatureCollection
/* eslint-enable @typescript-eslint/no-explicit-any */

// Cadre de projection : monde sans les extrêmes polaires (rendu « carte de voyage »)
const frame: Feature = {
  type: 'Feature',
  properties: {},
  geometry: {
    type: 'Polygon',
    coordinates: [
      [
        [-180, 74],
        [180, 74],
        [180, -56],
        [-180, -56],
        [-180, 74],
      ],
    ],
  },
}

const projection = geoMercator().fitSize([MAP_W, MAP_H], frame)
const pathGen = geoPath(projection)

export const countryPaths: string[] = countries.features
  .map((f) => pathGen(f as Feature<Geometry>) || '')
  .filter(Boolean)

export const graticulePath: string = pathGen(geoGraticule10()) || ''

export function projectPoint(lon: number, lat: number) {
  const r = projection([lon, lat])
  return r ? { x: r[0], y: r[1] } : { x: 0, y: 0 }
}

// Caméra : translate+scale pour amener (lon,lat) au centre du viewBox au zoom z
export function makeCamera(lon: number, lat: number, z: number) {
  const p = projectPoint(lon, lat)
  return { x: MAP_W / 2 - z * p.x, y: MAP_H / 2 - z * p.y, scale: z }
}

export const WORLD_CAMERA = { x: 0, y: 0, scale: 1 }
