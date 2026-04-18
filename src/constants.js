export const API_URL = {
  BASE: import.meta.env.VITE_REACT_APP_API_URL_BASE,
  STATIONS: "stations",
  SHORTEST_PATH: "shortestPath",
};

export const SIMPLE_FORM_TYPES = [
  { value: "novice", label: "Novice" },
  { value: "regular", label: "Regular" },
]

export const WEIGHT_TYPES = [
  { value: "distance", label: "Distance" },
  { value: "runtime", label: "Runtime" },
  { value: "fixed", label: "Fixed" },
];

export const RESULT_TYPES = [
  { value: "summary", label: "Summary" },
  { value: "allstops", label: "All Stops" },
];

export const LINE_COLOURS = {
  bakerloo: '#B36305',
  central: '#E32017',
  circle: '#FFD300',
  district: '#00782A',
  hammersmithandcity: '#F3A9BB',
  jubilee: '#A0A5A9',
  metropolitan: '#9B0056',
  northern: '#000000',
  picadilly: '#003688',
  victoria: '#0098D4',
  waterlooandcity: '#95CDBA',
  default: '#9C9652', // slate gray fallback
}
