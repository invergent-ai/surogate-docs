---
title: Maps
description: A place on a record, on a map people can click, with base maps and layers from outside sources, and a map saved as a picture or a PDF.
---

A record can have a **place**: a point, such as a head office, or a simple polygon, such as the area a unit serves. People mark it on a map, the portal shows it on a map, and the portal can save a picture or a PDF of that map each time the place changes.

You set all of this up in the console. Every map request goes through the portal. The portal asks the map services itself, with the credentials of their [connectors](/portal/sites/connectors/), so the visitor's browser only ever talks to the portal.

## What people see

On a record's page, a map shows where the record is, on the base map the person chooses. Clicking a marker shows the fields the page was set to show, and **Open** goes to the record's page.

![A unit's page: the map of Cluj-Napoca on OpenStreetMap with a marker and a tinted layer of parcels, a window with the unit's name, code, county and status and the link Open, a Base map choice above, a legend with the layer LPIS parcels, and the coordinates under the map.](../../../../assets/screenshots/portal-maps-widget-record.png)

Here is the same record on another base map, a topographic one:

![The same map on a topographic base map, with contour lines, its source named in the corner, and the parcels still over it.](../../../../assets/screenshots/portal-maps-widget-topographic.png)

The map works from the keyboard too: the arrow keys move it, + and - zoom, and Tab goes from one object to the next. The place is also written out as text under the map.

## A location on a record

In a [data model](/portal/sites/data-models/), add a field of the type **Location**. Its **Shape** sets what it accepts: **Point**, **Polygon** or **Point or polygon**. You can't filter or sort on a location, but you can make it required.

![The model editor on a location field called Headquarters: its shape Point, its label in each language, and under Save the map automatically its settings, with the states of the model that save a map ticked.](../../../../assets/screenshots/portal-maps-model-field.png)

Once saved, a field keeps its type. You can change its shape to **Point or polygon** at any time, but you can't change it from points to polygons while the table holds points.

In a form, and in a listing's **Add** and **Edit** window, people can fill in a location field in two ways. Either works on its own:

- **The map.** A click places the point. For a polygon, each click adds a corner, and a double click or **Close the polygon** finishes it. Corners move with the mouse or the arrow keys, and **Delete the chosen point** and **Clear all** remove them.
- **Coordinates as text.** For a point, "latitude, longitude", such as `46.7712, 23.5899`. For a polygon, one point per line, at least 3. A decimal point and a decimal comma both work, so `46,7712, 23,5899` is a point too. The text box is how people who can't use a mouse enter a place, and the map follows along as they type.

