---
title: Maps
description: A location field, maps.yaml with its base maps and layers, the Map widget, the automatic map of a field, the action that saves a map, and the calls behind them.
---

This page is the configuration behind [Maps](/portal/sites/maps/). Go there for what people see and for the console's Maps page.

## A location field

In a model's file (`models/<id>.yaml`), give a field the type `location`:

```yaml
fields:
  locatie:
    type: location
    shape: point
    label: { ro: Sediu, en: Headquarters }
    required: true
```

- `shape`: `point`, `polygon` or `any` (the default). Only a `location` field takes it.
- The field is a `jsonb` column. It can never be `filterable` or `sortable`.
- Its value is GeoJSON in WGS84, **longitude first**: `{"type":"Point","coordinates":[23.5899,46.7712]}`, or a `Polygon` with one ring. The portal rounds coordinates to 7 decimals and closes a ring that's left open. It refuses the following, with a message in Romanian that names the field: a longitude outside −180 to 180, a latitude outside −90 to 90, a ring with fewer than 3 distinct points or more than 1,000, a ring that crosses or touches itself, a polygon with holes, and any other shape.
- You can't change a field's shape from `point` to `polygon` while it still holds points (`shape_change`). Changing to `any` always works.
- CEL reads it as a map: `record.locatie.type`, `record.locatie.coordinates`. GraphQL has the scalar `GeoJSON`. A listing shows `46.771200, 23.589900` (latitude first) or `Polygon, 6 vertices`. CSV and XLSX exports give well-known text, such as `POINT(23.5899 46.7712)`.

In a form, use the extension field `location`, found in the **Extensions** group of the builder:

```yaml
- { type: location, key: locatie, label: Sediu, shape: point, input: true, validate: { required: true } }
```

`shape` works the same way. A model's own form (`model-<id>`) uses this field for every location field.

## maps.yaml

The base maps and layers all live in one file at the top of the configuration, `maps.yaml`. It's what the console's **Maps** page edits:

```yaml
baseMaps:
  topo:
    name: { ro: Topografică, en: Topographic }
    type: xyz
    url: https://tile.opentopomap.org/{z}/{x}/{y}.png
    attribution: "Map data © OpenStreetMap contributors, SRTM | Map style © OpenTopoMap (CC-BY-SA)"
    minZoom: 0
    maxZoom: 17
    default: true
  ortofoto:
    name: { ro: Ortofotoplan, en: Orthophoto }
    type: wms
    url: https://wms.example.ro/ows
    layer: ortofoto2024
    version: "1.3.0"
    connector: ancpi
    attribution: © ANCPI
layers:
  lpis:
    name: { ro: Parcele LPIS, en: LPIS parcels }
    type: wfs
    connector: apia
    path: /geoserver/ows
    layer: "lpis:parcele"
    crs: 3844
    attributes:
      - { key: cod, label: { ro: Cod parcelă, en: Parcel code } }
    style: { color: "#b45309", fillColor: "#fbbf24", opacity: 0.35 }
    minZoom: 12
    attribution: © APIA
    view: [group:inspectors]
```

- **Ids** match `^[a-z][a-z0-9_]{0,19}$`. You can have up to 20 base maps and 50 layers.
- **A base map:**
  - `type` is `xyz` (`url` holds `{z}`, `{x}`, `{y}`), `wmts` (`url`, `layer`, `format`, `style`, and a web Mercator `tileMatrixSet`, `GoogleMapsCompatible` by default) or `wms` (`url`, `layer`, `format`, and `version`: `1.3.0` by default, or `1.1.1`).
  - `attribution` is required, up to 300 characters. `minZoom` and `maxZoom` are whole numbers from 0 to 22.
  - Only one base map can be `default: true`. **OpenStreetMap is built in as `osm`**, and it stays the default until you write another base map with `default: true`, or one called `osm`.
- **A layer:**
  - `type` is `wms`, `wfs`, `ogc` (OGC API Features) or `geojson`. `layer` is the WMS layer, the WFS type name or the OGC collection. A GeoJSON address has no `layer`.
  - `connector` is required for `wfs`, `ogc` and `geojson`, and optional for `wms`, which can use `url` instead. `path` goes with a connector. `version` applies to a WMS or WFS (a WFS defaults to `2.0.0`).
  - `crs` is `4326`, `3857` or `3844` (Stereo 70). For a WFS or an OGC API, the portal asks for the view in that system (`bbox=…,EPSG:3844`, or `bbox-crs` and `crs` for OGC API) and converts every position in the answer to WGS84. A WFS and a GeoJSON address take x as east and y as north. A GeoJSON address is read in full, kept for a minute, and cut to the view.
  - `attributes`: up to 8, each `{ key, label }`. Only these reach the page, as text. `style`: `color` and `fillColor` as `#rrggbb`, and `opacity` from 0 to 1.
  - `minZoom` defaults to 12 for objects and 0 for a WMS.
  - `view`: a list of [principals](/portal/developer/permissions/), checked the same way as a model's `view`. If you leave it out, anyone signed in can see the layer.
- **A connector** is a web connector (`kind: http`) that signs in as itself, not a per-person one. A base map's address must be on the connector's own address, so its credentials are never sent anywhere else. The portal calls a service over https, and over http only where the install allows it to reach private networks.
- `portal check` refuses any connector, base map or layer that doesn't exist, wherever it's named.

## The calls

All of these live under `/_portal/api/maps` on the host's tenant. A token needs the `data` scope.

