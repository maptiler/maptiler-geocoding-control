import type { MapTilerMarkerElementOptions, MapTilerMarkerSVGOptions, Marker, Map as SDKMap } from "@maptiler/sdk";

import type { Feature, Worldview } from "../types.js";
import type { MaplibreglGeocodingControlOptions } from "./maplibregl-options.js";

export type MaptilerGeocodingControlOptions = Omit<MaplibreglGeocodingControlOptions, "apiKey" | "marker" | "showResultMarkers" | "worldview"> & {
  /**
   * Maptiler API key.
   *
   * Default: The same API key as the connected map uses.
   */
  apiKey?: string;

  /**
   * Marker to be added to the map at the location of the user-selected result using a default set of Marker options.
   *
   * - If `true` or `undefined` then a default marker will be used.
   * - If the value is an object then the [Marker](https://docs.maptiler.com/sdk-js/api/markers/#marker) will be constructed using it as the options.
   * - If the value is a function then it can return instance of the [Marker](https://docs.maptiler.com/sdk-js/api/markers/#marker).
   *   Function can accept `Feature` as a parameter which is `undefined` for the reverse location marker.
   * - If `false` or `null` then no marker will be added to the map.
   *
   * Default value is `true`.
   */
  marker?: null | boolean | MapTilerMarkerElementOptions | MapTilerMarkerSVGOptions | ((map: SDKMap, feature?: Feature) => undefined | null | Marker);

  /**
   * Marker be added to the map at the location the geocoding results.
   *
   * - If `true` or `undefined` then a default marker will be used.
   * - If the value is an object then the [Marker](https://docs.maptiler.com/sdk-js/api/markers/#marker) will be constructed using it as the options.
   * - If the value is a function then it can return instance of the [Marker](https://docs.maptiler.com/sdk-js/api/markers/#marker).
   *   In this case the default pop-up won't be added to the marker.
   *   Function can accept `Feature` as a parameter.
   * - If `false` or `null` then no marker will be added to the map.
   *
   * Default value is `true`.
   */
  showResultMarkers?: null | boolean | MapTilerMarkerElementOptions | MapTilerMarkerSVGOptions | ((map: SDKMap, feature: Feature) => undefined | null | Marker);

  /**
   * Specifies whether the geocoder runs with a session logic.
   * A "session" is started at the initialization of the MapTiler SDK and finished when
   * the browser page is being closed or refreshed.
   * When this option is enabled, extra URL param `mtsid` is added to queries
   * to the MapTiler Cloud API. This allows MapTiler to enable "session based billing".
   *
   * Default: `true`.
   */
  session?: boolean;

  /**
   * Some of the geographical boundaries and names are disputed. When worldview option is
   * selected, the Geocoding API responses will be aligned with the borders and names recognized
   * by the selected country. This affects filtering by country, the context returned with
   * the given feature and also some of the labels (e.g., Gulf of Mexico vs. Gulf of America).
   *
   * Available options:
   * - Lower-case ISO 3166-1 alpha-2 country code: Use the worldview of that country (supported countries:
   *                                               ae at be ca ch cz de es fi fr gb ie it jp kr kw pl us)
   * - `"auto"`: Automatically determine the worldview by the location of the client
   * - `undefined`: Use the current worldview of the underlying map. If no worldview is set there, it is not one of
   *                the supported countries above (e.g. `"in"`), or the used SDK version does not support worldviews,
   *                do not use any particular worldview (disputed areas are returned without country information,
   *                countries with disputed borders are returned without full geometry)
   *
   * Default: `undefined` (worldview used by map or no worldview).
   */
  worldview?: Worldview;
};

export { DEFAULT_GEOMETRY_STYLE, RESULT_LAYER_FILL, RESULT_LAYER_LINE, RESULT_SOURCE, ZOOM_DEFAULTS, type FullGeometryStyle } from "./maplibregl-options.js";