![A new unit's form: a Headquarters box with coordinates typed with decimal commas and a map with the point on it, and a Service area box of four points with a map showing the polygon and its corners.](../../../../assets/screenshots/portal-maps-form.png)

The portal checks the place again when it is saved, and shows what's wrong at the field, in Romanian ("Poligonul se intersectează cu el însuși"):

- a longitude must be from −180 to 180 and a latitude from −90 to 90, with at most 7 decimals;
- a polygon needs at least 3 different points and at most 1,000. If it isn't closed, the portal closes it for you;
- a polygon may not cross itself or have holes. Lines and shapes made of several parts aren't accepted.

People see coordinates in the order **latitude, longitude**. The portal keeps them, and gives them to programs, in the standard GeoJSON order: **longitude, latitude**.

Everywhere else, a location is shown in a form that suits the place:

- a listing shows a point as `46.771200, 23.589900` and a polygon as "Polygon, 6 vertices";
- a CSV or Excel export writes a point as `POINT(23.5899 46.7712)` and a polygon as `POLYGON((…))`. A JSON export and the API give GeoJSON.

Developers: see [Developer: Maps](/portal/developer/maps/#a-location-field).

## The Maps page

Administrators choose what goes on the maps at **Maps**, under **Data & automation**. The page has two tabs, **Base maps** and **Layers**.

### Base maps

A base map is the map underneath the objects. **OpenStreetMap** is built in, and it is the default until you choose another. **Change OpenStreetMap** lets you point it at a tile server of your own.

![The Maps page on Base maps: OpenStreetMap built in with its Change button, and a topographic base map with its type XYZ tiles, its tile address, its connector and its attribution.](../../../../assets/screenshots/portal-maps-console-base-maps.png)

Press **Add base map** to add one, and fill in:

- **Id**, and a **Name** in each language;
- **Type**: **XYZ tiles** (an address with `{z}`, `{x}` and `{y}`), **WMTS** (a service address, the layer, and the tile matrix set, which must be one of web Mercator's, `GoogleMapsCompatible` by default) or **WMS** (a service address, the layer or layers, and its version);
- **Connector**, if the service needs a sign-in. The base map's address must be the connector's own address, so its credentials go nowhere else. A connector that signs in as each person can't be used;
- **Attribution**, the text shown on the map, such as "© OpenStreetMap contributors". It is required;
- **Least zoom** and **Greatest zoom**;
- **Default**. One base map is the default.

You might add a topographic base map, for example your country's WMS, or a source of your own. People choose from the base maps a page offers.

If a base map's service doesn't answer, the map says "The base map … is not answering now." The objects stay on a blank background, and the person can choose another base map. You can't remove a base map that a page still offers: the console tells you which pages.

### Layers

A layer draws objects from an outside source over the base map, such as an agency's land parcels.

![The Maps page on Layers: a WFS layer called LPIS parcels reached through a connector, in the Stereo 70 coordinate system, its three attributes with their labels, its colours, and who sees it.](../../../../assets/screenshots/portal-maps-console-layers.png)

Press **Add layer** to add one, and fill in:

- **Type**: **WMS** (a picture; clicking asks the source what is there), **WFS**, **OGC API Features** or **GeoJSON at an address** (objects the portal draws itself);
- **Connector**, which holds the credentials. It is required for WFS, OGC API and GeoJSON layers, and optional for WMS (which can use an address instead). The **Path** is where the service sits on the connector's address;
- the layer, feature type or collection to ask for;
- **Source coordinate system**: **EPSG:4326** (WGS84), **EPSG:3857** (web Mercator) or **EPSG:3844** (Stereo 70). The portal converts the source's coordinates for the map;
- **Attributes shown on a click**: up to 8, each with a label in both languages. Only these are shown, and only as text: nothing the source sends is treated as markup;
- the **colours** and **opacity**, **Shown from zoom** (12 for objects if left empty) and the **attribution**;
- **Who sees the layer**: signed-in people if left empty. Someone the layer isn't shown to doesn't see it in the legend, and the portal refuses it if they ask for it directly.

The portal asks a source only for the part of the map in view, up to 5,000 objects at a time. When there are more, the map says "Zoom in to see all the objects." If a source doesn't answer within 10 seconds, or fails, it shows in the legend as **Unavailable now** with **Try again**. The rest of the map keeps working, and the page doesn't fail.

## A map on a page

On [Pages](/portal/console/pages/#the-portals-widgets), add **Map** with **Add a widget…**. Then set:

- **Data model** and **Location field**. Only models with a location are offered;
- **What it shows**: **The record the page opens**, or **The model's records**. Records follow each viewer's access: a map never shows, or counts, a record the person may not see;
- **Base maps offered** and **Base map at first**. If you tick none, every base map is offered;
- **Layers offered** and **Layers on at first**;
- **Height**, from 200 to 1,200 pixels;
- **Fields shown on a click**: up to 8, none of them a link.

A record's page gets the record from its address: `?record=<id>`, or the address a listing's **Open** makes. A map of the model's records shows up to 5,000 objects. Past that, it asks people to narrow the filters: "Too many records for the map: narrow the filters."

![The units on a map of Romania, a marker in each county, a window with the unit's fields, and a legend that says the parcels show from zoom 12.](../../../../assets/screenshots/portal-maps-widget-records.png)

A [listing](/portal/sites/listings/) can show the same map above its table. Tick **Show the map too**, and the map follows the listing's search and filters.

![A listing of units with a filter on the county set to Cluj: the map above shows the two units of Cluj, and the table under it their coordinates and the service area as Polygon, 5 vertices.](../../../../assets/screenshots/portal-maps-listing.png)

### Layers in the work of a case

You can put the Map widget on the page of a record or of a case being handled. The person working on it then sees the file's place and the outside layers on one map, for example the parcels around the point.

![The same map with the parcels layer drawn over it, a window with the attributes of one parcel, and, in the legend, the Water network layer which does not answer: Unavailable now and Try again.](../../../../assets/screenshots/portal-maps-widget-layers.png)

A page that shows a case gets the record from its address, as above, so link to it with `?record=<id>`.

## Save the map automatically

A location field can save a picture or a PDF of its map on its own. On the field, tick **Save the map automatically** (see the model editor above) and choose:

- **When**: each time the place changes, and/or when the record moves into a state. For states, tick the model's states that should save a map. The model needs [states](/portal/sites/data-models/) for this, and without them the option is off;
- **Format**: **PDF, A4**, or **PNG** with its size, from 800×600 to 3000×2000 pixels;
- **Folder**, which must be a secure folder. A public folder is refused when you save the model, because it would expose the map of every record;
- **Base map** and **Layers included**.

The file is made after the record is saved and **never holds the save up**. If the place is saved again before its map is made, you get one map, of the newest place. The file is named `<model>-<record id>-harta-<yyyymmdd-hhmmss>.<png or pdf>`. Every save that asks for a map makes a new file, and the old files stay, as proof of what each map showed.

![A saved map: the title and the time at the top, OpenStreetMap with the parcels layer over it and the unit's place marked in red, a scale and a north arrow, and under the map the coordinates, the sources and the portal's name.](../../../../assets/screenshots/portal-maps-saved-file.png)

A map holds:

- the base map and the chosen layers, centred on the place, which is marked;
- a scale and a north arrow;
- the coordinates (for a polygon, its centre and its number of points);
- the sources' attributions, the date and time, the record's title and the portal's name.

Its text is in the default language of the portal's first site. A PDF is one A4 page, and a file is at most 10 MB.

![A unit's page, with the maps saved of it: Generate again, and the files saved, newest first.](../../../../assets/screenshots/portal-maps-saved.png)

On the record's page, the map lists the saved files to people who may open the folder. If a map can't be made, the portal tries again, three times in all. If it still fails, the page says "The map could not be saved", gives the reason, and offers **Generate again**. A person can ask for a map of one record ten times an hour. When a portal already has 500 maps waiting (say, after importing many records), the next ones say that too many were asked for at once, and have to be asked for again from the record's page.

If a layer or the base map doesn't answer while the map is being made, the file is made without it and says so on the map ("The layer … could not be read at …"). Without a base map, the place is drawn on white with its coordinates.

### The action Save a map

[Forms, flows, endpoints and jobs](/portal/sites/actions/) can do the same with the action **Save a map**, in the **Documents** section. It saves the map of one record, or of a place you give the action, into a folder the run may write to. It returns where the file is and which layers couldn't be read. A job that saves the maps of fifty records makes fifty files. Like every extension action, it counts toward the limit of 20 extension actions per run. See [Document actions](/portal/sites/document-actions/#save-a-map).

## Limits

- 5,000 objects on a map, and 5,000 per layer request.
- 20 base maps and 50 layers.
- A source that doesn't answer within 10 seconds counts as "unavailable". The portal keeps a base map's tiles for an hour. When a map is being saved, its sources get 90 seconds in all. Anything that hasn't arrived by then is left out, and the map says so.
- From one address: 300 requests a minute for layer objects or information, and 1,500 for tiles. Requests for the places of a model's records: 120 a minute. A map shows at most 100,000 points of the records' places. Past that, narrow the filters.
- A base map's or layer's attribution is plain text and may not contain `<` or `>`.
- A map's files are at most 10 MB, and a map picture is at most 3000×2000 pixels.
- Not covered: searching for an address, drawing on a map outside a location field, routes and distances, and maps that work offline.
