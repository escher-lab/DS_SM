import type { IconCategory, IconDefinition } from '../types/icon';

export const ICON_CATEGORIES: IconCategory[] = [
  'Finance & Ledger',
  'Systems & Windows',
  'Documents & Data',
  'Architecture & Geometry',
  'Developer Tools',
  'Editorial & Emblems',
  'Golf & Practice',
];

export const ICONS: IconDefinition[] = [
  // =========================================================================
  // SEED LIBRARY (5 existing custom inline SVG icons preserved verbatim)
  // =========================================================================
  {
    id: 'money-ledger',
    name: 'Money Ledger',
    category: 'Finance & Ledger',
    keywords: ['ledger', 'accounting', 'money', 'coins', 'bills', 'trend', 'balance'],
    description: 'Double-entry ledger sheet with subtle grid, trend line, stacked currency bills, and coin columns.',
    isSeed: true,
    originNote: 'Seed motif · ledger sheet',
    baseStrokeWidth: 1.3,
    primitives: [
      { tag: 'rect', attrs: { x: 6.5, y: 4, width: 31, height: 30, rx: 2, fill: 'stone', stroke: 'ink' } },
      { tag: 'rect', attrs: { x: 9, y: 6.5, width: 26, height: 22, rx: 1, fill: 'paper', stroke: 'ink', strokeWidth: 1 } },
      // Ledger grid lines
      { tag: 'line', attrs: { x1: 15.5, y1: 6.5, x2: 15.5, y2: 28.5, stroke: 'ink', strokeWidth: 0.75, strokeOpacity: 0.25 } },
      { tag: 'line', attrs: { x1: 22, y1: 6.5, x2: 22, y2: 28.5, stroke: 'ink', strokeWidth: 0.75, strokeOpacity: 0.25 } },
      { tag: 'line', attrs: { x1: 28.5, y1: 6.5, x2: 28.5, y2: 28.5, stroke: 'ink', strokeWidth: 0.75, strokeOpacity: 0.25 } },
      { tag: 'line', attrs: { x1: 9, y1: 12, x2: 35, y2: 12, stroke: 'ink', strokeWidth: 0.75, strokeOpacity: 0.25 } },
      { tag: 'line', attrs: { x1: 9, y1: 17.5, x2: 35, y2: 17.5, stroke: 'ink', strokeWidth: 0.75, strokeOpacity: 0.25 } },
      { tag: 'line', attrs: { x1: 9, y1: 23, x2: 35, y2: 23, stroke: 'ink', strokeWidth: 0.75, strokeOpacity: 0.25 } },
      // Upward trend line
      { tag: 'polyline', attrs: { points: '10.5,24.5 16.5,16.5 23.5,20.5 29,11', fill: 'none', stroke: 'accent', strokeWidth: 1.65 } },
      { tag: 'circle', attrs: { cx: 29, cy: 11, r: 1.2, fill: 'accent', stroke: 'accent' } },
      // Bottom-left stacked currency bills
      { tag: 'rect', attrs: { x: 4, y: 32, width: 21.5, height: 6.5, rx: 1, fill: 'stone', stroke: 'ink' } },
      { tag: 'rect', attrs: { x: 4, y: 29.5, width: 21.5, height: 6.5, rx: 1, fill: 'accent', fillOpacity: 0.2, stroke: 'accent' } },
      { tag: 'ellipse', attrs: { cx: 14.75, cy: 32.75, rx: 2.6, ry: 1.6, fill: 'paper', stroke: 'accent', strokeWidth: 1 } },
      // Bottom-right tall coin stack
      { tag: 'ellipse', attrs: { cx: 35, cy: 33.5, rx: 5, ry: 1.9, fill: 'stone', stroke: 'ink' } },
      { tag: 'ellipse', attrs: { cx: 35, cy: 30.2, rx: 5, ry: 1.9, fill: 'stone', stroke: 'ink' } },
      { tag: 'ellipse', attrs: { cx: 35, cy: 26.9, rx: 5, ry: 1.9, fill: 'stone', stroke: 'ink' } },
      { tag: 'ellipse', attrs: { cx: 35, cy: 23.6, rx: 5, ry: 1.9, fill: 'stone', stroke: 'ink' } },
      { tag: 'ellipse', attrs: { cx: 35, cy: 20.3, rx: 5, ry: 1.9, fill: 'paper', stroke: 'ink' } },
      // Companion foreground coin stack
      { tag: 'ellipse', attrs: { cx: 29.2, cy: 36.8, rx: 5, ry: 1.9, fill: 'stone', stroke: 'ink' } },
      { tag: 'ellipse', attrs: { cx: 29.2, cy: 33.8, rx: 5, ry: 1.9, fill: 'stone', stroke: 'ink' } },
      { tag: 'ellipse', attrs: { cx: 29.2, cy: 30.8, rx: 5, ry: 1.9, fill: 'paper', stroke: 'ink' } },
    ],
  },
  {
    id: 'caravel-ship',
    name: 'Caravel Ship',
    category: 'Editorial & Emblems',
    keywords: ['ship', 'caravel', 'galleon', 'sails', 'voyage', 'ocean', 'maritime'],
    description: 'Old-world caravel silhouette with billowing square sails, pennant, high-stern hull, and waterline waves.',
    isSeed: true,
    originNote: 'Seed motif · caravel emblem',
    baseStrokeWidth: 1.35,
    primitives: [
      // Masts & bowsprit
      { tag: 'line', attrs: { x1: 18, y1: 6, x2: 18, y2: 24, stroke: 'ink' } },
      { tag: 'line', attrs: { x1: 28.5, y1: 9.5, x2: 28.5, y2: 23.5, stroke: 'ink' } },
      { tag: 'line', attrs: { x1: 33.5, y1: 22.5, x2: 39.5, y2: 18, stroke: 'ink' } },
      // Masthead pennant
      { tag: 'polygon', attrs: { points: '18,6 22.8,7.6 18,9.2', fill: 'accent', fillOpacity: 0.25, stroke: 'accent' } },
      // Billowing square sails
      { tag: 'path', attrs: { d: 'M13.5 10.2 C16.5 11 19.5 11 22.5 10.2 C23.8 12.2 23.8 13.6 22.5 15.2 C19.5 15.8 16.5 15.8 13.5 15.2 C14.7 13.6 14.7 12.2 13.5 10.2 Z', fill: 'paper', stroke: 'ink' } },
      { tag: 'path', attrs: { d: 'M12 16.8 C15.8 17.8 20.2 17.8 24 16.8 C25.5 19.3 25.5 21 24 23 C20.2 23.8 15.8 23.8 12 23 C13.4 21 13.4 19.3 12 16.8 Z', fill: 'paper', stroke: 'ink' } },
      { tag: 'path', attrs: { d: 'M25 13.2 C27.2 14 29.8 14 32 13.2 C33.3 16.2 33.3 18.6 32 21.4 C29.6 22.1 27.2 22.1 25 21.4 C26.2 18.6 26.2 16.2 25 13.2 Z', fill: 'paper', stroke: 'ink' } },
      // Foresail / jib
      { tag: 'polygon', attrs: { points: '28.5,11 38,19 31.5,22', fill: 'accent', fillOpacity: 0.2, stroke: 'accent' } },
      // High-stern hull
      { tag: 'path', attrs: { d: 'M7 20 L12 21.2 L12.8 24 L29 24 L31 22 L35 21.5 L31.5 31.5 L10.5 31.5 Z', fill: 'stone', stroke: 'ink' } },
      { tag: 'line', attrs: { x1: 9, y1: 27.2, x2: 32.2, y2: 27.2, stroke: 'ink', strokeWidth: 1, strokeOpacity: 0.65 } },
      // Waterline waves
      { tag: 'path', attrs: { d: 'M5.5 32.5 Q9.8 30.7 14 32.5 T22.5 32.5 T31 32.5 T38.5 32.5', fill: 'none', stroke: 'accent' } },
      { tag: 'path', attrs: { d: 'M9.5 36.5 Q13.8 35 18 36.5 T26.5 36.5 T34.5 36.5', fill: 'none', stroke: 'accent', strokeOpacity: 0.7 } },
    ],
  },
  {
    id: 'profile-dossier',
    name: 'Profile Dossier',
    category: 'Documents & Data',
    keywords: ['profile', 'dossier', 'person', 'card', 'identity', 'record', 'bio'],
    description: 'Editorial framed person dossier with offset backing sheet, blue-tinted portrait window, and summary rules.',
    isSeed: true,
    originNote: 'Seed motif · dossier card',
    baseStrokeWidth: 1.35,
    primitives: [
      { tag: 'rect', attrs: { x: 10.5, y: 7.5, width: 26.5, height: 31.5, rx: 2.5, fill: 'stone', stroke: 'ink' } },
      { tag: 'rect', attrs: { x: 7, y: 5, width: 26.5, height: 31.5, rx: 2.5, fill: 'paper', stroke: 'ink' } },
      // Portrait window fill
      { tag: 'rect', attrs: { x: 10.25, y: 8.25, width: 20, height: 19.5, rx: 1.5, fill: 'accent', fillOpacity: 0.12, stroke: 'accent', strokeWidth: 1.15 } },
      // Bust
      { tag: 'path', attrs: { d: 'M12.6 27.75 C13.1 23.9 15.8 22.1 18.7 21.8 L18.7 19.5 H21.8 L21.8 21.8 C24.7 22.1 27.4 23.9 27.9 27.75 Z', fill: 'paper', stroke: 'ink' } },
      { tag: 'polyline', attrs: { points: '17.7,22 20.25,25.4 22.8,22', fill: 'none', stroke: 'accent', strokeWidth: 1.15 } },
      { tag: 'circle', attrs: { cx: 20.25, cy: 15.8, r: 3.9, fill: 'stone', stroke: 'ink' } },
      // Crisp frame over bust edge
      { tag: 'rect', attrs: { x: 10.25, y: 8.25, width: 20, height: 19.5, rx: 1.5, fill: 'none', stroke: 'accent', strokeWidth: 1.15 } },
      // Summary lines
      { tag: 'line', attrs: { x1: 10.5, y1: 30.8, x2: 29.5, y2: 30.8, stroke: 'ink' } },
      { tag: 'line', attrs: { x1: 10.5, y1: 33.6, x2: 23.5, y2: 33.6, stroke: 'accent' } },
    ],
  },
  {
    id: 'penrose-tribar',
    name: 'Penrose Tribar',
    category: 'Architecture & Geometry',
    keywords: ['tribar', 'triangle', 'impossible', 'penrose', 'escher', 'geometry', 'paradox'],
    description: 'Impossible three-beam Penrose triangle rendered in paper highlight, warm stone shadow, and blue base tint.',
    isSeed: true,
    originNote: 'Seed motif · impossible triangle',
    baseStrokeWidth: 1.3,
    primitives: [
      { tag: 'polygon', attrs: { points: '22,6 37,32 7,32', fill: 'none', stroke: 'ink', strokeOpacity: 0.25 } },
      { tag: 'polygon', attrs: { points: '22,6 26.5,14 14.5,35 7,32', fill: 'paper', stroke: 'ink' } },
      { tag: 'polygon', attrs: { points: '22,6 37,32 29.5,35 19.5,17.5', fill: 'stone', stroke: 'ink' } },
      { tag: 'polygon', attrs: { points: '7,32 37,32 33,37 11,37', fill: 'accent', fillOpacity: 0.25, stroke: 'accent' } },
    ],
  },
  {
    id: 'isometric-cube',
    name: 'Isometric Cube',
    category: 'Architecture & Geometry',
    keywords: ['cube', 'isometric', 'escher', 'cutout', 'depth', 'favicon', 'geometry'],
    description: 'Isometric cube with inverted inner depth cutout, scaled cleanly from the original 64×64 favicon mark.',
    isSeed: true,
    originNote: 'Seed motif · scaled from 64×64',
    baseStrokeWidth: 1.3,
    primitives: [
      // Outer isometric cube (scaled 0.6875 from 64×64 to 44×44)
      { tag: 'polygon', attrs: { points: '22,2.75 38.67,12.38 22,22 5.33,12.38', fill: 'paper', stroke: 'ink' } },
      { tag: 'polygon', attrs: { points: '5.33,12.38 22,22 22,41.25 5.33,31.63', fill: 'stone', stroke: 'ink' } },
      { tag: 'polygon', attrs: { points: '22,22 38.67,12.38 38.67,31.63 22,41.25', fill: 'accent', stroke: 'ink' } },
      // Inner inverted depth cutout
      { tag: 'polygon', attrs: { points: '22,13.06 29.74,17.53 22,22 14.26,17.53', fill: 'accent', stroke: 'ink', strokeWidth: 1.15 } },
      { tag: 'polygon', attrs: { points: '22,22 14.26,17.53 14.26,26.47 22,30.94', fill: 'ink', stroke: 'ink', strokeWidth: 1.15 } },
      { tag: 'polygon', attrs: { points: '22,22 29.74,17.53 29.74,26.47 22,30.94', fill: 'paper', stroke: 'ink', strokeWidth: 1.15 } },
      // Crisp outer contour
      { tag: 'polygon', attrs: { points: '22,2.75 38.67,12.38 38.67,31.63 22,41.25 5.33,31.63 5.33,12.38', fill: 'none', stroke: 'ink', strokeWidth: 1.5 } },
    ],
  },

  // =========================================================================
  // FINANCE & LEDGER (3 additional matching icons)
  // =========================================================================
  {
    id: 'balance-scale',
    name: 'Balance Scale',
    category: 'Finance & Ledger',
    keywords: ['balance', 'scale', 'equity', 'debit', 'credit', 'audit', 'weight'],
    description: 'Double-entry balance beam resting on a stepped stone plinth with blue fulcrum and suspended pans.',
    baseStrokeWidth: 1.35,
    primitives: [
      // Base shadow & plinth
      { tag: 'rect', attrs: { x: 11.5, y: 34.5, width: 21, height: 4.5, rx: 1.2, fill: 'stone', stroke: 'ink' } },
      { tag: 'rect', attrs: { x: 15, y: 31.5, width: 14, height: 3, rx: 1, fill: 'paper', stroke: 'ink' } },
      // Center column
      { tag: 'line', attrs: { x1: 22, y1: 10.5, x2: 22, y2: 31.5, stroke: 'ink' } },
      // Beam
      { tag: 'line', attrs: { x1: 8.5, y1: 12.5, x2: 35.5, y2: 12.5, stroke: 'ink', strokeWidth: 1.4 } },
      // Left suspension cords & pan
      { tag: 'line', attrs: { x1: 10, y1: 12.5, x2: 6, y2: 23.5, stroke: 'ink', strokeWidth: 1 } },
      { tag: 'line', attrs: { x1: 10, y1: 12.5, x2: 14, y2: 23.5, stroke: 'ink', strokeWidth: 1 } },
      { tag: 'path', attrs: { d: 'M5 23.5 Q10 29 15 23.5 Z', fill: 'stone', stroke: 'ink' } },
      // Right suspension cords & accented pan
      { tag: 'line', attrs: { x1: 34, y1: 12.5, x2: 30, y2: 23.5, stroke: 'ink', strokeWidth: 1 } },
      { tag: 'line', attrs: { x1: 34, y1: 12.5, x2: 38, y2: 23.5, stroke: 'ink', strokeWidth: 1 } },
      { tag: 'path', attrs: { d: 'M29 23.5 Q34 29 39 23.5 Z', fill: 'accent', fillOpacity: 0.2, stroke: 'accent' } },
      // Fulcrum ring & finial
      { tag: 'circle', attrs: { cx: 22, cy: 12.5, r: 2.8, fill: 'paper', stroke: 'accent', strokeWidth: 1.4 } },
      { tag: 'circle', attrs: { cx: 22, cy: 7.5, r: 1.5, fill: 'accent', stroke: 'accent', strokeWidth: 1 } },
    ],
  },
  {
    id: 'invoice-receipt',
    name: 'Invoice Receipt',
    category: 'Finance & Ledger',
    keywords: ['invoice', 'receipt', 'bill', 'statement', 'expense', 'payment', 'tax'],
    description: 'Notched receipt slip layered over a stone shadow plate with itemized rows and blue total block.',
    baseStrokeWidth: 1.35,
    primitives: [
      // Backing shadow slip
      { tag: 'path', attrs: { d: 'M12.5 7.5 H35.5 V37.5 L31.7 35 L27.8 37.5 L24 35 L20.2 37.5 L16.3 35 L12.5 37.5 Z', fill: 'stone', stroke: 'ink' } },
      // Foreground receipt
      { tag: 'path', attrs: { d: 'M8.5 5 H31.5 V35 L27.7 32.5 L23.8 35 L20 32.5 L16.2 35 L12.3 32.5 L8.5 35 Z', fill: 'paper', stroke: 'ink' } },
      // Header bar
      { tag: 'rect', attrs: { x: 12, y: 8.5, width: 16, height: 4.5, rx: 1, fill: 'accent', fillOpacity: 0.16, stroke: 'accent', strokeWidth: 1.1 } },
      // Line items
      { tag: 'line', attrs: { x1: 12, y1: 16.5, x2: 22, y2: 16.5, stroke: 'ink' } },
      { tag: 'line', attrs: { x1: 24.5, y1: 16.5, x2: 28, y2: 16.5, stroke: 'ink', strokeOpacity: 0.6 } },
      { tag: 'line', attrs: { x1: 12, y1: 20.5, x2: 20, y2: 20.5, stroke: 'ink' } },
      { tag: 'line', attrs: { x1: 24.5, y1: 20.5, x2: 28, y2: 20.5, stroke: 'ink', strokeOpacity: 0.6 } },
      { tag: 'line', attrs: { x1: 12, y1: 24.5, x2: 21.5, y2: 24.5, stroke: 'ink' } },
      { tag: 'line', attrs: { x1: 24.5, y1: 24.5, x2: 28, y2: 24.5, stroke: 'ink', strokeOpacity: 0.6 } },
      // Total rule & highlight
      { tag: 'line', attrs: { x1: 12, y1: 28.5, x2: 28, y2: 28.5, stroke: 'accent', strokeWidth: 1.4 } },
    ],
  },
  {
    id: 'vault-safe',
    name: 'Vault Safe',
    category: 'Finance & Ledger',
    keywords: ['vault', 'safe', 'treasury', 'bank', 'security', 'reserve', 'lock'],
    description: 'Heavy architectural safe housing with offset depth box, door hinges, spoked dial, and blue locking ring.',
    baseStrokeWidth: 1.35,
    primitives: [
      // Feet
      { tag: 'rect', attrs: { x: 9.5, y: 36, width: 5, height: 3, rx: 0.8, fill: 'stone', stroke: 'ink' } },
      { tag: 'rect', attrs: { x: 29.5, y: 36, width: 5, height: 3, rx: 0.8, fill: 'stone', stroke: 'ink' } },
      // Depth body
      { tag: 'rect', attrs: { x: 8.5, y: 8.5, width: 29, height: 27.5, rx: 2.2, fill: 'stone', stroke: 'ink' } },
      // Front face
      { tag: 'rect', attrs: { x: 6, y: 6, width: 29, height: 27.5, rx: 2.2, fill: 'paper', stroke: 'ink' } },
      // Inner door bevel
      { tag: 'rect', attrs: { x: 9.5, y: 9.5, width: 22, height: 20.5, rx: 1.4, fill: 'none', stroke: 'ink', strokeWidth: 1, strokeOpacity: 0.45 } },
      // Hinges
      { tag: 'rect', attrs: { x: 5.2, y: 11.5, width: 2.6, height: 4.5, rx: 0.6, fill: 'stone', stroke: 'ink', strokeWidth: 1 } },
      { tag: 'rect', attrs: { x: 5.2, y: 23.5, width: 2.6, height: 4.5, rx: 0.6, fill: 'stone', stroke: 'ink', strokeWidth: 1 } },
      // Lock dial
      { tag: 'circle', attrs: { cx: 21.5, cy: 19.75, r: 6.2, fill: 'accent', fillOpacity: 0.14, stroke: 'accent', strokeWidth: 1.3 } },
      { tag: 'circle', attrs: { cx: 21.5, cy: 19.75, r: 2.2, fill: 'paper', stroke: 'ink', strokeWidth: 1.2 } },
      { tag: 'line', attrs: { x1: 21.5, y1: 13.55, x2: 21.5, y2: 17.55, stroke: 'accent', strokeWidth: 1.2 } },
      { tag: 'line', attrs: { x1: 21.5, y1: 21.95, x2: 21.5, y2: 25.95, stroke: 'accent', strokeWidth: 1.2 } },
      { tag: 'line', attrs: { x1: 15.3, y1: 19.75, x2: 19.3, y2: 19.75, stroke: 'accent', strokeWidth: 1.2 } },
      { tag: 'line', attrs: { x1: 23.7, y1: 19.75, x2: 27.7, y2: 19.75, stroke: 'accent', strokeWidth: 1.2 } },
    ],
  },

  // =========================================================================
  // SYSTEMS & WINDOWS (4 icons)
  // =========================================================================
  {
    id: 'window-frame',
    name: 'Window Frame',
    category: 'Systems & Windows',
    keywords: ['window', 'app', 'desktop', 'ui', 'interface', 'dialog', 'browser'],
    description: 'Layered Swiss desktop window with stone drop shadow plane, rule-divided title bar, and blue active panel.',
    baseStrokeWidth: 1.35,
    primitives: [
      { tag: 'rect', attrs: { x: 8, y: 10, width: 31, height: 26, rx: 2, fill: 'stone', stroke: 'ink' } },
      { tag: 'rect', attrs: { x: 5, y: 7, width: 31, height: 26, rx: 2, fill: 'paper', stroke: 'ink' } },
      // Title bar divider & controls
      { tag: 'line', attrs: { x1: 5, y1: 13.5, x2: 36, y2: 13.5, stroke: 'ink' } },
      { tag: 'circle', attrs: { cx: 9, cy: 10.25, r: 1, fill: 'ink', stroke: 'ink', strokeWidth: 0.6 } },
      { tag: 'circle', attrs: { cx: 12.6, cy: 10.25, r: 1, fill: 'stone', stroke: 'ink', strokeWidth: 0.8 } },
      { tag: 'circle', attrs: { cx: 16.2, cy: 10.25, r: 1, fill: 'accent', stroke: 'accent', strokeWidth: 0.8 } },
      // Content pane blocks
      { tag: 'rect', attrs: { x: 8.5, y: 17, width: 11, height: 12.5, rx: 1, fill: 'accent', fillOpacity: 0.16, stroke: 'accent', strokeWidth: 1.1 } },
      { tag: 'line', attrs: { x1: 22.5, y1: 18.5, x2: 32.5, y2: 18.5, stroke: 'ink' } },
      { tag: 'line', attrs: { x1: 22.5, y1: 22.5, x2: 30, y2: 22.5, stroke: 'ink', strokeOpacity: 0.65 } },
      { tag: 'line', attrs: { x1: 22.5, y1: 26.5, x2: 32.5, y2: 26.5, stroke: 'ink', strokeOpacity: 0.65 } },
    ],
  },
  {
    id: 'layered-stack',
    name: 'Layered Stack',
    category: 'Systems & Windows',
    keywords: ['layers', 'stack', 'architecture', 'planes', 'platform', 'infrastructure'],
    description: 'Three stacked isometric system planes transitioning from warm stone base through paper to blue top surface.',
    baseStrokeWidth: 1.35,
    primitives: [
      { tag: 'polygon', attrs: { points: '22,22 38,29.5 22,37 6,29.5', fill: 'stone', stroke: 'ink' } },
      { tag: 'polygon', attrs: { points: '22,14.5 38,22 22,29.5 6,22', fill: 'paper', stroke: 'ink' } },
      { tag: 'polygon', attrs: { points: '22,7 38,14.5 22,22 6,14.5', fill: 'accent', fillOpacity: 0.2, stroke: 'accent' } },
      // Center vertical alignment guide
      { tag: 'line', attrs: { x1: 22, y1: 14.5, x2: 22, y2: 22, stroke: 'accent', strokeWidth: 1, strokeOpacity: 0.65 } },
      { tag: 'circle', attrs: { cx: 22, cy: 14.5, r: 1.8, fill: 'paper', stroke: 'accent', strokeWidth: 1.2 } },
    ],
  },
  {
    id: 'split-pane',
    name: 'Split Pane',
    category: 'Systems & Windows',
    keywords: ['split', 'pane', 'layout', 'grid', 'tiles', 'sidebar', 'workspace'],
    description: 'Tiling window manager frame with structured navigation column, split rules, and accented primary pane.',
    baseStrokeWidth: 1.35,
    primitives: [
      { tag: 'rect', attrs: { x: 8, y: 9.5, width: 31, height: 27, rx: 2, fill: 'stone', stroke: 'ink' } },
      { tag: 'rect', attrs: { x: 5, y: 6.5, width: 31, height: 27, rx: 2, fill: 'paper', stroke: 'ink' } },
      // Sidebar split
      { tag: 'line', attrs: { x1: 14.5, y1: 6.5, x2: 14.5, y2: 33.5, stroke: 'ink' } },
      // Horizontal split right column
      { tag: 'line', attrs: { x1: 14.5, y1: 20, x2: 36, y2: 20, stroke: 'ink' } },
      // Active quadrant highlight
      { tag: 'rect', attrs: { x: 17, y: 9, width: 16.5, height: 8.5, rx: 1, fill: 'accent', fillOpacity: 0.18, stroke: 'accent', strokeWidth: 1.1 } },
      // Sidebar rows
      { tag: 'line', attrs: { x1: 7.8, y1: 11.5, x2: 11.8, y2: 11.5, stroke: 'ink' } },
      { tag: 'line', attrs: { x1: 7.8, y1: 15.5, x2: 11.8, y2: 15.5, stroke: 'ink', strokeOpacity: 0.55 } },
      { tag: 'line', attrs: { x1: 7.8, y1: 19.5, x2: 11.8, y2: 19.5, stroke: 'ink', strokeOpacity: 0.55 } },
      // Lower right mini-splits
      { tag: 'line', attrs: { x1: 25.25, y1: 20, x2: 25.25, y2: 33.5, stroke: 'ink', strokeWidth: 1, strokeOpacity: 0.5 } },
    ],
  },
  {
    id: 'system-toggle',
    name: 'System Toggle',
    category: 'Systems & Windows',
    keywords: ['toggle', 'switch', 'settings', 'control', 'preferences', 'config'],
    description: 'Dual precision toggle controls seated on a flat machined backplate with one active blue channel.',
    baseStrokeWidth: 1.35,
    primitives: [
      { tag: 'rect', attrs: { x: 6, y: 9, width: 32, height: 11, rx: 5.5, fill: 'accent', fillOpacity: 0.16, stroke: 'accent' } },
      { tag: 'circle', attrs: { cx: 32.5, cy: 14.5, r: 4, fill: 'paper', stroke: 'accent', strokeWidth: 1.35 } },
      { tag: 'line', attrs: { x1: 11, y1: 14.5, x2: 23, y2: 14.5, stroke: 'accent', strokeWidth: 1, strokeOpacity: 0.45 } },
      { tag: 'rect', attrs: { x: 6, y: 24, width: 32, height: 11, rx: 5.5, fill: 'stone', stroke: 'ink' } },
      { tag: 'circle', attrs: { cx: 11.5, cy: 29.5, r: 4, fill: 'paper', stroke: 'ink', strokeWidth: 1.35 } },
      { tag: 'line', attrs: { x1: 21, y1: 29.5, x2: 33, y2: 29.5, stroke: 'ink', strokeWidth: 1, strokeOpacity: 0.3 } },
    ],
  },

  // =========================================================================
  // DOCUMENTS & DATA (3 additional matching icons)
  // =========================================================================
  {
    id: 'schema-table',
    name: 'Schema Table',
    category: 'Documents & Data',
    keywords: ['table', 'schema', 'database', 'spreadsheet', 'rows', 'columns', 'sql'],
    description: 'Structured relational table with stone backing sheet, blue-tinted header row, and subtle inner hairlines.',
    baseStrokeWidth: 1.35,
    primitives: [
      { tag: 'rect', attrs: { x: 8.5, y: 8.5, width: 30, height: 29.5, rx: 2, fill: 'stone', stroke: 'ink' } },
      { tag: 'rect', attrs: { x: 5.5, y: 5.5, width: 30, height: 29.5, rx: 2, fill: 'paper', stroke: 'ink' } },
      // Blue tinted header band
      { tag: 'rect', attrs: { x: 5.5, y: 5.5, width: 30, height: 7.5, rx: 2, fill: 'accent', fillOpacity: 0.18, stroke: 'accent' } },
      // Row dividers
      { tag: 'line', attrs: { x1: 5.5, y1: 18.5, x2: 35.5, y2: 18.5, stroke: 'ink', strokeWidth: 0.9, strokeOpacity: 0.45 } },
      { tag: 'line', attrs: { x1: 5.5, y1: 24, x2: 35.5, y2: 24, stroke: 'ink', strokeWidth: 0.9, strokeOpacity: 0.45 } },
      { tag: 'line', attrs: { x1: 5.5, y1: 29.5, x2: 35.5, y2: 29.5, stroke: 'ink', strokeWidth: 0.9, strokeOpacity: 0.45 } },
      // Column dividers
      { tag: 'line', attrs: { x1: 15.5, y1: 5.5, x2: 15.5, y2: 35, stroke: 'ink', strokeWidth: 0.9, strokeOpacity: 0.45 } },
      { tag: 'line', attrs: { x1: 25.5, y1: 13, x2: 25.5, y2: 35, stroke: 'ink', strokeWidth: 0.9, strokeOpacity: 0.45 } },
      // Key cell dots
      { tag: 'circle', attrs: { cx: 10.5, cy: 15.75, r: 1.1, fill: 'accent', stroke: 'accent', strokeWidth: 0.6 } },
      { tag: 'circle', attrs: { cx: 10.5, cy: 21.25, r: 1.1, fill: 'ink', stroke: 'ink', strokeWidth: 0.6, strokeOpacity: 0.5 } },
      { tag: 'circle', attrs: { cx: 10.5, cy: 26.75, r: 1.1, fill: 'ink', stroke: 'ink', strokeWidth: 0.6, strokeOpacity: 0.5 } },
    ],
  },
  {
    id: 'bar-analytics',
    name: 'Bar Analytics',
    category: 'Documents & Data',
    keywords: ['chart', 'analytics', 'bars', 'metrics', 'report', 'bi', 'statistics'],
    description: 'Framed editorial bar chart with subtle horizontal gridlines, stone/paper bars, and accented peak column.',
    baseStrokeWidth: 1.35,
    primitives: [
      { tag: 'rect', attrs: { x: 8, y: 8.5, width: 30, height: 29, rx: 2, fill: 'stone', stroke: 'ink' } },
      { tag: 'rect', attrs: { x: 5.5, y: 6, width: 30, height: 29, rx: 2, fill: 'paper', stroke: 'ink' } },
      // Subtle gridlines
      { tag: 'line', attrs: { x1: 9, y1: 12.5, x2: 32, y2: 12.5, stroke: 'ink', strokeWidth: 0.75, strokeOpacity: 0.2 } },
      { tag: 'line', attrs: { x1: 9, y1: 18, x2: 32, y2: 18, stroke: 'ink', strokeWidth: 0.75, strokeOpacity: 0.2 } },
      { tag: 'line', attrs: { x1: 9, y1: 23.5, x2: 32, y2: 23.5, stroke: 'ink', strokeWidth: 0.75, strokeOpacity: 0.2 } },
      // Bars
      { tag: 'rect', attrs: { x: 9.5, y: 21.5, width: 4.5, height: 9.5, rx: 0.6, fill: 'stone', stroke: 'ink', strokeWidth: 1.15 } },
      { tag: 'rect', attrs: { x: 15.8, y: 16, width: 4.5, height: 15, rx: 0.6, fill: 'paper', stroke: 'ink', strokeWidth: 1.15 } },
      { tag: 'rect', attrs: { x: 22.1, y: 19, width: 4.5, height: 12, rx: 0.6, fill: 'stone', stroke: 'ink', strokeWidth: 1.15 } },
      { tag: 'rect', attrs: { x: 28.4, y: 10.5, width: 4.5, height: 20.5, rx: 0.6, fill: 'accent', fillOpacity: 0.22, stroke: 'accent', strokeWidth: 1.25 } },
      // Baseline axis
      { tag: 'line', attrs: { x1: 8.5, y1: 31, x2: 33.5, y2: 31, stroke: 'ink', strokeWidth: 1.35 } },
    ],
  },
  {
    id: 'index-folder',
    name: 'Index Folder',
    category: 'Documents & Data',
    keywords: ['folder', 'archive', 'directory', 'collection', 'files', 'index', 'binder'],
    description: 'Tabbed archival folder cradling staggered paper sheets with an accented front index label.',
    baseStrokeWidth: 1.35,
    primitives: [
      // Back folder wall + tab
      { tag: 'path', attrs: { d: 'M5.5 11.5 C5.5 10.1 6.6 9 8 9 H16.5 L19.5 12.5 H36 C37.4 12.5 38.5 13.6 38.5 15 V33.5 C38.5 34.9 37.4 36 36 36 H8 C6.6 36 5.5 34.9 5.5 33.5 Z', fill: 'stone', stroke: 'ink' } },
      // Staggered sheet peeking out
      { tag: 'rect', attrs: { x: 11, y: 14.5, width: 22, height: 10, rx: 1, fill: 'paper', stroke: 'ink', strokeWidth: 1.1 } },
      // Front flap
      { tag: 'rect', attrs: { x: 5.5, y: 18.5, width: 33, height: 17.5, rx: 2, fill: 'paper', stroke: 'ink' } },
      // Index label plate
      { tag: 'rect', attrs: { x: 10, y: 23.5, width: 14, height: 7, rx: 1, fill: 'accent', fillOpacity: 0.16, stroke: 'accent', strokeWidth: 1.1 } },
      { tag: 'line', attrs: { x1: 12.5, y1: 27, x2: 21.5, y2: 27, stroke: 'accent', strokeWidth: 1.1 } },
    ],
  },

  // =========================================================================
  // ARCHITECTURE & GEOMETRY (3 additional matching icons)
  // =========================================================================
  {
    id: 'arch-column',
    name: 'Arch Column',
    category: 'Architecture & Geometry',
    keywords: ['arch', 'portal', 'architecture', 'keystone', 'monument', 'structure'],
    description: 'Classical drafting arch standing on a stepped plinth with stone depth vault and blue keystone wedge.',
    baseStrokeWidth: 1.35,
    primitives: [
      // Outer arch facade
      { tag: 'path', attrs: { d: 'M8 35 V19 A14 14 0 0 1 36 19 V35 Z', fill: 'paper', stroke: 'ink' } },
      // Inner recessed arch wall (depth)
      { tag: 'path', attrs: { d: 'M14 35 V20.5 A8 8 0 0 1 30 20.5 V35 Z', fill: 'stone', stroke: 'ink' } },
      // Inner doorway plane (symmetric around x=22)
      { tag: 'path', attrs: { d: 'M17 35 V21.5 A5 5 0 0 1 27 21.5 V35 Z', fill: 'paper', stroke: 'ink', strokeWidth: 1 } },
      // Keystone
      { tag: 'polygon', attrs: { points: '19.5,5 24.5,5 23.5,12.5 20.5,12.5', fill: 'accent', fillOpacity: 0.25, stroke: 'accent', strokeWidth: 1.25 } },
      // Stepped plinth
      { tag: 'rect', attrs: { x: 5.5, y: 35, width: 33, height: 3.5, rx: 0.8, fill: 'stone', stroke: 'ink' } },
      // Horizontal cornice ticks
      { tag: 'line', attrs: { x1: 8, y1: 19.5, x2: 14, y2: 19.5, stroke: 'ink', strokeWidth: 1 } },
      { tag: 'line', attrs: { x1: 30, y1: 19.5, x2: 36, y2: 19.5, stroke: 'ink', strokeWidth: 1 } },
    ],
  },
  {
    id: 'isometric-stairs',
    name: 'Isometric Stairs',
    category: 'Architecture & Geometry',
    keywords: ['stairs', 'steps', 'isometric', 'escher', 'terrace', 'elevation', 'progress'],
    description: 'Ascending isometric staircase block contrasting bright paper treads, warm stone risers, and blue side wall.',
    baseStrokeWidth: 1.3,
    primitives: [
      // Right vertical side wall
      { tag: 'polygon', attrs: { points: '22,38.5 38,29.5 38,11.5 31,15.5 31,20.5 24,24.5 24,29.5 17,33.5', fill: 'accent', fillOpacity: 0.2, stroke: 'accent' } },
      // Step 1 (lowest)
      { tag: 'polygon', attrs: { points: '6,29.5 13,25.5 24,31.5 17,35.5', fill: 'paper', stroke: 'ink' } },
      { tag: 'polygon', attrs: { points: '6,29.5 17,35.5 17,38.5 6,32.5', fill: 'stone', stroke: 'ink' } },
      // Step 2 (mid)
      { tag: 'polygon', attrs: { points: '13,20.5 20,16.5 31,22.5 24,26.5', fill: 'paper', stroke: 'ink' } },
      { tag: 'polygon', attrs: { points: '13,20.5 24,26.5 24,31.5 13,25.5', fill: 'stone', stroke: 'ink' } },
      // Step 3 (top)
      { tag: 'polygon', attrs: { points: '20,11.5 27,7.5 38,13.5 31,17.5', fill: 'paper', stroke: 'ink' } },
      { tag: 'polygon', attrs: { points: '20,11.5 31,17.5 31,22.5 20,16.5', fill: 'stone', stroke: 'ink' } },
      // Clean riser corner accent
      { tag: 'line', attrs: { x1: 17, y1: 38.5, x2: 38, y2: 26.5, stroke: 'accent', strokeWidth: 1.25 } },
    ],
  },
  {
    id: 'drafting-grid',
    name: 'Drafting Grid',
    category: 'Architecture & Geometry',
    keywords: ['grid', 'blueprint', 'drafting', 'diamond', 'axes', 'cad', 'layout'],
    description: 'Axonometric drafting rhombus framed with fine tessellation crosshairs and a blue center reference diamond.',
    baseStrokeWidth: 1.3,
    primitives: [
      // Outer diamond frame
      { tag: 'polygon', attrs: { points: '22,4.5 39.5,22 22,39.5 4.5,22', fill: 'paper', stroke: 'ink' } },
      // Shadow quadrants
      { tag: 'polygon', attrs: { points: '22,22 39.5,22 22,39.5', fill: 'stone', stroke: 'ink', strokeWidth: 0.9 } },
      // Subdivision grid lines
      { tag: 'line', attrs: { x1: 13.25, y1: 13.25, x2: 30.75, y2: 30.75, stroke: 'ink', strokeWidth: 0.9, strokeOpacity: 0.45 } },
      { tag: 'line', attrs: { x1: 30.75, y1: 13.25, x2: 13.25, y2: 30.75, stroke: 'ink', strokeWidth: 0.9, strokeOpacity: 0.45 } },
      { tag: 'line', attrs: { x1: 22, y1: 4.5, x2: 22, y2: 39.5, stroke: 'ink', strokeWidth: 0.85, strokeOpacity: 0.35 } },
      { tag: 'line', attrs: { x1: 4.5, y1: 22, x2: 39.5, y2: 22, stroke: 'ink', strokeWidth: 0.85, strokeOpacity: 0.35 } },
      // Center focal diamond
      { tag: 'polygon', attrs: { points: '22,13.5 30.5,22 22,30.5 13.5,22', fill: 'accent', fillOpacity: 0.22, stroke: 'accent', strokeWidth: 1.35 } },
      { tag: 'circle', attrs: { cx: 22, cy: 22, r: 1.6, fill: 'paper', stroke: 'accent', strokeWidth: 1.2 } },
    ],
  },

  // =========================================================================
  // DEVELOPER TOOLS (4 icons)
  // =========================================================================
  {
    id: 'terminal-shell',
    name: 'Terminal Shell',
    category: 'Developer Tools',
    keywords: ['terminal', 'shell', 'cli', 'console', 'command', 'prompt', 'bash'],
    description: 'Framed command-line window over an offset shadow plate with blue chevron prompt and solid cursor rule.',
    baseStrokeWidth: 1.35,
    primitives: [
      { tag: 'rect', attrs: { x: 8, y: 9.5, width: 31, height: 27, rx: 2, fill: 'stone', stroke: 'ink' } },
      { tag: 'rect', attrs: { x: 5, y: 6.5, width: 31, height: 27, rx: 2, fill: 'paper', stroke: 'ink' } },
      { tag: 'line', attrs: { x1: 5, y1: 13, x2: 36, y2: 13, stroke: 'ink' } },
      // Header status bars (minimalist monochrome + accent)
      { tag: 'line', attrs: { x1: 9, y1: 9.75, x2: 15, y2: 9.75, stroke: 'ink', strokeWidth: 1.2 } },
      // Prompt chevron
      { tag: 'polyline', attrs: { points: '10.5,19 15.5,23 10.5,27', fill: 'none', stroke: 'accent', strokeWidth: 1.65 } },
      // Cursor block
      { tag: 'rect', attrs: { x: 18.5, y: 24.5, width: 8.5, height: 2.5, rx: 0.5, fill: 'accent', fillOpacity: 0.3, stroke: 'accent', strokeWidth: 1.1 } },
      // Subtle line hint
      { tag: 'line', attrs: { x1: 18.5, y1: 19.5, x2: 30, y2: 19.5, stroke: 'ink', strokeWidth: 1, strokeOpacity: 0.45 } },
    ],
  },
  {
    id: 'code-brackets',
    name: 'Code Brackets',
    category: 'Developer Tools',
    keywords: ['code', 'brackets', 'source', 'markup', 'syntax', 'component', 'html'],
    description: 'Clean drafting tile framing sharp angle brackets and a slanted blue separator stroke.',
    baseStrokeWidth: 1.35,
    primitives: [
      { tag: 'rect', attrs: { x: 8.5, y: 8.5, width: 30, height: 30, rx: 2.5, fill: 'stone', stroke: 'ink' } },
      { tag: 'rect', attrs: { x: 5.5, y: 5.5, width: 30, height: 30, rx: 2.5, fill: 'paper', stroke: 'ink' } },
      // Faint corner guide ticks
      { tag: 'rect', attrs: { x: 9, y: 9, width: 23, height: 23, rx: 1, fill: 'none', stroke: 'ink', strokeWidth: 0.75, strokeOpacity: 0.2 } },
      // Left bracket
      { tag: 'polyline', attrs: { points: '16.5,14.5 10.5,20.5 16.5,26.5', fill: 'none', stroke: 'ink', strokeWidth: 1.65 } },
      // Right bracket
      { tag: 'polyline', attrs: { points: '24.5,14.5 30.5,20.5 24.5,26.5', fill: 'none', stroke: 'ink', strokeWidth: 1.65 } },
      // Accent slash
      { tag: 'line', attrs: { x1: 22.8, y1: 13.5, x2: 18.2, y2: 27.5, stroke: 'accent', strokeWidth: 1.65 } },
    ],
  },
  {
    id: 'git-branch',
    name: 'Branch Graph',
    category: 'Developer Tools',
    keywords: ['branch', 'version', 'merge', 'tree', 'commit', 'diff', 'graph'],
    description: 'Version control commit graph on a paper tile with main stone stem and blue diverging merge branch.',
    baseStrokeWidth: 1.35,
    primitives: [
      { tag: 'rect', attrs: { x: 8.5, y: 8.5, width: 30, height: 30, rx: 2.5, fill: 'stone', stroke: 'ink' } },
      { tag: 'rect', attrs: { x: 5.5, y: 5.5, width: 30, height: 30, rx: 2.5, fill: 'paper', stroke: 'ink' } },
      // Main trunk line
      { tag: 'line', attrs: { x1: 14.5, y1: 13, x2: 14.5, y2: 28, stroke: 'ink', strokeWidth: 1.5 } },
      // Curved blue branch
      { tag: 'path', attrs: { d: 'M14.5 28 C14.5 22.5 26.5 22 26.5 16.5', fill: 'none', stroke: 'accent', strokeWidth: 1.5 } },
      // Commit nodes
      { tag: 'circle', attrs: { cx: 14.5, cy: 13, r: 2.75, fill: 'stone', stroke: 'ink', strokeWidth: 1.3 } },
      { tag: 'circle', attrs: { cx: 14.5, cy: 28, r: 2.75, fill: 'paper', stroke: 'ink', strokeWidth: 1.3 } },
      { tag: 'circle', attrs: { cx: 26.5, cy: 14.5, r: 2.75, fill: 'accent', fillOpacity: 0.22, stroke: 'accent', strokeWidth: 1.35 } },
    ],
  },
  {
    id: 'api-plug',
    name: 'Module Socket',
    category: 'Developer Tools',
    keywords: ['api', 'plug', 'socket', 'connector', 'module', 'integration', 'port'],
    description: 'Precision schematic connector housing with protruding contact pins and blue power coupling band.',
    baseStrokeWidth: 1.35,
    primitives: [
      // Cord exiting bottom-left
      { tag: 'path', attrs: { d: 'M14.5 29.5 L8 36', fill: 'none', stroke: 'ink', strokeWidth: 1.6 } },
      // Connector prongs
      { tag: 'line', attrs: { x1: 24.5, y1: 11.5, x2: 30, y2: 6, stroke: 'accent', strokeWidth: 1.65 } },
      { tag: 'line', attrs: { x1: 31.5, y1: 18.5, x2: 37, y2: 13, stroke: 'accent', strokeWidth: 1.65 } },
      // Lower shadow body
      { tag: 'polygon', attrs: { points: '13,22 22,13 33,24 24,33 17,33 13,29', fill: 'stone', stroke: 'ink' } },
      // Main plug collar
      { tag: 'polygon', attrs: { points: '11.5,20.5 20.5,11.5 31.5,22.5 22.5,31.5 15.5,31.5 11.5,27.5', fill: 'paper', stroke: 'ink' } },
      // Accent coupling band
      { tag: 'line', attrs: { x1: 17.5, y1: 14.5, x2: 28.5, y2: 25.5, stroke: 'accent', strokeWidth: 1.5 } },
      // Terminal rivet
      { tag: 'circle', attrs: { cx: 18.5, cy: 24.5, r: 2, fill: 'accent', fillOpacity: 0.2, stroke: 'accent', strokeWidth: 1.1 } },
    ],
  },

  // =========================================================================
  // EDITORIAL & EMBLEMS (2 additional matching icons alongside Caravel Ship)
  // =========================================================================
  {
    id: 'compass-rose',
    name: 'Compass Rose',
    category: 'Editorial & Emblems',
    keywords: ['compass', 'north', 'navigation', 'cartography', 'rose', 'direction', 'map'],
    description: 'Eight-point cartographic rose seated inside a concentric drafting ring with blue north needle.',
    baseStrokeWidth: 1.35,
    primitives: [
      // Outer ring shadow
      { tag: 'circle', attrs: { cx: 23.2, cy: 23.2, r: 15.5, fill: 'stone', stroke: 'ink' } },
      // Main compass face
      { tag: 'circle', attrs: { cx: 21.5, cy: 21.5, r: 15.5, fill: 'paper', stroke: 'ink' } },
      { tag: 'circle', attrs: { cx: 21.5, cy: 21.5, r: 12, fill: 'none', stroke: 'ink', strokeWidth: 0.85, strokeOpacity: 0.35 } },
      // Secondary diagonal points
      { tag: 'polygon', attrs: { points: '21.5,14.5 29.5,13.5 28.5,21.5 29.5,29.5 21.5,28.5 13.5,29.5 14.5,21.5 13.5,13.5', fill: 'stone', fillOpacity: 0.55, stroke: 'ink', strokeWidth: 0.9 } },
      // Primary diamond needle (East/West/South)
      { tag: 'polygon', attrs: { points: '21.5,21.5 34.5,21.5 21.5,25', fill: 'paper', stroke: 'ink', strokeWidth: 1.15 } },
      { tag: 'polygon', attrs: { points: '21.5,21.5 8.5,21.5 21.5,25', fill: 'stone', stroke: 'ink', strokeWidth: 1.15 } },
      { tag: 'polygon', attrs: { points: '21.5,21.5 25,21.5 21.5,34.5 18,21.5', fill: 'stone', stroke: 'ink', strokeWidth: 1.15 } },
      // Blue North needle
      { tag: 'polygon', attrs: { points: '21.5,8.5 25,21.5 21.5,21.5', fill: 'accent', fillOpacity: 0.25, stroke: 'accent', strokeWidth: 1.25 } },
      { tag: 'polygon', attrs: { points: '21.5,8.5 18,21.5 21.5,21.5', fill: 'accent', stroke: 'accent', strokeWidth: 1.25 } },
      // Pivot cap
      { tag: 'circle', attrs: { cx: 21.5, cy: 21.5, r: 1.9, fill: 'paper', stroke: 'ink', strokeWidth: 1.2 } },
    ],
  },
  {
    id: 'hourglass-timer',
    name: 'Hourglass',
    category: 'Editorial & Emblems',
    keywords: ['hourglass', 'time', 'timer', 'history', 'duration', 'sand', 'archive'],
    description: 'Drafting hourglass with stacked end caps, warm stone sand basin, and blue upper reservoir stream.',
    baseStrokeWidth: 1.35,
    primitives: [
      // End caps
      { tag: 'rect', attrs: { x: 10, y: 5, width: 24, height: 3.5, rx: 1, fill: 'stone', stroke: 'ink' } },
      { tag: 'rect', attrs: { x: 10, y: 35.5, width: 24, height: 3.5, rx: 1, fill: 'stone', stroke: 'ink' } },
      // Glass silhouette
      { tag: 'path', attrs: { d: 'M13.5 8.5 H30.5 V11.5 C30.5 17 24.5 19.5 24.5 22 C24.5 24.5 30.5 27 30.5 32.5 V35.5 H13.5 V32.5 C13.5 27 19.5 24.5 19.5 22 C19.5 19.5 13.5 17 13.5 11.5 Z', fill: 'paper', stroke: 'ink' } },
      // Upper blue sand
      { tag: 'path', attrs: { d: 'M16.5 13.5 H27.5 C26.5 16.5 23.5 18.2 22 20.2 C20.5 18.2 17.5 16.5 16.5 13.5 Z', fill: 'accent', fillOpacity: 0.22, stroke: 'accent', strokeWidth: 1.1 } },
      // Falling sand stream
      { tag: 'line', attrs: { x1: 22, y1: 20.2, x2: 22, y2: 30, stroke: 'accent', strokeWidth: 1.2, strokeDasharray: '2 2' } },
      // Lower sand pile
      { tag: 'path', attrs: { d: 'M15.8 35.5 C17 31 19.5 29.5 22 29.5 C24.5 29.5 27 31 28.2 35.5 Z', fill: 'stone', stroke: 'ink', strokeWidth: 1.1 } },
    ],
  },
  {
    id: 'swiss-minimalism',
    name: 'Swiss Minimalism',
    category: 'Editorial & Emblems',
    keywords: ['swiss', 'minimalism', 'medical', 'first-aid', 'kit', 'cross', 'emblem', 'brand'],
    description: 'Hard-shell Swiss medical kit over a warm stone shadow plate with arched carry handle, twin latches, and paper cross inside a blue accent badge.',
    originNote: 'Brand mark · site icon',
    baseStrokeWidth: 1.35,
    primitives: [
      // Arched carry handle (centered on foreground case x=20)
      { tag: 'path', attrs: { d: 'M14 11.5 V8 A2.5 2.5 0 0 1 16.5 5.5 H23.5 A2.5 2.5 0 0 1 26 8 V11.5 Z', fill: 'stone', stroke: 'ink' } },
      { tag: 'path', attrs: { d: 'M16.75 11.5 V9 A1 1 0 0 1 17.75 8 H22.25 A1 1 0 0 1 23.25 9 V11.5 Z', fill: 'paper', stroke: 'ink', strokeWidth: 1.1 } },
      // Twin top latches
      { tag: 'rect', attrs: { x: 8.5, y: 9.5, width: 4, height: 2.5, rx: 0.75, fill: 'stone', stroke: 'ink', strokeWidth: 1.1 } },
      { tag: 'rect', attrs: { x: 27.5, y: 9.5, width: 4, height: 2.5, rx: 0.75, fill: 'stone', stroke: 'ink', strokeWidth: 1.1 } },
      // Offset warm stone shadow body
      { tag: 'rect', attrs: { x: 8.5, y: 14.5, width: 31, height: 24, rx: 3.5, fill: 'stone', stroke: 'ink' } },
      // Foreground warm paper case body
      { tag: 'rect', attrs: { x: 4.5, y: 11.5, width: 31, height: 24, rx: 3.5, fill: 'paper', stroke: 'ink' } },
      // Subtle case lid seam
      { tag: 'line', attrs: { x1: 4.5, y1: 15.5, x2: 35.5, y2: 15.5, stroke: 'ink', strokeWidth: 1, strokeOpacity: 0.35 } },
      // Twin vertical case ribs framing the center badge
      { tag: 'line', attrs: { x1: 10.5, y1: 15.5, x2: 10.5, y2: 35.5, stroke: 'ink', strokeWidth: 0.9, strokeOpacity: 0.2 } },
      { tag: 'line', attrs: { x1: 29.5, y1: 15.5, x2: 29.5, y2: 35.5, stroke: 'ink', strokeWidth: 0.9, strokeOpacity: 0.2 } },
      // Center blue accent badge (centered at 20, 25.5)
      { tag: 'rect', attrs: { x: 13, y: 18.5, width: 14, height: 14, rx: 2.5, fill: 'accent', stroke: 'ink', strokeWidth: 1.2 } },
      // Paper Swiss cross centered inside the blue badge
      { tag: 'path', attrs: { d: 'M18.4 20.9 H21.6 V23.9 H24.6 V27.1 H21.6 V30.1 H18.4 V27.1 H15.4 V23.9 H18.4 Z', fill: 'paper', stroke: 'none' } },
    ],
  },

  // =========================================================================
  // GOLF & PRACTICE (7 custom navigation menu icons)
  // =========================================================================
  {
    id: 'golf-overview',
    name: 'Golf Overview',
    category: 'Golf & Practice',
    keywords: ['golf', 'overview', 'green', 'flag', 'pin', 'course', 'home', 'menu'],
    description: 'Putting green oval over a warm stone shadow contour with a cup ring, flagstick, and crisp blue pennant.',
    originNote: 'Menu icon · Golf app',
    baseStrokeWidth: 1.35,
    primitives: [
      // Offset stone fairway shadow contour
      { tag: 'ellipse', attrs: { cx: 23.5, cy: 31.5, rx: 15.5, ry: 7.5, fill: 'stone', stroke: 'ink' } },
      // Foreground warm paper putting green
      { tag: 'ellipse', attrs: { cx: 21, cy: 29, rx: 15.5, ry: 7.5, fill: 'paper', stroke: 'ink' } },
      // Subtle putting contour ring
      { tag: 'ellipse', attrs: { cx: 19.5, cy: 29.5, rx: 8.5, ry: 3.7, fill: 'accent', fillOpacity: 0.14, stroke: 'accent', strokeWidth: 1.1 } },
      // Cup
      { tag: 'ellipse', attrs: { cx: 19.5, cy: 29.5, rx: 2.6, ry: 1.25, fill: 'ink', stroke: 'ink', strokeWidth: 0.8 } },
      // Flagstick
      { tag: 'line', attrs: { x1: 19.5, y1: 6.5, x2: 19.5, y2: 29.5, stroke: 'ink', strokeWidth: 1.5 } },
      // Blue pennant flag
      { tag: 'polygon', attrs: { points: '19.5,7 34.5,12 19.5,17', fill: 'accent', stroke: 'ink', strokeWidth: 1.3 } },
    ],
  },
  {
    id: 'golf-learn',
    name: 'Golf Learn',
    category: 'Golf & Practice',
    keywords: ['golf', 'learn', 'swing', 'arc', 'iron', 'club', 'lesson', 'menu'],
    description: 'Bold blue swing plane arc rising from a paper ball and stone iron clubhead over a grounded turf line.',
    originNote: 'Menu icon · Golf app',
    baseStrokeWidth: 1.35,
    primitives: [
      // Ground / turf line
      { tag: 'line', attrs: { x1: 6, y1: 35.5, x2: 38, y2: 35.5, stroke: 'ink', strokeWidth: 1.4 } },
      // Stone tee plate / turf shadow
      { tag: 'rect', attrs: { x: 8, y: 35.5, width: 28, height: 3, rx: 1, fill: 'stone', stroke: 'ink', strokeWidth: 1 } },
      // Bold blue primary swing plane arc (cleanly separated from club shaft)
      { tag: 'path', attrs: { d: 'M18.5 30.5 C19.5 18 26.5 10.5 36.5 8.5', fill: 'none', stroke: 'accent', strokeWidth: 2.1 } },
      // Swing arc direction arrow tip
      { tag: 'polyline', attrs: { points: '31.8,6.2 37,8.4 33.6,12.5', fill: 'none', stroke: 'accent', strokeWidth: 1.85 } },
      // Golf club shaft & angled stone iron blade
      { tag: 'line', attrs: { x1: 7.5, y1: 11.5, x2: 12.8, y2: 30.5, stroke: 'ink', strokeWidth: 1.55 } },
      { tag: 'path', attrs: { d: 'M11.8 29.8 L18.2 31.4 L17.9 35.2 L12.6 35.2 Q11 35.2 11.2 33 Z', fill: 'stone', stroke: 'ink', strokeWidth: 1.25 } },
      // Golf ball on blue impact tee marker
      { tag: 'line', attrs: { x1: 29, y1: 31.8, x2: 29, y2: 35.5, stroke: 'accent', strokeWidth: 1.6 } },
      { tag: 'circle', attrs: { cx: 29, cy: 27, r: 4.8, fill: 'paper', stroke: 'ink', strokeWidth: 1.4 } },
      // Single clean subtle dimple arc highlight
      { tag: 'circle', attrs: { cx: 27.6, cy: 25.6, r: 1.1, fill: 'stone', stroke: 'none' } },
    ],
  },
  {
    id: 'golf-drills',
    name: 'Golf Drills',
    category: 'Golf & Practice',
    keywords: ['golf', 'drills', 'target', 'practice', 'accuracy', 'bullseye', 'rep', 'menu'],
    description: 'Concentric target bullseye over a stone backing ring with crosshair ticks and a solid blue center dot.',
    originNote: 'Menu icon · Golf app',
    baseStrokeWidth: 1.35,
    primitives: [
      // Offset warm stone shadow disc
      { tag: 'circle', attrs: { cx: 23.5, cy: 23.5, r: 14.5, fill: 'stone', stroke: 'ink' } },
      // Outer warm paper target ring
      { tag: 'circle', attrs: { cx: 20.5, cy: 20.5, r: 14.5, fill: 'paper', stroke: 'ink' } },
      // Middle tinted blue accuracy zone
      { tag: 'circle', attrs: { cx: 20.5, cy: 20.5, r: 9.6, fill: 'accent', fillOpacity: 0.2, stroke: 'accent', strokeWidth: 1.35 } },
      // Crisp crosshair tick marks
      { tag: 'line', attrs: { x1: 20.5, y1: 4.5, x2: 20.5, y2: 10.5, stroke: 'ink', strokeWidth: 1.3 } },
      { tag: 'line', attrs: { x1: 20.5, y1: 30.5, x2: 20.5, y2: 36.5, stroke: 'ink', strokeWidth: 1.3 } },
      { tag: 'line', attrs: { x1: 4.5, y1: 20.5, x2: 10.5, y2: 20.5, stroke: 'ink', strokeWidth: 1.3 } },
      { tag: 'line', attrs: { x1: 30.5, y1: 20.5, x2: 36.5, y2: 20.5, stroke: 'ink', strokeWidth: 1.3 } },
      // Solid blue bullseye core
      { tag: 'circle', attrs: { cx: 20.5, cy: 20.5, r: 4.6, fill: 'accent', stroke: 'ink', strokeWidth: 1.25 } },
      // Bright paper pinpoint center
      { tag: 'circle', attrs: { cx: 20.5, cy: 20.5, r: 1.5, fill: 'paper', stroke: 'none' } },
    ],
  },
  {
    id: 'golf-journal',
    name: 'Golf Journal',
    category: 'Golf & Practice',
    keywords: ['golf', 'journal', 'scorecard', 'log', 'notes', 'round', 'pencil', 'menu'],
    description: 'Bound round journal with stone spine, blue bookmark ribbon tab, scorecard lines, and a clipped vertical pencil.',
    originNote: 'Menu icon · Golf app',
    baseStrokeWidth: 1.35,
    primitives: [
      // Offset stone backing cover
      { tag: 'rect', attrs: { x: 9.5, y: 7.5, width: 22.5, height: 31, rx: 2.5, fill: 'stone', stroke: 'ink' } },
      // Foreground warm paper notebook
      { tag: 'rect', attrs: { x: 6, y: 5, width: 22.5, height: 31, rx: 2.5, fill: 'paper', stroke: 'ink' } },
      // Stone hardcover spine
      { tag: 'path', attrs: { d: 'M8.5 5 H11.5 V36 H8.5 A2.5 2.5 0 0 1 6 33.5 V7.5 A2.5 2.5 0 0 1 8.5 5 Z', fill: 'stone', stroke: 'ink' } },
      // Blue bookmark ribbon emerging from top edge
      { tag: 'polygon', attrs: { points: '19.5,5 25,5 25,15.5 22.25,13 19.5,15.5', fill: 'accent', stroke: 'ink', strokeWidth: 1.2 } },
      // Scorecard / round entry rules
      { tag: 'line', attrs: { x1: 15, y1: 20.5, x2: 25, y2: 20.5, stroke: 'ink', strokeWidth: 1.25 } },
      { tag: 'line', attrs: { x1: 15, y1: 25, x2: 25, y2: 25, stroke: 'ink', strokeWidth: 1.25, strokeOpacity: 0.65 } },
      { tag: 'line', attrs: { x1: 15, y1: 29.5, x2: 22, y2: 29.5, stroke: 'ink', strokeWidth: 1.25, strokeOpacity: 0.45 } },
      // Vertical companion scorecard pencil
      { tag: 'path', attrs: { d: 'M34.5 9.5 A1.8 1.8 0 0 1 38.1 9.5 V30.5 L36.3 35.5 L34.5 30.5 Z', fill: 'paper', stroke: 'ink', strokeWidth: 1.25 } },
      { tag: 'rect', attrs: { x: 34.5, y: 12.5, width: 3.6, height: 14, fill: 'accent', fillOpacity: 0.25, stroke: 'accent', strokeWidth: 1 } },
      { tag: 'line', attrs: { x1: 34.5, y1: 30.5, x2: 38.1, y2: 30.5, stroke: 'ink', strokeWidth: 1.1 } },
    ],
  },
  {
    id: 'golf-library',
    name: 'Golf Library',
    category: 'Golf & Practice',
    keywords: ['golf', 'library', 'book', 'guide', 'manual', 'reading', 'playbook', 'menu'],
    description: 'Open playbook spread cradled in a stone cover with ruled reference lines, a blue diagram plate, and center ribbon.',
    originNote: 'Menu icon · Golf app',
    baseStrokeWidth: 1.35,
    primitives: [
      // Outer stone hardcover backing
      { tag: 'rect', attrs: { x: 4.5, y: 10, width: 35, height: 25.5, rx: 2.5, fill: 'stone', stroke: 'ink' } },
      // Left open paper page
      { tag: 'path', attrs: { d: 'M22 10.5 C17.5 7.8 11.5 7.8 7 10.5 V31.5 C11.5 29 17.5 29 22 31.5 Z', fill: 'paper', stroke: 'ink' } },
      // Right open paper page
      { tag: 'path', attrs: { d: 'M22 10.5 C26.5 7.8 32.5 7.8 37 10.5 V31.5 C32.5 29 26.5 29 22 31.5 Z', fill: 'paper', stroke: 'ink' } },
      // Left page reading rules
      { tag: 'line', attrs: { x1: 10.5, y1: 14.5, x2: 18.5, y2: 14.5, stroke: 'ink', strokeWidth: 1.25 } },
      { tag: 'line', attrs: { x1: 10.5, y1: 19, x2: 18.5, y2: 19, stroke: 'ink', strokeWidth: 1.15, strokeOpacity: 0.65 } },
      { tag: 'line', attrs: { x1: 10.5, y1: 23.5, x2: 16.5, y2: 23.5, stroke: 'ink', strokeWidth: 1.15, strokeOpacity: 0.45 } },
      // Right page blue feature diagram card
      { tag: 'rect', attrs: { x: 25.2, y: 13.5, width: 8.6, height: 8, rx: 1.2, fill: 'accent', fillOpacity: 0.25, stroke: 'accent', strokeWidth: 1.2 } },
      { tag: 'line', attrs: { x1: 25.2, y1: 24.5, x2: 33.8, y2: 24.5, stroke: 'ink', strokeWidth: 1.15, strokeOpacity: 0.65 } },
      // Center spine blue ribbon bookmark tab
      { tag: 'polygon', attrs: { points: '19.5,31 24.5,31 24.5,39 22,36.8 19.5,39', fill: 'accent', stroke: 'ink', strokeWidth: 1.15 } },
    ],
  },
  {
    id: 'golf-routine',
    name: 'Golf Routine',
    category: 'Golf & Practice',
    keywords: ['golf', 'routine', 'cadence', 'cycle', 'rhythm', 'schedule', 'tempo', 'menu'],
    description: 'Repeating cadence dial over a stone backing disc with a sweeping blue cycle arc, chevron tip, and checkpoint nodes.',
    originNote: 'Menu icon · Golf app',
    baseStrokeWidth: 1.35,
    primitives: [
      // Offset stone shadow disc
      { tag: 'circle', attrs: { cx: 23.5, cy: 23.5, r: 14.5, fill: 'stone', stroke: 'ink' } },
      // Foreground warm paper cadence disc
      { tag: 'circle', attrs: { cx: 20.5, cy: 20.5, r: 14.5, fill: 'paper', stroke: 'ink' } },
      // Sweeping blue cadence cycle arc
      { tag: 'path', attrs: { d: 'M20.5 10 A10.5 10.5 0 1 1 12.4 27.2', fill: 'none', stroke: 'accent', strokeWidth: 1.95 } },
      // Crisp tangent arrowhead closing the cadence loop
      { tag: 'polyline', attrs: { points: '11.4,22.8 12.1,27.6 16.7,26.1', fill: 'none', stroke: 'accent', strokeWidth: 1.8 } },
      // Structured tempo clock hands with breathing room
      { tag: 'line', attrs: { x1: 20.5, y1: 20.5, x2: 20.5, y2: 14.8, stroke: 'ink', strokeWidth: 1.45 } },
      { tag: 'line', attrs: { x1: 20.5, y1: 20.5, x2: 24.8, y2: 22.8, stroke: 'ink', strokeWidth: 1.45 } },
      // Center accent pivot
      { tag: 'circle', attrs: { cx: 20.5, cy: 20.5, r: 2.1, fill: 'accent', stroke: 'ink', strokeWidth: 1.15 } },
      // Single origin checkpoint node at 12 o'clock
      { tag: 'circle', attrs: { cx: 20.5, cy: 10, r: 1.6, fill: 'paper', stroke: 'accent', strokeWidth: 1.25 } },
    ],
  },
  {
    id: 'golf-terms',
    name: 'Golf Terms',
    category: 'Golf & Practice',
    keywords: ['golf', 'terms', 'glossary', 'dictionary', 'index', 'vocabulary', 'definitions', 'menu'],
    description: 'Tabbed glossary index card over a warm stone backing sheet with a geometric A headword badge and definition rules.',
    originNote: 'Menu icon · Golf app',
    baseStrokeWidth: 1.35,
    primitives: [
      // Offset stone backing index card with protruding dictionary tab
      { tag: 'path', attrs: { d: 'M10.5 12 H25.5 L28 8 H36.5 A2.5 2.5 0 0 1 39 10.5 V36.5 A2.5 2.5 0 0 1 36.5 39 H10.5 A2.5 2.5 0 0 1 8 36.5 V14.5 A2.5 2.5 0 0 1 10.5 12 Z', fill: 'stone', stroke: 'ink' } },
      // Foreground warm paper glossary card with top-left dictionary tab
      { tag: 'path', attrs: { d: 'M4.5 9.5 A2.5 2.5 0 0 1 7 7 H16 L18.5 10.5 H32.5 A2.5 2.5 0 0 1 35 13 V33.5 A2.5 2.5 0 0 1 32.5 36 H7 A2.5 2.5 0 0 1 4.5 33.5 Z', fill: 'paper', stroke: 'ink' } },
      // Solid blue headword index badge
      { tag: 'rect', attrs: { x: 8.5, y: 13.5, width: 9.5, height: 9.5, rx: 1.6, fill: 'accent', stroke: 'ink', strokeWidth: 1.15 } },
      // Pure geometric paper 'A' glyph inside badge (zero font dependency)
      { tag: 'polyline', attrs: { points: '10.9,20.6 13.25,15.6 15.6,20.6', fill: 'none', stroke: 'paper', strokeWidth: 1.45 } },
      { tag: 'line', attrs: { x1: 11.75, y1: 19.1, x2: 14.75, y2: 19.1, stroke: 'paper', strokeWidth: 1.3 } },
      // Primary headword + short sub-rule beside 'A' badge
      { tag: 'line', attrs: { x1: 21, y1: 16.5, x2: 31, y2: 16.5, stroke: 'ink', strokeWidth: 1.65 } },
      { tag: 'line', attrs: { x1: 21, y1: 20.5, x2: 28, y2: 20.5, stroke: 'ink', strokeWidth: 1.25, strokeOpacity: 0.65 } },
      // Subtle horizontal glossary entry divider
      { tag: 'line', attrs: { x1: 8.5, y1: 26.25, x2: 31, y2: 26.25, stroke: 'ink', strokeWidth: 0.9, strokeOpacity: 0.25 } },
      // Second term bullet + definition rule
      { tag: 'rect', attrs: { x: 8.5, y: 29, width: 5.5, height: 3.5, rx: 0.8, fill: 'stone', stroke: 'ink', strokeWidth: 1 } },
      { tag: 'line', attrs: { x1: 17, y1: 30.75, x2: 30.5, y2: 30.75, stroke: 'ink', strokeWidth: 1.3, strokeOpacity: 0.75 } },
    ],
  },
];

export const SEED_ICONS = ICONS.filter((icon) => icon.isSeed);