| Call | Answers |
|---|---|
| `GET /config?locale=` | The base maps (`id`, `name`, `tiles`, `attribution`, `minZoom`, `maxZoom`, `default`) and the layers the caller may see. It never reveals a service's address. |
| `GET /tiles/<base map>/<z>/<x>/<y>` | The tile, as a PNG, JPEG, WebP or GIF, judged by its first bytes. Answers 502 `map_unavailable` when the service fails, sends more than 2 MB, or sends no image. Tiles are kept for an hour; one address can fetch 1,500 tiles a minute. |
| `GET /features?model=&field=&record=&fields=&filter.<f>=&q=&locale=` | A GeoJSON `FeatureCollection` of the places the caller may see, each with `properties.__title` and `__rows`. Answers 413 `too_many` past 5,000 records or 100,000 points in total, and 429 past 120 requests a minute from one address. |
| `GET /layers/<id>/features?bbox=w,s,e,n&zoom=&locale=` | The layer's objects in the view, in WGS84, with `truncated` past 5,000. Can answer 400 `zoom_too_far`, 403 for a layer the caller may not see, 502 `layer_unavailable`, 429 past 300 requests a minute from one address, and 503 `layer_busy` when 8 sources are already being queried and 32 requests are waiting. |
| `GET /layers/<id>/tiles/<z>/<x>/<y>` | A WMS layer's tile, in web Mercator. |
| `GET /layers/<id>/info?lat=&lng=&zoom=` | What a WMS says is at a place: `{ rows }`. |
| `GET /snapshots?model=&record=&field=` | A record's saved maps, newest first (up to 10): `state`, `trigger`, `createdAt`, `missingLayers`, and `url` for people who may open the folder. |
| `POST /snapshots` `{ model, record, field }` | Asks for another map and answers 202 `{ id }`. Only works with a session, and never while you're seeing the portal as someone else. If a map is already waiting, that's the one you get. Answers 429 past 10 requests an hour for one record. |

## The Map widget

In a page's file:

```yaml
regions:
  main:
    - id: harta
      app: portal
      widget: map
      preferences:
        model: unitati
        field: locatie
        show: records        # record (when left out) or records
        baseMaps: [osm, topo]
        baseMap: topo
        layers: [lpis]
        layersOn: [lpis]
        height: 460
        fields: [cod, judet]
```

- `model` and `field` (a location field) are required. `show: record` takes the record from `?record=<id>` or from any `?p_<placement>_record=<id>`.
- `baseMaps` and `layers` list what the widget offers. Leave them out to offer every base map and no layers. `baseMap` and `layersOn` say what's switched on at first, and must be among those offered.
- `height`: 200 to 1,200. `fields`: up to 8, and none of them a link.
- A listing takes `map: true`, which puts a map of the model's first location field above its table.

## A field's automatic map

On a location field:

```yaml
fields:
  locatie:
    type: location
    snapshot:
      when: [change, state]
      states: [transmisa]
      format: png
      size: { width: 1600, height: 1000 }
      baseMap: osm
      layers: [lpis]
      folder: dosare
```

- `when`: `change` (every save that changes the place), `state` (a move into one of `states`), or both. `states` lists ids of the model's own [states](/portal/developer/data-models/), whose field the model names. The model must have states, and each id must be one of them.
- `format`: `png`, with an optional `size` from 800×600 to 3000×2000 (1200×800 by default), or `pdf`, a landscape A4 page.
- `folder` must exist and must not be public; `portal check` refuses a public one. `baseMap` and `layers` must exist.
- The save asks for the map in its own transaction, through the change queue that also feeds [jobs](/portal/developer/jobs/). That request is a row of `map_snapshots`, holding the place as it was saved. After the save, a worker on the server makes the map as the person who saved, with up to three tries 15 seconds apart.
- Only one map of each kind waits per place. If the place is saved again before the map is made, the save updates the waiting row.
- Once a portal has 500 rows waiting, the next one is kept as failed ("Too many maps were asked for at once"), and someone has to ask for it again by hand.
- The worker handles one row at a time and gives the services for one map 90 seconds. A row started three times that never finished (because the server went away) is marked failed.
- A save is never held up, and a failure leaves the record as it was.
- The file is named `<model>-<record id>-harta-<yyyymmdd-hhmmss>.<ext>` (in the portal's time zone), and each map is a new file of up to 10 MB. A layer that doesn't answer is left out, and named both on the picture and in the row's `missing_layers`.
- Text is drawn as outlines, so the server doesn't need any fonts installed.

## The action

The `mapSnapshot` action is in the Documents section:

```yaml
- type: mapSnapshot
  model: unitati
  record: vars.unit.id
  baseMap: osm
  layers: lpis
  format: pdf
  toFolder: dosare
  toName: '"harta-" + vars.unit.cod + ".pdf"'
  into: harta
```

- Give either `record` (an expression giving an id, along with `model`) or `geometry` (an expression giving GeoJSON), never both. With `record`, the run's person must be able to see the record, and the map uses the model's first location field.
- It also takes `title` (an expression), `baseMap`, `layers` (comma-separated ids), `format` (`png` by default), `size` (`1600x1000`, PNG only), `toName` (named from the model and time by default), `toFolder` and `into`.
- `into` gets `{ folder, name, missingLayers }`. As with other document actions, the portal checks the folder before doing any work. You can't use this action from a GET or public endpoint.
