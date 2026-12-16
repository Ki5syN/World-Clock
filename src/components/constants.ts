import type { CityOption, SegmentId } from "./types";

export const MODERN_CITIES: CityOption[] = [
  {
    name: "Москва",
    country: "Россия",
    timeZone: "Europe/Moscow",
    offsetLabel: "UTC +3",
  },
  {
    name: "Лондон",
    country: "Великобритания",
    timeZone: "Europe/London",
    offsetLabel: "UTC 0",
  },
  {
    name: "Нью-Йорк",
    country: "США",
    timeZone: "America/New_York",
    offsetLabel: "UTC -5",
  },
  {
    name: "Токио",
    country: "Япония",
    timeZone: "Asia/Tokyo",
    offsetLabel: "UTC +9",
  },
  {
    name: "Шанхай",
    country: "Китай",
    timeZone: "Asia/Shanghai",
    offsetLabel: "UTC +8",
  },
  {
    name: "Дубай",
    country: "ОАЭ",
    timeZone: "Asia/Dubai",
    offsetLabel: "UTC +4",
  },
  {
    name: "Париж",
    country: "Франция",
    timeZone: "Europe/Paris",
    offsetLabel: "UTC +1",
  },
  {
    name: "Сидней",
    country: "Австралия",
    timeZone: "Australia/Sydney",
    offsetLabel: "UTC +11",
  },
  {
    name: "Лос-Анджелес",
    country: "США",
    timeZone: "America/Los_Angeles",
    offsetLabel: "UTC -8",
  },
];

export const STORAGE_KEYS = {
  vintage: "world-clock:vintage",
  modern: "world-clock:modern",
};

export const SEGMENT_PATHS: Record<SegmentId, string> = {
  a: "M5.58489 0L2.79248 2.79239L11.1697 11.1696H64.2066L72.5838 2.79239L69.7914 0H5.58489Z",
  b: "M72.5837 5.26721L64.2065 13.6444V54.9047L72.5837 63.2819L75.3761 60.4895V8.06895L72.5837 5.26721Z",
  c: "M72.5837 123.454L64.2065 115.086V73.8257L72.5837 65.4485L75.3761 68.2409V120.671L72.5837 123.454Z",
  d: "M5.58489 128.731L2.79248 125.938L11.1697 117.561H64.2066L72.5838 125.938L69.7914 128.731H5.58489Z",
  e: "M2.7924 123.454L11.1696 115.086V73.8258L2.7924 65.4486L0 68.241V120.671L2.7924 123.454Z",
  f: "M2.7924 5.26733L11.1696 13.6445V54.9048L2.7924 63.282L0 60.4896V8.06907L2.7924 5.26733Z",
  g: "M5.58496 64.2159L11.1698 58.6217H64.2067L69.7915 64.2159L64.2067 69.7913H11.1698L5.58496 64.2159Z",
};

export const ALL_SEGMENTS: SegmentId[] = ["a", "b", "c", "d", "e", "f", "g"];

export const DIGIT_MAP: Record<string, SegmentId[]> = {
  "0": ["a", "b", "c", "d", "e", "f"],
  "1": ["b", "c"],
  "2": ["a", "b", "g", "e", "d"],
  "3": ["a", "b", "g", "c", "d"],
  "4": ["f", "g", "b", "c"],
  "5": ["a", "f", "g", "c", "d"],
  "6": ["a", "f", "g", "e", "c", "d"],
  "7": ["a", "b", "c"],
  "8": ["a", "b", "c", "d", "e", "f", "g"],
  "9": ["a", "b", "c", "d", "f", "g"],
};

export const TICKS = Array.from({ length: 60 }, (_, i) => i);
