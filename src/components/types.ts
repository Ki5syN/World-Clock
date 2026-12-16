import { type SubmitEvent } from "react";

export interface CityOption {
  name: string;
  country: string;
  timeZone: string;
  offsetLabel: string;
}

export interface WorldClockFormProps {
  mode: "vintage" | "modern";
  handleAddVintage?: (event: SubmitEvent<HTMLFormElement>) => void;
  handleAddModern?: (event: SubmitEvent<HTMLFormElement>) => void;
}

interface BaseClockItem {
  id: string;
  cityName: string;
}

export interface VintageClockItem extends BaseClockItem {
  offset: number;
}

export interface ModernClockItem extends BaseClockItem {
  timeZone: string;
}

export type ClockItem = VintageClockItem | ModernClockItem;

export interface WorldClockListProps {
  mode: "vintage" | "modern";
  clocks: ClockItem[];
  onClose: (id: string) => void;
}

export type SegmentId = "a" | "b" | "c" | "d" | "e" | "f" | "g";
