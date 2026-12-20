# Plovdiv street map

© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). The three derived databases in this directory are available under the [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/).

Source extract from [Geofabrik Bulgaria](https://download.geofabrik.de/europe/bulgaria.html), 19 December 2026. All JSON files are publicly downloadable on this site. The site draws the guide map itself. No third-party raster tiles are bundled.

To refresh, download the Bulgaria PBF and run `uv run scripts/ingest/build_city_map.py path/to/bulgaria-latest.osm.pbf` from the project root. Update the extract date here. Python dependencies are pinned in the script, so normal builds and visits do not need Python or the PBF.

The generalised layers use local integer Web Mercator coordinates at zoom 18, with their origin in world pixels. Each group contains a bounding box and a set of SVG paths. The overview contains the larger streets, river, parks, land use, railways (including the miniature line on Youth Hill) and street labels. At zoom 15 the guide adds footpaths and service lanes. At zoom 16 it shows central building footprints. This snapshot omits some features and cannot establish current access, step-free access or road closures.

When the viewport extends beyond the city, `region.json` adds surrounding roads, railways and waterways. In History, the [1928 railway sheet](https://commons.wikimedia.org/wiki/File:BASA-3K-7-334-14-Map_of_Plovdiv_-_Stanimaka_railway.jpeg) is shown within an approximate rectangle. Its bounds were estimated from horizontal and vertical offsets on the scan for Plovdiv, its station, Krumovo, Katunitsa and [Stanimaka, now Asenovgrad](https://asmuseum.com/expositions/istoricheski-muzei). Small differences are expected across the sheet. This visual comparison cannot establish historic property lines or an exact track alignment.

## Regional day trip map

The `day-trips-*` WebP and mobile AVIF backgrounds show shaded relief derived from [Mapzen elevation tiles](https://registry.opendata.aws/terrain-tiles/), independent of the city street layers. [Mapzen source credits](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) include European terrain produced using Copernicus data and information funded by the European Union (EU-DEM layers), and global SRTM and GMTED2010 terrain data courtesy of the U.S. Geological Survey. The renderer samples elevations, adds slope shading and applies a local colour palette. Place names, links and pins are separate HTML elements.

To regenerate, download the six Skadi tiles for the [guide bounds](../../src/lib/dayTripBounds.json) into a scratch directory. Run these commands from the repository root with `tiles` set to that directory.

```sh
for lat in 41 42; do
  for lon in 023 024 025; do
    file="N${lat}E${lon}.hgt.gz"
    curl -fL "https://s3.amazonaws.com/elevation-tiles-prod/skadi/N${lat}/${file}" -o "${tiles:?}/${file}"
  done
done
node scripts/ingest/build_day_trip_relief.mjs "$tiles"
```

The normal website build uses the checked-in images. Visitors do not download elevation tiles. The scale bar gives the approximate distance at the centre of the map.
