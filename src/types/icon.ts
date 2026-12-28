export type IconCategory =
  | 'Finance & Ledger'
  | 'Systems & Windows'
  | 'Documents & Data'
  | 'Architecture & Geometry'
  | 'Developer Tools'
  | 'Editorial & Emblems'
  | 'Golf & Practice';

export type ImkIconCategory =
  | 'Primary Sidebar Navigation'
  | 'Shell, Search & Links'
  | 'Actions & Controls'
  | 'Mail, Notes & Contacts'
  | 'Saved States & Security'
  | 'Calendar Metadata'
  | 'Weather Conditions';

export type LibraryMode = 'all' | 'editorial' | 'imk';

export type StrokePreset = 'light' | 'regular' | 'bold';

export type PngSize = 64 | 256 | 512;

export type SvgColorToken =
  | 'none'
  | 'ink'
  | 'paper'
  | 'stone'
  | 'accent';

export type SvgPrimitiveTag =
  | 'rect'
  | 'circle'
  | 'ellipse'
  | 'line'
  | 'polyline'
  | 'polygon'
  | 'path';

export interface SvgPrimitiveAttrs {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  rx?: number;
  ry?: number;
  cx?: number;
  cy?: number;
  r?: number;
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  points?: string;
  d?: string;
  fill?: SvgColorToken;
  fillOpacity?: number;
  stroke?: SvgColorToken;
  strokeOpacity?: number;
  strokeWidth?: number;
  strokeLinecap?: 'round' | 'butt' | 'square';
  strokeLinejoin?: 'round' | 'miter' | 'bevel';
  strokeDasharray?: string;
}

export interface SvgPrimitive {
  tag: SvgPrimitiveTag;
  attrs: SvgPrimitiveAttrs;
}

export interface IconDefinition {
  id: string;
  name: string;
  category: IconCategory;
  keywords: string[];
  description: string;
  isSeed?: boolean;
  originNote?: string;
  baseStrokeWidth: number;
  primitives: SvgPrimitive[];
}

export interface IconRenderOptions {
  accentEnabled: boolean;
  strokePreset: StrokePreset;
}

export interface ResolvedIconPalette {
  ink: string;
  paper: string;
  stone: string;
  accent: string;
  strokeScale: number;
}

export interface ImkIconDefinition {
  name: string;
  category: ImkIconCategory;
  description: string;
  keywords: string[];
  baseStrokeWidth: number;
  primitives: SvgPrimitive[];
}

export interface ImkColorRole {
  label: string;
  hex: string;
  role: string;
}

export interface ImkRelatedPair {
  title: string;
  names: string[];
  note: string;
}
