import type {
  ImkColorRole,
  ImkIconCategory,
  ImkIconDefinition,
  ImkRelatedPair,
} from '../types/icon';

export const IMK_DEFAULT_STROKE_WIDTH = 1.35;
export const IMK_CANVAS_SIZE = 44;

export const IMK_CATEGORIES: ImkIconCategory[] = [
  'Primary Sidebar Navigation',
  'Shell, Search & Links',
  'Actions & Controls',
  'Mail, Notes & Contacts',
  'Saved States & Security',
  'Calendar Metadata',
  'Weather Conditions',
];

export const IMK_COLOR_ROLES: ImkColorRole[] = [
  { label: 'Paper', hex: '#FAF8F5', role: 'Illuminated faces' },
  { label: 'Stone', hex: '#DED6CA', role: 'Offset depth plates' },
  { label: 'Ink', hex: '#181615', role: '1.3–1.35px rounded strokes' },
  { label: 'Accent', hex: '#2563EB', role: 'Focal tint & highlights' },
];

export const IMK_RELATED_PAIRS: ImkRelatedPair[] = [
  {
    title: 'Pin vs PinOff',
    names: ['Pin', 'PinOff'],
    note: 'Full accented pushpin vs diagonal ink slash with muted paper body.',
  },
  {
    title: 'Mail vs MailOpen',
    names: ['Mail', 'MailOpen'],
    note: 'Closed broadsheet envelope vs raised flap revealing a blue letter slip.',
  },
  {
    title: 'Bookmark vs BookmarkCheck',
    names: ['Bookmark', 'BookmarkCheck'],
    note: 'Clean stone-backed ribbon vs verified blue checkmark badge inside.',
  },
  {
    title: 'ShieldAlert vs ShieldCheck',
    names: ['ShieldAlert', 'ShieldCheck'],
    note: 'Exclamation sign-off warning vs approved blue check crest.',
  },
  {
    title: 'CloudDrizzle vs CloudRain vs CloudSnow',
    names: ['CloudDrizzle', 'CloudRain', 'CloudSnow'],
    note: 'Short mist ticks, slanted rain streaks, and crisp snow crosses beneath layered clouds.',
  },
];

export const IMK_ICONS: ImkIconDefinition[] = [
  // =========================================================================
  // 1. PRIMARY SIDEBAR NAVIGATION (10)
  // =========================================================================
  {
    name: 'LayoutDashboard',
    category: 'Primary Sidebar Navigation',
    description: 'Dashboard overview grid with asymmetric clean panels',
    keywords: ['dashboard', 'overview', 'grid', 'sidebar', 'home', 'panels'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Backing shadow board
      { tag: 'rect', attrs: { x: 8.5, y: 8.5, width: 30, height: 30, rx: 2.5, fill: 'stone', stroke: 'ink' } },
      // Primary asymmetric tiles
      { tag: 'rect', attrs: { x: 5.5, y: 5.5, width: 13.5, height: 18, rx: 2, fill: 'accent', fillOpacity: 0.2, stroke: 'accent' } },
      { tag: 'rect', attrs: { x: 22, y: 5.5, width: 13.5, height: 10.5, rx: 2, fill: 'paper', stroke: 'ink' } },
      { tag: 'rect', attrs: { x: 22, y: 19, width: 13.5, height: 16.5, rx: 2, fill: 'paper', stroke: 'ink' } },
      { tag: 'rect', attrs: { x: 5.5, y: 26.5, width: 13.5, height: 9, rx: 2, fill: 'stone', stroke: 'ink' } },
      // Drafting spark & rule details
      { tag: 'polyline', attrs: { points: '8.5,18.5 11.5,14 14,16 16.5,10.5', fill: 'none', stroke: 'accent', strokeWidth: 1.3 } },
      { tag: 'line', attrs: { x1: 25, y1: 10.75, x2: 32.5, y2: 10.75, stroke: 'ink', strokeOpacity: 0.5, strokeWidth: 1 } },
      { tag: 'line', attrs: { x1: 25, y1: 24.5, x2: 32.5, y2: 24.5, stroke: 'ink', strokeOpacity: 0.45, strokeWidth: 1 } },
      { tag: 'line', attrs: { x1: 25, y1: 29, x2: 30, y2: 29, stroke: 'ink', strokeOpacity: 0.45, strokeWidth: 1 } },
    ],
  },
  {
    name: 'Inbox',
    category: 'Primary Sidebar Navigation',
    description: 'Unified email inbox tray',
    keywords: ['inbox', 'email', 'tray', 'mail', 'sidebar', 'messages'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Back wall & side shadow
      { tag: 'path', attrs: { d: 'M11.5 9.5 H32.5 A2 2 0 0 1 34.4 10.9 L38.5 23.5 V35 A2.5 2.5 0 0 1 36 37.5 H11 A2.5 2.5 0 0 1 8.5 35 V23.5 L11.5 9.5 Z', fill: 'stone', stroke: 'ink' } },
      // Main tray cavity
      { tag: 'path', attrs: { d: 'M10 7 H31 A2 2 0 0 1 32.9 8.4 L36 21.5 V32.5 A2.5 2.5 0 0 1 33.5 35 H7.5 A2.5 2.5 0 0 1 5 32.5 V21.5 L8.1 8.4 A2 2 0 0 1 10 7 Z', fill: 'paper', stroke: 'ink' } },
      // Subtle paper letter peeking in tray
      { tag: 'rect', attrs: { x: 12.5, y: 11.5, width: 16, height: 10, rx: 1, fill: 'accent', fillOpacity: 0.16, stroke: 'accent', strokeWidth: 1.15 } },
      { tag: 'line', attrs: { x1: 15.5, y1: 15.5, x2: 25.5, y2: 15.5, stroke: 'accent', strokeWidth: 1.05 } },
      // Front notched lip
      { tag: 'path', attrs: { d: 'M5 22.5 H14.5 L17 27.5 H24 L26.5 22.5 H36 V32.5 A2.5 2.5 0 0 1 33.5 35 H7.5 A2.5 2.5 0 0 1 5 32.5 Z', fill: 'stone', stroke: 'ink' } },
      { tag: 'line', attrs: { x1: 17, y1: 27.5, x2: 24, y2: 27.5, stroke: 'accent', strokeWidth: 1.4 } },
    ],
  },
  {
    name: 'CalendarDays',
    category: 'Primary Sidebar Navigation',
    description: 'Calendar with subtle day grid marks',
    keywords: ['calendar', 'days', 'schedule', 'events', 'dates', 'sidebar'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Backing shadow sheet
      { tag: 'rect', attrs: { x: 9, y: 11.5, width: 29, height: 27, rx: 2.5, fill: 'stone', stroke: 'ink' } },
      // Main calendar body
      { tag: 'rect', attrs: { x: 6, y: 8.5, width: 29, height: 27, rx: 2.5, fill: 'paper', stroke: 'ink' } },
      // Blue tinted month banner
      { tag: 'rect', attrs: { x: 6, y: 8.5, width: 29, height: 7.5, rx: 2.5, fill: 'accent', fillOpacity: 0.2, stroke: 'accent' } },
      // Binding rings
      { tag: 'rect', attrs: { x: 12.2, y: 5.5, width: 3.2, height: 5.8, rx: 1.2, fill: 'paper', stroke: 'ink', strokeWidth: 1.2 } },
      { tag: 'rect', attrs: { x: 25.6, y: 5.5, width: 3.2, height: 5.8, rx: 1.2, fill: 'paper', stroke: 'ink', strokeWidth: 1.2 } },
      // Subtle grid hairlines
      { tag: 'line', attrs: { x1: 6, y1: 22.5, x2: 35, y2: 22.5, stroke: 'ink', strokeOpacity: 0.22, strokeWidth: 0.85 } },
      { tag: 'line', attrs: { x1: 6, y1: 29, x2: 35, y2: 29, stroke: 'ink', strokeOpacity: 0.22, strokeWidth: 0.85 } },
      { tag: 'line', attrs: { x1: 15.6, y1: 16, x2: 15.6, y2: 35.5, stroke: 'ink', strokeOpacity: 0.22, strokeWidth: 0.85 } },
      { tag: 'line', attrs: { x1: 25.3, y1: 16, x2: 25.3, y2: 35.5, stroke: 'ink', strokeOpacity: 0.22, strokeWidth: 0.85 } },
      // Day marks + highlighted active day
      { tag: 'rect', attrs: { x: 17.6, y: 17.8, width: 5.7, height: 3.3, rx: 0.8, fill: 'accent', stroke: 'accent', strokeWidth: 0.9 } },
      { tag: 'rect', attrs: { x: 8.6, y: 24.4, width: 4.5, height: 2.8, rx: 0.7, fill: 'stone', stroke: 'ink', strokeWidth: 0.75 } },
      { tag: 'rect', attrs: { x: 27.6, y: 24.4, width: 4.5, height: 2.8, rx: 0.7, fill: 'stone', stroke: 'ink', strokeWidth: 0.75 } },
      { tag: 'rect', attrs: { x: 18.2, y: 30.8, width: 4.5, height: 2.8, rx: 0.7, fill: 'stone', stroke: 'ink', strokeWidth: 0.75 } },
    ],
  },
  {
    name: 'CheckSquare',
    category: 'Primary Sidebar Navigation',
    description: 'Tasks rounded square with checkmark',
    keywords: ['tasks', 'todo', 'check', 'square', 'checkbox', 'sidebar'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Offset stone plate
      { tag: 'rect', attrs: { x: 9.5, y: 9.5, width: 28, height: 28, rx: 4, fill: 'stone', stroke: 'ink' } },
      // Paper check card
      { tag: 'rect', attrs: { x: 6.5, y: 6.5, width: 28, height: 28, rx: 4, fill: 'paper', stroke: 'ink' } },
      // Inner blue tinted square
      { tag: 'rect', attrs: { x: 10.5, y: 10.5, width: 20, height: 20, rx: 2.5, fill: 'accent', fillOpacity: 0.16, stroke: 'accent', strokeWidth: 1.15 } },
      // Crisp checkmark
      { tag: 'polyline', attrs: { points: '14.5,20.8 18.7,25 26.8,15.8', fill: 'none', stroke: 'accent', strokeWidth: 2.2 } },
    ],
  },
  {
    name: 'BookOpen',
    category: 'Primary Sidebar Navigation',
    description: 'Knowledge Vault open notebook',
    keywords: ['book', 'vault', 'knowledge', 'notebook', 'notes', 'sidebar'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Hardcover stone shadow backing
      { tag: 'rect', attrs: { x: 4.5, y: 11.5, width: 35, height: 24.5, rx: 2, fill: 'stone', stroke: 'ink' } },
      // Left paper page
      { tag: 'path', attrs: { d: 'M22 11 C18 8.2 12.2 7.8 6.5 8.5 V31.5 C12.2 30.8 18 31.2 22 34 Z', fill: 'paper', stroke: 'ink' } },
      // Right paper page
      { tag: 'path', attrs: { d: 'M22 11 C26 8.2 31.8 7.8 37.5 8.5 V31.5 C31.8 30.8 26 31.2 22 34 Z', fill: 'paper', stroke: 'ink' } },
      // Highlighted note block on right page
      { tag: 'path', attrs: { d: 'M25.5 14 L34 13.5 V19.5 L25.5 20 Z', fill: 'accent', fillOpacity: 0.18, stroke: 'accent', strokeWidth: 1.05 } },
      // Left page rule lines
      { tag: 'line', attrs: { x1: 10, y1: 14.5, x2: 18.5, y2: 15.2, stroke: 'ink', strokeWidth: 1.05, strokeOpacity: 0.7 } },
      { tag: 'line', attrs: { x1: 10, y1: 19, x2: 18.5, y2: 19.7, stroke: 'ink', strokeWidth: 1, strokeOpacity: 0.45 } },
      { tag: 'line', attrs: { x1: 10, y1: 23.5, x2: 16.8, y2: 24.1, stroke: 'ink', strokeWidth: 1, strokeOpacity: 0.45 } },
      // Right lower rules
      { tag: 'line', attrs: { x1: 25.5, y1: 24, x2: 33.8, y2: 23.4, stroke: 'ink', strokeWidth: 1, strokeOpacity: 0.45 } },
      // Center ribbon bookmark
      { tag: 'path', attrs: { d: 'M21 11 H23 V37 L22 35.5 L21 37 Z', fill: 'accent', stroke: 'accent', strokeWidth: 0.8 } },
    ],
  },
  {
    name: 'CloudSun',
    category: 'Primary Sidebar Navigation',
    description: 'Weather forecast sun peeking behind a cloud',
    keywords: ['weather', 'forecast', 'cloud', 'sun', 'partly', 'sidebar'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Sun rays
      { tag: 'line', attrs: { x1: 27.5, y1: 6.5, x2: 27.5, y2: 9.2, stroke: 'accent', strokeWidth: 1.4 } },
      { tag: 'line', attrs: { x1: 35.5, y1: 10, x2: 33.6, y2: 11.9, stroke: 'accent', strokeWidth: 1.4 } },
      { tag: 'line', attrs: { x1: 38.5, y1: 17.5, x2: 35.8, y2: 17.5, stroke: 'accent', strokeWidth: 1.4 } },
      { tag: 'line', attrs: { x1: 19.8, y1: 9.8, x2: 21.7, y2: 11.7, stroke: 'accent', strokeWidth: 1.4 } },
      // Sun disc
      { tag: 'circle', attrs: { cx: 27.5, cy: 17.5, r: 6.2, fill: 'accent', fillOpacity: 0.22, stroke: 'accent' } },
      // Stone back cloud shelf
      { tag: 'path', attrs: { d: 'M12.5 34.5 H31.5 A6 6 0 0 0 32.2 22.6 A8 8 0 0 0 17.2 20.5 A6.2 6.2 0 0 0 12.5 34.5 Z', fill: 'stone', stroke: 'ink' } },
      // Foreground paper cloud
      { tag: 'path', attrs: { d: 'M10 32.5 H29 A6 6 0 0 0 29.7 20.6 A8 8 0 0 0 14.7 18.5 A6.2 6.2 0 0 0 10 32.5 Z', fill: 'paper', stroke: 'ink' } },
    ],
  },
  {
    name: 'Newspaper',
    category: 'Primary Sidebar Navigation',
    description: 'News broadsheet folded page',
    keywords: ['news', 'broadsheet', 'articles', 'feed', 'press', 'sidebar'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Folded back sheet
      { tag: 'path', attrs: { d: 'M31 12 H36.5 A2 2 0 0 1 38.5 14 V33.5 A3 3 0 0 1 35.5 36.5 H31 Z', fill: 'stone', stroke: 'ink' } },
      // Main broadsheet page
      { tag: 'path', attrs: { d: 'M7.5 7.5 H29.5 A2 2 0 0 1 31.5 9.5 V36.5 H9 A3 3 0 0 1 6 33.5 V9.5 A2 2 0 0 1 7.5 7.5 Z', fill: 'paper', stroke: 'ink' } },
      // Masthead rule
      { tag: 'line', attrs: { x1: 10, y1: 12, x2: 27.5, y2: 12, stroke: 'ink', strokeWidth: 1.5 } },
      // Photo block
      { tag: 'rect', attrs: { x: 10, y: 15.5, width: 17.5, height: 8.5, rx: 1.2, fill: 'accent', fillOpacity: 0.2, stroke: 'accent', strokeWidth: 1.15 } },
      // Body columns
      { tag: 'line', attrs: { x1: 10, y1: 27.5, x2: 17.2, y2: 27.5, stroke: 'ink', strokeWidth: 1.1 } },
      { tag: 'line', attrs: { x1: 10, y1: 31, x2: 17.2, y2: 31, stroke: 'ink', strokeWidth: 1, strokeOpacity: 0.55 } },
      { tag: 'line', attrs: { x1: 20.2, y1: 27.5, x2: 27.5, y2: 27.5, stroke: 'ink', strokeWidth: 1.1 } },
      { tag: 'line', attrs: { x1: 20.2, y1: 31, x2: 25.5, y2: 31, stroke: 'ink', strokeWidth: 1, strokeOpacity: 0.55 } },
    ],
  },
  {
    name: 'Blocks',
    category: 'Primary Sidebar Navigation',
    description: 'Plugins modular interlocking blocks',
    keywords: ['plugins', 'blocks', 'modules', 'extensions', 'addons', 'sidebar'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Backing shadow base
      { tag: 'rect', attrs: { x: 8, y: 21.5, width: 14, height: 14, rx: 2, fill: 'stone', stroke: 'ink' } },
      { tag: 'rect', attrs: { x: 22, y: 21.5, width: 14, height: 14, rx: 2, fill: 'stone', stroke: 'ink' } },
      { tag: 'rect', attrs: { x: 8, y: 7.5, width: 14, height: 14, rx: 2, fill: 'stone', stroke: 'ink' } },
      // Front face modules
      { tag: 'rect', attrs: { x: 6.5, y: 20, width: 13.5, height: 13.5, rx: 2, fill: 'paper', stroke: 'ink' } },
      { tag: 'rect', attrs: { x: 20, y: 20, width: 13.5, height: 13.5, rx: 2, fill: 'paper', stroke: 'ink' } },
      { tag: 'rect', attrs: { x: 6.5, y: 6.5, width: 13.5, height: 13.5, rx: 2, fill: 'paper', stroke: 'ink' } },
      // Floating accent plugin block docking into top-right corner
      { tag: 'rect', attrs: { x: 25.5, y: 6.5, width: 12, height: 12, rx: 2, fill: 'accent', fillOpacity: 0.22, stroke: 'accent' } },
      { tag: 'circle', attrs: { cx: 31.5, cy: 12.5, r: 2, fill: 'paper', stroke: 'accent', strokeWidth: 1.15 } },
      // Subtle center rivets
      { tag: 'circle', attrs: { cx: 13.25, cy: 26.75, r: 1.6, fill: 'stone', stroke: 'ink', strokeWidth: 0.9 } },
      { tag: 'circle', attrs: { cx: 26.75, cy: 26.75, r: 1.6, fill: 'stone', stroke: 'ink', strokeWidth: 0.9 } },
      { tag: 'circle', attrs: { cx: 13.25, cy: 13.25, r: 1.6, fill: 'stone', stroke: 'ink', strokeWidth: 0.9 } },
    ],
  },
  {
    name: 'Globe',
    category: 'Primary Sidebar Navigation',
    description: 'Browser clean meridian globe',
    keywords: ['browser', 'globe', 'web', 'internet', 'world', 'sidebar'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Offset stone shadow sphere
      { tag: 'circle', attrs: { cx: 23.6, cy: 23.6, r: 15, fill: 'stone', stroke: 'ink' } },
      // Main paper globe
      { tag: 'circle', attrs: { cx: 21.5, cy: 21.5, r: 15, fill: 'paper', stroke: 'ink' } },
      // Subtle accented central meridian band
      { tag: 'ellipse', attrs: { cx: 21.5, cy: 21.5, rx: 6.5, ry: 15, fill: 'accent', fillOpacity: 0.14, stroke: 'accent' } },
      // Equator & latitude rules
      { tag: 'line', attrs: { x1: 6.5, y1: 21.5, x2: 36.5, y2: 21.5, stroke: 'ink' } },
      { tag: 'line', attrs: { x1: 9.2, y1: 14, x2: 33.8, y2: 14, stroke: 'ink', strokeOpacity: 0.35, strokeWidth: 0.9 } },
      { tag: 'line', attrs: { x1: 9.2, y1: 29, x2: 33.8, y2: 29, stroke: 'ink', strokeOpacity: 0.35, strokeWidth: 0.9 } },
    ],
  },
  {
    name: 'Sparkles',
    category: 'Primary Sidebar Navigation',
    description: 'AI Agent restrained geometric 4-point star sparkles',
    keywords: ['ai', 'agent', 'sparkles', 'stars', 'assistant', 'sidebar'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Shadow plate behind primary star
      { tag: 'path', attrs: { d: 'M21.5 9 L24.5 19 L34.5 22 L24.5 25 L21.5 35 L18.5 25 L8.5 22 L18.5 19 Z', fill: 'stone', stroke: 'ink' } },
      // Primary geometric 4-point star
      { tag: 'path', attrs: { d: 'M19.5 6.5 L22.7 16.8 L33 20 L22.7 23.2 L19.5 33.5 L16.3 23.2 L6 20 L16.3 16.8 Z', fill: 'paper', stroke: 'ink' } },
      // Inner blue diamond core
      { tag: 'polygon', attrs: { points: '19.5,14.5 25,20 19.5,25.5 14,20', fill: 'accent', fillOpacity: 0.22, stroke: 'accent', strokeWidth: 1.1 } },
      // Companion accent star top-right
      { tag: 'path', attrs: { d: 'M34 6 L35.4 10.6 L40 12 L35.4 13.4 L34 18 L32.6 13.4 L28 12 L32.6 10.6 Z', fill: 'accent', fillOpacity: 0.25, stroke: 'accent', strokeWidth: 1.15 } },
      // Small drafting dot
      { tag: 'circle', attrs: { cx: 33.5, cy: 32.5, r: 2, fill: 'stone', stroke: 'ink', strokeWidth: 1.1 } },
    ],
  },

  // =========================================================================
  // 2. SHELL, SEARCH & LINKS (4)
  // =========================================================================
  {
    name: 'Search',
    category: 'Shell, Search & Links',
    description: 'Global search (Ctrl+K) magnifying glass',
    keywords: ['search', 'find', 'query', 'ctrl+k', 'lookup', 'glass'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Handle shadow & barrel
      { tag: 'line', attrs: { x1: 27.5, y1: 27.5, x2: 37.5, y2: 37.5, stroke: 'ink', strokeWidth: 4.6 } },
      { tag: 'line', attrs: { x1: 27.5, y1: 27.5, x2: 37.5, y2: 37.5, stroke: 'stone', strokeWidth: 2.2 } },
      // Outer ring shadow
      { tag: 'circle', attrs: { cx: 20, cy: 20, r: 12.2, fill: 'stone', stroke: 'ink' } },
      // Main paper bezel
      { tag: 'circle', attrs: { cx: 18.5, cy: 18.5, r: 12.2, fill: 'paper', stroke: 'ink' } },
      // Blue tinted lens glass
      { tag: 'circle', attrs: { cx: 18.5, cy: 18.5, r: 8.6, fill: 'accent', fillOpacity: 0.16, stroke: 'accent', strokeWidth: 1.25 } },
      // Optical glint arc
      { tag: 'path', attrs: { d: 'M13.8 17 A5.2 5.2 0 0 1 17 13.8', fill: 'none', stroke: 'paper', strokeWidth: 1.6 } },
    ],
  },
  {
    name: 'Pin',
    category: 'Shell, Search & Links',
    description: 'Pin sidebar open pushpin',
    keywords: ['pin', 'lock', 'sidebar', 'anchor', 'keep', 'dock'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Needle shaft
      { tag: 'line', attrs: { x1: 18, y1: 26, x2: 7.5, y2: 36.5, stroke: 'ink', strokeWidth: 1.8 } },
      // Lower flange plate shadow
      { tag: 'path', attrs: { d: 'M14 19.5 L24.5 30 L27.5 27 L17 16.5 Z', fill: 'stone', stroke: 'ink' } },
      // Pin barrel body
      { tag: 'path', attrs: { d: 'M17.5 16 L24.5 9 L35 19.5 L28 26.5 Z', fill: 'paper', stroke: 'ink' } },
      // Accent top cap
      { tag: 'path', attrs: { d: 'M23 7.5 L26 4.5 L39.5 18 L36.5 21 Z', fill: 'accent', fillOpacity: 0.24, stroke: 'accent' } },
      // Front flange
      { tag: 'line', attrs: { x1: 11.5, y1: 18.5, x2: 25.5, y2: 32.5, stroke: 'ink', strokeWidth: 1.6 } },
    ],
  },
  {
    name: 'PinOff',
    category: 'Shell, Search & Links',
    description: 'Unpin or collapse sidebar pushpin with diagonal slash',
    keywords: ['pinoff', 'unpin', 'collapse', 'sidebar', 'undock', 'hide'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Needle shaft
      { tag: 'line', attrs: { x1: 18, y1: 26, x2: 7.5, y2: 36.5, stroke: 'ink', strokeWidth: 1.6 } },
      // Muted stone pin body (unpinned)
      { tag: 'path', attrs: { d: 'M14 19.5 L24.5 30 L27.5 27 L17 16.5 Z', fill: 'stone', stroke: 'ink' } },
      { tag: 'path', attrs: { d: 'M17.5 16 L24.5 9 L35 19.5 L28 26.5 Z', fill: 'paper', stroke: 'ink' } },
      { tag: 'path', attrs: { d: 'M23 7.5 L26 4.5 L39.5 18 L36.5 21 Z', fill: 'stone', stroke: 'ink' } },
      { tag: 'line', attrs: { x1: 11.5, y1: 18.5, x2: 25.5, y2: 32.5, stroke: 'ink', strokeWidth: 1.5 } },
      // Bold paper halo behind slash for clean optical break
      { tag: 'line', attrs: { x1: 7, y1: 7, x2: 37, y2: 37, stroke: 'paper', strokeWidth: 4.5 } },
      // Accent diagonal slash
      { tag: 'line', attrs: { x1: 7, y1: 7, x2: 37, y2: 37, stroke: 'accent', strokeWidth: 1.9 } },
    ],
  },
  {
    name: 'ArrowUpRight',
    category: 'Shell, Search & Links',
    description: 'External link or jump-to-note diagonal arrow',
    keywords: ['arrow', 'external', 'link', 'open', 'jump', 'navigate'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Backing tile
      { tag: 'rect', attrs: { x: 9, y: 11, width: 25, height: 25, rx: 3, fill: 'stone', stroke: 'ink' } },
      // Paper frame
      { tag: 'rect', attrs: { x: 6, y: 8, width: 25, height: 25, rx: 3, fill: 'paper', stroke: 'ink' } },
      // Corner blue accent wash
      { tag: 'rect', attrs: { x: 18, y: 8, width: 13, height: 13, rx: 2, fill: 'accent', fillOpacity: 0.16, stroke: 'none' } },
      // Paper halo under diagonal shaft
      { tag: 'line', attrs: { x1: 15, y1: 25, x2: 35, y2: 9, stroke: 'paper', strokeWidth: 4.5 } },
      // Bold external arrow
      { tag: 'line', attrs: { x1: 15, y1: 25, x2: 36, y2: 8, stroke: 'accent', strokeWidth: 1.9 } },
      { tag: 'polyline', attrs: { points: '24,8 36,8 36,20', fill: 'none', stroke: 'accent', strokeWidth: 1.9 } },
    ],
  },

  // =========================================================================
  // 3. ACTIONS & CONTROLS (8)
  // =========================================================================
  {
    name: 'Plus',
    category: 'Actions & Controls',
    description: 'Add contact, task, or new item',
    keywords: ['plus', 'add', 'create', 'new', 'insert'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Offset stone disc
      { tag: 'circle', attrs: { cx: 23.8, cy: 23.8, r: 15, fill: 'stone', stroke: 'ink' } },
      // Main paper disc
      { tag: 'circle', attrs: { cx: 21.5, cy: 21.5, r: 15, fill: 'paper', stroke: 'ink' } },
      // Subtle blue inner halo
      { tag: 'circle', attrs: { cx: 21.5, cy: 21.5, r: 11, fill: 'accent', fillOpacity: 0.14, stroke: 'accent', strokeWidth: 1 } },
      // Crisp plus geometry
      { tag: 'line', attrs: { x1: 21.5, y1: 13.5, x2: 21.5, y2: 29.5, stroke: 'accent', strokeWidth: 2.2 } },
      { tag: 'line', attrs: { x1: 13.5, y1: 21.5, x2: 29.5, y2: 21.5, stroke: 'accent', strokeWidth: 2.2 } },
    ],
  },
  {
    name: 'X',
    category: 'Actions & Controls',
    description: 'Close modal, reject action, or clear search',
    keywords: ['close', 'cancel', 'clear', 'reject', 'dismiss', 'x'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Offset stone tile
      { tag: 'rect', attrs: { x: 9.5, y: 9.5, width: 28, height: 28, rx: 4, fill: 'stone', stroke: 'ink' } },
      // Paper tile
      { tag: 'rect', attrs: { x: 6.5, y: 6.5, width: 28, height: 28, rx: 4, fill: 'paper', stroke: 'ink' } },
      // Inner rule square
      { tag: 'rect', attrs: { x: 11, y: 11, width: 19, height: 19, rx: 2, fill: 'stone', fillOpacity: 0.35, stroke: 'ink', strokeOpacity: 0.25, strokeWidth: 0.85 } },
      // Bold X strokes
      { tag: 'line', attrs: { x1: 14, y1: 14, x2: 27, y2: 27, stroke: 'ink', strokeWidth: 2.1 } },
      { tag: 'line', attrs: { x1: 27, y1: 14, x2: 14, y2: 27, stroke: 'accent', strokeWidth: 2.1 } },
    ],
  },
  {
    name: 'Check',
    category: 'Actions & Controls',
    description: 'Approve, confirm, or enabled state',
    keywords: ['check', 'confirm', 'approve', 'done', 'enabled', 'tick'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Offset stone seal
      { tag: 'circle', attrs: { cx: 23.8, cy: 23.8, r: 15, fill: 'stone', stroke: 'ink' } },
      // Main paper seal
      { tag: 'circle', attrs: { cx: 21.5, cy: 21.5, r: 15, fill: 'paper', stroke: 'ink' } },
      // Accent inner ring
      { tag: 'circle', attrs: { cx: 21.5, cy: 21.5, r: 11, fill: 'accent', fillOpacity: 0.18, stroke: 'accent', strokeWidth: 1.1 } },
      // Bold checkmark
      { tag: 'polyline', attrs: { points: '14.5,21.8 19.3,26.6 28.8,16.5', fill: 'none', stroke: 'accent', strokeWidth: 2.3 } },
    ],
  },
  {
    name: 'Trash2',
    category: 'Actions & Controls',
    description: 'Delete task or remove item',
    keywords: ['trash', 'delete', 'remove', 'bin', 'discard'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Lid handle
      { tag: 'path', attrs: { d: 'M17 10.5 V7.5 A1.5 1.5 0 0 1 18.5 6 H25.5 A1.5 1.5 0 0 1 27 7.5 V10.5', fill: 'none', stroke: 'ink' } },
      // Offset depth bin shadow
      { tag: 'path', attrs: { d: 'M12.5 13.5 H34.5 L32 37 A2.2 2.2 0 0 1 29.8 39 H17.2 A2.2 2.2 0 0 1 15 37 Z', fill: 'stone', stroke: 'ink' } },
      // Front paper bin
      { tag: 'path', attrs: { d: 'M10 11.5 H32 L29.5 35 A2.2 2.2 0 0 1 27.3 37 H14.7 A2.2 2.2 0 0 1 12.5 35 Z', fill: 'paper', stroke: 'ink' } },
      // Lid bar
      { tag: 'rect', attrs: { x: 7.5, y: 10, width: 27, height: 3.5, rx: 1.2, fill: 'accent', fillOpacity: 0.2, stroke: 'accent' } },
      // Vertical ribs
      { tag: 'line', attrs: { x1: 17.5, y1: 18, x2: 18, y2: 31.5, stroke: 'ink', strokeOpacity: 0.7 } },
      { tag: 'line', attrs: { x1: 21, y1: 18, x2: 21, y2: 31.5, stroke: 'accent', strokeWidth: 1.3 } },
      { tag: 'line', attrs: { x1: 24.5, y1: 18, x2: 24, y2: 31.5, stroke: 'ink', strokeOpacity: 0.7 } },
    ],
  },
  {
    name: 'Send',
    category: 'Actions & Controls',
    description: 'Run agent prompt paper plane',
    keywords: ['send', 'submit', 'run', 'prompt', 'plane', 'message'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Subtle flight dashed path
      { tag: 'path', attrs: { d: 'M5.5 36.5 Q10.5 33 14.5 30', fill: 'none', stroke: 'accent', strokeWidth: 1.15, strokeDasharray: '2 2.5' } },
      // Lower shadow wing
      { tag: 'polygon', attrs: { points: '37.5,7.5 18.5,24.5 24,37.5', fill: 'stone', stroke: 'ink' } },
      // Upper paper wing
      { tag: 'polygon', attrs: { points: '37.5,7.5 6.5,19 18.5,24.5', fill: 'paper', stroke: 'ink' } },
      // Folded blue keel triangle
      { tag: 'polygon', attrs: { points: '37.5,7.5 18.5,24.5 21.5,31', fill: 'accent', fillOpacity: 0.24, stroke: 'accent' } },
    ],
  },
  {
    name: 'Download',
    category: 'Actions & Controls',
    description: 'Install plugin or download asset',
    keywords: ['download', 'install', 'save', 'export', 'plugin'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Stone backing base
      { tag: 'path', attrs: { d: 'M8.5 28.5 H38.5 V35.5 A2.5 2.5 0 0 1 36 38 H11 A2.5 2.5 0 0 1 8.5 35.5 Z', fill: 'stone', stroke: 'ink' } },
      // Paper tray front
      { tag: 'path', attrs: { d: 'M6 26 H36 V33 A2.5 2.5 0 0 1 33.5 35.5 H8.5 A2.5 2.5 0 0 1 6 33 Z', fill: 'paper', stroke: 'ink' } },
      // Tray indicator slot
      { tag: 'rect', attrs: { x: 14, y: 29.8, width: 14, height: 2.4, rx: 1, fill: 'accent', fillOpacity: 0.22, stroke: 'accent', strokeWidth: 0.9 } },
      // Thick arrow shaft & head
      { tag: 'path', attrs: { d: 'M18.2 6.5 H23.8 V17.5 H29.5 L21 26.5 L12.5 17.5 H18.2 Z', fill: 'accent', fillOpacity: 0.22, stroke: 'accent', strokeWidth: 1.35 } },
    ],
  },
  {
    name: 'Power',
    category: 'Actions & Controls',
    description: 'Enable or disable plugin toggle',
    keywords: ['power', 'toggle', 'enable', 'disable', 'switch', 'on', 'off'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Offset stone disc
      { tag: 'circle', attrs: { cx: 23.8, cy: 23.8, r: 15, fill: 'stone', stroke: 'ink' } },
      // Paper dial face
      { tag: 'circle', attrs: { cx: 21.5, cy: 21.5, r: 15, fill: 'paper', stroke: 'ink' } },
      // Blue recessed ring tint
      { tag: 'circle', attrs: { cx: 21.5, cy: 21.5, r: 10.5, fill: 'accent', fillOpacity: 0.14, stroke: 'none' } },
      // Power arc & stem
      { tag: 'path', attrs: { d: 'M15.8 14.8 A8.8 8.8 0 1 0 27.2 14.8', fill: 'none', stroke: 'ink', strokeWidth: 2 } },
      { tag: 'line', attrs: { x1: 21.5, y1: 11, x2: 21.5, y2: 20.5, stroke: 'accent', strokeWidth: 2.2 } },
    ],
  },
  {
    name: 'BookmarkPlus',
    category: 'Actions & Controls',
    description: 'Save new bookmark',
    keywords: ['bookmark', 'plus', 'save', 'add', 'reading', 'later'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Offset stone ribbon shadow
      { tag: 'path', attrs: { d: 'M13.5 8.5 H31.5 A2 2 0 0 1 33.5 10.5 V38.5 L22.5 31.5 L11.5 38.5 V10.5 A2 2 0 0 1 13.5 8.5 Z', fill: 'stone', stroke: 'ink' } },
      // Paper ribbon
      { tag: 'path', attrs: { d: 'M11 6 H29 A2 2 0 0 1 31 8 V36 L20 29 L9 36 V8 A2 2 0 0 1 11 6 Z', fill: 'paper', stroke: 'ink' } },
      // Top blue header band
      { tag: 'rect', attrs: { x: 9, y: 6, width: 22, height: 5.5, rx: 1.5, fill: 'accent', fillOpacity: 0.2, stroke: 'accent', strokeWidth: 1.1 } },
      // Plus sign inside ribbon
      { tag: 'line', attrs: { x1: 20, y1: 15.5, x2: 20, y2: 24.5, stroke: 'accent', strokeWidth: 1.9 } },
      { tag: 'line', attrs: { x1: 15.5, y1: 20, x2: 24.5, y2: 20, stroke: 'accent', strokeWidth: 1.9 } },
    ],
  },

  // =========================================================================
  // 4. MAIL, NOTES & CONTACTS (8)
  // =========================================================================
  {
    name: 'Mail',
    category: 'Mail, Notes & Contacts',
    description: 'Unread or mark unread closed envelope',
    keywords: ['mail', 'email', 'unread', 'envelope', 'closed', 'letter'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Offset stone backing envelope
      { tag: 'rect', attrs: { x: 8, y: 13.5, width: 31, height: 22, rx: 2.2, fill: 'stone', stroke: 'ink' } },
      // Foreground paper envelope
      { tag: 'rect', attrs: { x: 5.5, y: 11, width: 31, height: 22, rx: 2.2, fill: 'paper', stroke: 'ink' } },
      // Subtle lower V fold shadows
      { tag: 'line', attrs: { x1: 6.5, y1: 31.8, x2: 16.5, y2: 22.5, stroke: 'ink', strokeOpacity: 0.35, strokeWidth: 1 } },
      { tag: 'line', attrs: { x1: 35.5, y1: 31.8, x2: 25.5, y2: 22.5, stroke: 'ink', strokeOpacity: 0.35, strokeWidth: 1 } },
      // Blue tinted closed top V-flap
      { tag: 'polygon', attrs: { points: '5.5,12 21,24.2 36.5,12', fill: 'accent', fillOpacity: 0.18, stroke: 'accent', strokeWidth: 1.35 } },
      // Wax/unread dot
      { tag: 'circle', attrs: { cx: 21, cy: 24.2, r: 2, fill: 'accent', stroke: 'paper', strokeWidth: 0.8 } },
    ],
  },
  {
    name: 'MailOpen',
    category: 'Mail, Notes & Contacts',
    description: 'Read or mark read open envelope',
    keywords: ['mailopen', 'read', 'opened', 'envelope', 'email', 'message'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Open peaked back flap
      { tag: 'polygon', attrs: { points: '5.5,19 21,7.5 36.5,19', fill: 'stone', stroke: 'ink' } },
      // Letter slip peeking out of opened envelope
      { tag: 'rect', attrs: { x: 11, y: 12.5, width: 20, height: 15, rx: 1.5, fill: 'accent', fillOpacity: 0.18, stroke: 'accent', strokeWidth: 1.2 } },
      { tag: 'line', attrs: { x1: 14.5, y1: 16.5, x2: 27.5, y2: 16.5, stroke: 'accent', strokeWidth: 1.1 } },
      { tag: 'line', attrs: { x1: 14.5, y1: 19.8, x2: 23.5, y2: 19.8, stroke: 'accent', strokeWidth: 1, strokeOpacity: 0.7 } },
      // Front envelope pocket
      { tag: 'path', attrs: { d: 'M5.5 19 L21 28.5 L36.5 19 V34.5 A2.2 2.2 0 0 1 34.3 36.7 H7.7 A2.2 2.2 0 0 1 5.5 34.5 Z', fill: 'paper', stroke: 'ink' } },
      { tag: 'line', attrs: { x1: 6.5, y1: 35.5, x2: 16.5, y2: 26, stroke: 'ink', strokeOpacity: 0.3, strokeWidth: 0.95 } },
      { tag: 'line', attrs: { x1: 35.5, y1: 35.5, x2: 25.5, y2: 26, stroke: 'ink', strokeOpacity: 0.3, strokeWidth: 0.95 } },
    ],
  },
  {
    name: 'FileText',
    category: 'Mail, Notes & Contacts',
    description: 'Markdown note or clip to vault document',
    keywords: ['file', 'note', 'markdown', 'document', 'clip', 'text'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Backing shadow page
      { tag: 'path', attrs: { d: 'M12 8.5 H28.5 L36 16 V36.5 A2 2 0 0 1 34 38.5 H12 A2 2 0 0 1 10 36.5 V10.5 A2 2 0 0 1 12 8.5 Z', fill: 'stone', stroke: 'ink' } },
      // Foreground paper page
      { tag: 'path', attrs: { d: 'M9.5 6 H26 L33.5 13.5 V34 A2 2 0 0 1 31.5 36 H9.5 A2 2 0 0 1 7.5 34 V8 A2 2 0 0 1 9.5 6 Z', fill: 'paper', stroke: 'ink' } },
      // Folded corner dog-ear
      { tag: 'polygon', attrs: { points: '26,6 26,13.5 33.5,13.5', fill: 'accent', fillOpacity: 0.22, stroke: 'accent', strokeWidth: 1.15 } },
      // Title bar & body rules
      { tag: 'rect', attrs: { x: 11.5, y: 12.5, width: 10.5, height: 3.5, rx: 0.8, fill: 'accent', fillOpacity: 0.18, stroke: 'accent', strokeWidth: 1 } },
      { tag: 'line', attrs: { x1: 11.5, y1: 20.5, x2: 28.5, y2: 20.5, stroke: 'ink', strokeWidth: 1.25 } },
      { tag: 'line', attrs: { x1: 11.5, y1: 25, x2: 28.5, y2: 25, stroke: 'ink', strokeOpacity: 0.65, strokeWidth: 1.1 } },
      { tag: 'line', attrs: { x1: 11.5, y1: 29.5, x2: 23, y2: 29.5, stroke: 'ink', strokeOpacity: 0.65, strokeWidth: 1.1 } },
    ],
  },
  {
    name: 'FilePlus2',
    category: 'Mail, Notes & Contacts',
    description: 'Create new note document',
    keywords: ['file', 'new', 'note', 'create', 'add', 'document'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Backing shadow page
      { tag: 'path', attrs: { d: 'M12 8.5 H28.5 L36 16 V36.5 A2 2 0 0 1 34 38.5 H12 A2 2 0 0 1 10 36.5 V10.5 A2 2 0 0 1 12 8.5 Z', fill: 'stone', stroke: 'ink' } },
      // Foreground paper page
      { tag: 'path', attrs: { d: 'M9.5 6 H26 L33.5 13.5 V34 A2 2 0 0 1 31.5 36 H9.5 A2 2 0 0 1 7.5 34 V8 A2 2 0 0 1 9.5 6 Z', fill: 'paper', stroke: 'ink' } },
      // Folded corner dog-ear
      { tag: 'polygon', attrs: { points: '26,6 26,13.5 33.5,13.5', fill: 'stone', stroke: 'ink', strokeWidth: 1.1 } },
      // Circular plus badge overlapping page center
      { tag: 'circle', attrs: { cx: 20.5, cy: 23.5, r: 7.2, fill: 'accent', fillOpacity: 0.18, stroke: 'accent', strokeWidth: 1.25 } },
      { tag: 'line', attrs: { x1: 20.5, y1: 19.5, x2: 20.5, y2: 27.5, stroke: 'accent', strokeWidth: 1.9 } },
      { tag: 'line', attrs: { x1: 16.5, y1: 23.5, x2: 24.5, y2: 23.5, stroke: 'accent', strokeWidth: 1.9 } },
    ],
  },
  {
    name: 'Link2',
    category: 'Mail, Notes & Contacts',
    description: 'Outbound [[wiki-link]] chain link',
    keywords: ['link', 'wiki', 'chain', 'reference', 'backlink', 'url'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Left stone-backed pill link
      { tag: 'rect', attrs: { x: 5.5, y: 15, width: 17.5, height: 14, rx: 7, fill: 'stone', stroke: 'ink' } },
      { tag: 'rect', attrs: { x: 9, y: 18.5, width: 10.5, height: 7, rx: 3.5, fill: 'paper', stroke: 'ink', strokeWidth: 1.1 } },
      // Right paper pill link
      { tag: 'rect', attrs: { x: 21, y: 15, width: 17.5, height: 14, rx: 7, fill: 'paper', stroke: 'ink' } },
      { tag: 'rect', attrs: { x: 24.5, y: 18.5, width: 10.5, height: 7, rx: 3.5, fill: 'accent', fillOpacity: 0.16, stroke: 'accent', strokeWidth: 1.1 } },
      // Central coupling bar halo + accent stroke
      { tag: 'line', attrs: { x1: 15.5, y1: 22, x2: 28.5, y2: 22, stroke: 'paper', strokeWidth: 4.4 } },
      { tag: 'line', attrs: { x1: 15.5, y1: 22, x2: 28.5, y2: 22, stroke: 'accent', strokeWidth: 2 } },
    ],
  },
  {
    name: 'Tag',
    category: 'Mail, Notes & Contacts',
    description: 'Vault #tag label',
    keywords: ['tag', 'label', 'hashtag', 'category', 'taxonomy', 'metadata'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Offset stone shadow tag
      { tag: 'path', attrs: { d: 'M9 21.5 V10 A2 2 0 0 1 11 8 H22.5 L38.5 24 A2.2 2.2 0 0 1 38.5 27 L27 38.5 A2.2 2.2 0 0 1 24 38.5 Z', fill: 'stone', stroke: 'ink' } },
      // Main paper tag
      { tag: 'path', attrs: { d: 'M6.5 19 V7.5 A2 2 0 0 1 8.5 5.5 H20 L36 21.5 A2.2 2.2 0 0 1 36 24.5 L24.5 36 A2.2 2.2 0 0 1 21.5 36 Z', fill: 'paper', stroke: 'ink' } },
      // Accent diagonal stripe across tag body
      { tag: 'polygon', attrs: { points: '17,28 28,17 34.5,23.5 23.5,34.5', fill: 'accent', fillOpacity: 0.18, stroke: 'accent', strokeWidth: 1.05 } },
      // Punch hole eyelet
      { tag: 'circle', attrs: { cx: 13.5, cy: 12.5, r: 2.6, fill: 'stone', stroke: 'ink', strokeWidth: 1.2 } },
      { tag: 'circle', attrs: { cx: 13.5, cy: 12.5, r: 1, fill: 'accent', stroke: 'accent', strokeWidth: 0.6 } },
    ],
  },
  {
    name: 'User',
    category: 'Mail, Notes & Contacts',
    description: 'Single contact search hit',
    keywords: ['user', 'person', 'contact', 'profile', 'single'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Backing portrait frame
      { tag: 'circle', attrs: { cx: 23.5, cy: 23.5, r: 15, fill: 'stone', stroke: 'ink' } },
      { tag: 'circle', attrs: { cx: 21.5, cy: 21.5, r: 15, fill: 'paper', stroke: 'ink' } },
      // Subtle blue tint behind bust
      { tag: 'circle', attrs: { cx: 21.5, cy: 21.5, r: 12, fill: 'accent', fillOpacity: 0.12, stroke: 'none' } },
      // Shoulders
      { tag: 'path', attrs: { d: 'M11.5 32.5 C12.5 26.8 16.5 24 21.5 24 C26.5 24 30.5 26.8 31.5 32.5 A14.8 14.8 0 0 1 11.5 32.5 Z', fill: 'stone', stroke: 'ink' } },
      // Collar chevron
      { tag: 'polyline', attrs: { points: '18.2,24.6 21.5,28.5 24.8,24.6', fill: 'none', stroke: 'accent', strokeWidth: 1.3 } },
      // Head
      { tag: 'circle', attrs: { cx: 21.5, cy: 16.5, r: 5.2, fill: 'paper', stroke: 'ink' } },
    ],
  },
  {
    name: 'Users',
    category: 'Mail, Notes & Contacts',
    description: 'Contacts directory, attendees, or @mentions',
    keywords: ['users', 'contacts', 'people', 'attendees', 'mentions', 'group'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Secondary companion person (offset right, warm stone)
      { tag: 'path', attrs: { d: 'M24.5 35.5 V31.5 C24.5 27.5 27.2 25 31 25 C34.8 25 37.5 27.5 37.5 31.5 V35.5 Z', fill: 'stone', stroke: 'ink' } },
      { tag: 'circle', attrs: { cx: 31, cy: 17.5, r: 4.4, fill: 'stone', stroke: 'ink' } },
      // Primary foreground person
      { tag: 'path', attrs: { d: 'M6.5 36.5 V31 C6.5 26.2 10.6 23.2 16.5 23.2 C22.4 23.2 26.5 26.2 26.5 31 V36.5 Z', fill: 'accent', fillOpacity: 0.2, stroke: 'accent' } },
      { tag: 'circle', attrs: { cx: 16.5, cy: 15.2, r: 5.4, fill: 'paper', stroke: 'ink' } },
      // Collar detail
      { tag: 'polyline', attrs: { points: '13.5,23.6 16.5,27.5 19.5,23.6', fill: 'none', stroke: 'accent', strokeWidth: 1.3 } },
    ],
  },

  // =========================================================================
  // 5. SAVED STATES & SECURITY (4)
  // =========================================================================
  {
    name: 'Bookmark',
    category: 'Saved States & Security',
    description: 'Save article outline ribbon',
    keywords: ['bookmark', 'save', 'article', 'ribbon', 'outline'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Offset stone shadow ribbon
      { tag: 'path', attrs: { d: 'M14 8.5 H32 A2 2 0 0 1 34 10.5 V38.5 L23 31.5 L12 38.5 V10.5 A2 2 0 0 1 14 8.5 Z', fill: 'stone', stroke: 'ink' } },
      // Main paper ribbon
      { tag: 'path', attrs: { d: 'M11.5 6 H29.5 A2 2 0 0 1 31.5 8 V36 L20.5 29 L9.5 36 V8 A2 2 0 0 1 11.5 6 Z', fill: 'paper', stroke: 'ink' } },
      // Subtle top drafting stitch & bar
      { tag: 'rect', attrs: { x: 9.5, y: 6, width: 22, height: 6.5, rx: 1.5, fill: 'stone', fillOpacity: 0.55, stroke: 'ink', strokeWidth: 1.15 } },
      { tag: 'line', attrs: { x1: 14, y1: 17.5, x2: 27, y2: 17.5, stroke: 'ink', strokeOpacity: 0.35, strokeWidth: 1 } },
      { tag: 'line', attrs: { x1: 14, y1: 22, x2: 24, y2: 22, stroke: 'ink', strokeOpacity: 0.35, strokeWidth: 1 } },
    ],
  },
  {
    name: 'BookmarkCheck',
    category: 'Saved States & Security',
    description: 'Article saved bookmark with checkmark',
    keywords: ['bookmarkcheck', 'saved', 'article', 'verified', 'check'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Offset stone shadow ribbon
      { tag: 'path', attrs: { d: 'M14 8.5 H32 A2 2 0 0 1 34 10.5 V38.5 L23 31.5 L12 38.5 V10.5 A2 2 0 0 1 14 8.5 Z', fill: 'stone', stroke: 'ink' } },
      // Main paper ribbon
      { tag: 'path', attrs: { d: 'M11.5 6 H29.5 A2 2 0 0 1 31.5 8 V36 L20.5 29 L9.5 36 V8 A2 2 0 0 1 11.5 6 Z', fill: 'paper', stroke: 'ink' } },
      // Accented top band
      { tag: 'rect', attrs: { x: 9.5, y: 6, width: 22, height: 6.5, rx: 1.5, fill: 'accent', fillOpacity: 0.22, stroke: 'accent', strokeWidth: 1.15 } },
      // Verified checkmark inside blue disc
      { tag: 'circle', attrs: { cx: 20.5, cy: 20.5, r: 6.2, fill: 'accent', fillOpacity: 0.16, stroke: 'accent', strokeWidth: 1.1 } },
      { tag: 'polyline', attrs: { points: '17.2,20.7 19.6,23.1 24.1,18.1', fill: 'none', stroke: 'accent', strokeWidth: 1.9 } },
    ],
  },
  {
    name: 'ShieldAlert',
    category: 'Saved States & Security',
    description: 'Agent approval queue or strict sign-off warning',
    keywords: ['shield', 'alert', 'warning', 'approval', 'queue', 'security'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Offset stone shield backing
      { tag: 'path', attrs: { d: 'M24 7.5 L37.5 12.5 V22.8 C37.5 31.5 31.5 36.8 24 39.5 C16.5 36.8 10.5 31.5 10.5 22.8 V12.5 Z', fill: 'stone', stroke: 'ink' } },
      // Main paper shield
      { tag: 'path', attrs: { d: 'M21.5 5.5 L35 10.5 V20.8 C35 29.5 29 34.8 21.5 37.5 C14 34.8 8 29.5 8 20.8 V10.5 Z', fill: 'paper', stroke: 'ink' } },
      // Split center panel shadow
      { tag: 'path', attrs: { d: 'M21.5 8.5 L32 12.4 V20.6 C32 27.6 27.2 31.8 21.5 34.2 Z', fill: 'stone', fillOpacity: 0.55, stroke: 'none' } },
      // Exclamation mark with clear gap above dot
      { tag: 'line', attrs: { x1: 21.5, y1: 13.5, x2: 21.5, y2: 22.8, stroke: 'ink', strokeWidth: 2.3 } },
      { tag: 'circle', attrs: { cx: 21.5, cy: 27.8, r: 1.75, fill: 'accent', stroke: 'accent', strokeWidth: 0.8 } },
    ],
  },
  {
    name: 'ShieldCheck',
    category: 'Saved States & Security',
    description: 'Plugin permission boundary or verified state',
    keywords: ['shield', 'check', 'verified', 'security', 'permission', 'safe'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Offset stone shield backing
      { tag: 'path', attrs: { d: 'M24 7.5 L37.5 12.5 V22.8 C37.5 31.5 31.5 36.8 24 39.5 C16.5 36.8 10.5 31.5 10.5 22.8 V12.5 Z', fill: 'stone', stroke: 'ink' } },
      // Main paper shield
      { tag: 'path', attrs: { d: 'M21.5 5.5 L35 10.5 V20.8 C35 29.5 29 34.8 21.5 37.5 C14 34.8 8 29.5 8 20.8 V10.5 Z', fill: 'paper', stroke: 'ink' } },
      // Blue tinted interior shield crest
      { tag: 'path', attrs: { d: 'M21.5 9.2 L31.2 12.8 V20.5 C31.2 27.2 26.8 31.2 21.5 33.4 C16.2 31.2 11.8 27.2 11.8 20.5 V12.8 Z', fill: 'accent', fillOpacity: 0.16, stroke: 'accent', strokeWidth: 1.05 } },
      // Bold checkmark
      { tag: 'polyline', attrs: { points: '15.8,21.5 19.7,25.4 27.6,17.2', fill: 'none', stroke: 'accent', strokeWidth: 2.2 } },
    ],
  },

  // =========================================================================
  // 6. CALENDAR METADATA (2)
  // =========================================================================
  {
    name: 'Clock',
    category: 'Calendar Metadata',
    description: 'Event duration or time range',
    keywords: ['clock', 'time', 'duration', 'schedule', 'hour', 'metadata'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Offset stone watch case
      { tag: 'circle', attrs: { cx: 23.8, cy: 23.8, r: 15, fill: 'stone', stroke: 'ink' } },
      // Main paper dial
      { tag: 'circle', attrs: { cx: 21.5, cy: 21.5, r: 15, fill: 'paper', stroke: 'ink' } },
      // Subtle duration pie wedge (12 to 4 o'clock)
      { tag: 'path', attrs: { d: 'M21.5 21.5 L21.5 10.5 A11 11 0 0 1 31 27 Z', fill: 'accent', fillOpacity: 0.18, stroke: 'none' } },
      // Cardinal dial ticks
      { tag: 'line', attrs: { x1: 21.5, y1: 9, x2: 21.5, y2: 11.2, stroke: 'ink', strokeWidth: 1.25 } },
      { tag: 'line', attrs: { x1: 21.5, y1: 31.8, x2: 21.5, y2: 34, stroke: 'ink', strokeWidth: 1.25 } },
      { tag: 'line', attrs: { x1: 9, y1: 21.5, x2: 11.2, y2: 21.5, stroke: 'ink', strokeWidth: 1.25 } },
      { tag: 'line', attrs: { x1: 31.8, y1: 21.5, x2: 34, y2: 21.5, stroke: 'ink', strokeWidth: 1.25 } },
      // Hands & pivot cap
      { tag: 'polyline', attrs: { points: '21.5,12.5 21.5,21.5 28.5,25.5', fill: 'none', stroke: 'accent', strokeWidth: 1.9 } },
      { tag: 'circle', attrs: { cx: 21.5, cy: 21.5, r: 2.1, fill: 'paper', stroke: 'ink', strokeWidth: 1.25 } },
    ],
  },
  {
    name: 'MapPin',
    category: 'Calendar Metadata',
    description: 'Event location map marker',
    keywords: ['map', 'pin', 'location', 'place', 'venue', 'address'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Ground contour shadow ellipse
      { tag: 'ellipse', attrs: { cx: 22, cy: 36, rx: 10.5, ry: 3, fill: 'stone', stroke: 'ink', strokeWidth: 1.1 } },
      // Pin silhouette
      { tag: 'path', attrs: { d: 'M22 35.5 C22 35.5 34 25.5 34 16.8 A12 12 0 0 0 10 16.8 C10 25.5 22 35.5 22 35.5 Z', fill: 'paper', stroke: 'ink' } },
      // Right-half shaded stone facet for depth
      { tag: 'path', attrs: { d: 'M22 4.8 A12 12 0 0 1 34 16.8 C34 25.5 22 35.5 22 35.5 Z', fill: 'stone', fillOpacity: 0.4, stroke: 'none' } },
      // Re-stroke crisp contour
      { tag: 'path', attrs: { d: 'M22 35.5 C22 35.5 34 25.5 34 16.8 A12 12 0 0 0 10 16.8 C10 25.5 22 35.5 22 35.5 Z', fill: 'none', stroke: 'ink' } },
      // Inner blue target ring
      { tag: 'circle', attrs: { cx: 22, cy: 16.8, r: 5.5, fill: 'accent', fillOpacity: 0.22, stroke: 'accent', strokeWidth: 1.3 } },
      { tag: 'circle', attrs: { cx: 22, cy: 16.8, r: 2, fill: 'paper', stroke: 'accent', strokeWidth: 1.05 } },
    ],
  },

  // =========================================================================
  // 7. WEATHER CONDITIONS (7)
  // =========================================================================
  {
    name: 'Sun',
    category: 'Weather Conditions',
    description: 'Clear or sunny sky condition',
    keywords: ['sun', 'clear', 'sunny', 'weather', 'day', 'bright'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Compass rays
      { tag: 'line', attrs: { x1: 22, y1: 5.5, x2: 22, y2: 9.2, stroke: 'accent', strokeWidth: 1.6 } },
      { tag: 'line', attrs: { x1: 22, y1: 34.8, x2: 22, y2: 38.5, stroke: 'accent', strokeWidth: 1.6 } },
      { tag: 'line', attrs: { x1: 5.5, y1: 22, x2: 9.2, y2: 22, stroke: 'accent', strokeWidth: 1.6 } },
      { tag: 'line', attrs: { x1: 34.8, y1: 22, x2: 38.5, y2: 22, stroke: 'accent', strokeWidth: 1.6 } },
      { tag: 'line', attrs: { x1: 10.3, y1: 10.3, x2: 12.9, y2: 12.9, stroke: 'ink', strokeWidth: 1.4 } },
      { tag: 'line', attrs: { x1: 31.1, y1: 31.1, x2: 33.7, y2: 33.7, stroke: 'ink', strokeWidth: 1.4 } },
      { tag: 'line', attrs: { x1: 33.7, y1: 10.3, x2: 31.1, y2: 12.9, stroke: 'ink', strokeWidth: 1.4 } },
      { tag: 'line', attrs: { x1: 12.9, y1: 31.1, x2: 10.3, y2: 33.7, stroke: 'ink', strokeWidth: 1.4 } },
      // Shadow plate
      { tag: 'circle', attrs: { cx: 23.6, cy: 23.6, r: 9.2, fill: 'stone', stroke: 'ink' } },
      // Paper sun face
      { tag: 'circle', attrs: { cx: 21.8, cy: 21.8, r: 9.2, fill: 'paper', stroke: 'ink' } },
      // Blue solar core
      { tag: 'circle', attrs: { cx: 21.8, cy: 21.8, r: 5.6, fill: 'accent', fillOpacity: 0.22, stroke: 'accent', strokeWidth: 1.25 } },
    ],
  },
  {
    name: 'Cloud',
    category: 'Weather Conditions',
    description: 'Overcast or cloudy sky condition',
    keywords: ['cloud', 'overcast', 'cloudy', 'weather', 'sky'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Shadow back cloud
      { tag: 'path', attrs: { d: 'M13.5 33 H33.5 A6.8 6.8 0 0 0 34.4 19.5 A9.5 9.5 0 0 0 16.5 17.2 A7.4 7.4 0 0 0 13.5 33 Z', fill: 'stone', stroke: 'ink' } },
      // Foreground paper cloud
      { tag: 'path', attrs: { d: 'M10.5 30 H30.5 A6.8 6.8 0 0 0 31.4 16.5 A9.5 9.5 0 0 0 13.5 14.2 A7.4 7.4 0 0 0 10.5 30 Z', fill: 'paper', stroke: 'ink' } },
      // Horizon stripe inside cloud belly
      { tag: 'line', attrs: { x1: 12.5, y1: 25.8, x2: 29.5, y2: 25.8, stroke: 'accent', strokeOpacity: 0.55, strokeWidth: 1.25 } },
    ],
  },
  {
    name: 'CloudDrizzle',
    category: 'Weather Conditions',
    description: 'Light drizzle with sparse short vertical ticks',
    keywords: ['drizzle', 'mist', 'light', 'rain', 'cloud', 'weather'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Shadow cloud
      { tag: 'path', attrs: { d: 'M13.5 28 H33 A6.2 6.2 0 0 0 33.8 15.8 A8.8 8.8 0 0 0 17.2 13.8 A6.6 6.6 0 0 0 13.5 28 Z', fill: 'stone', stroke: 'ink' } },
      // Foreground paper cloud
      { tag: 'path', attrs: { d: 'M10.5 25.5 H30 A6.2 6.2 0 0 0 30.8 13.3 A8.8 8.8 0 0 0 14.2 11.3 A6.6 6.6 0 0 0 10.5 25.5 Z', fill: 'paper', stroke: 'ink' } },
      // Sparse short vertical mist ticks
      { tag: 'line', attrs: { x1: 14, y1: 31, x2: 14, y2: 33.8, stroke: 'accent', strokeWidth: 1.8 } },
      { tag: 'line', attrs: { x1: 21, y1: 34, x2: 21, y2: 36.8, stroke: 'accent', strokeWidth: 1.8 } },
      { tag: 'line', attrs: { x1: 28, y1: 31, x2: 28, y2: 33.8, stroke: 'accent', strokeWidth: 1.8 } },
    ],
  },
  {
    name: 'CloudRain',
    category: 'Weather Conditions',
    description: 'Rain or showers with bold diagonal streaks',
    keywords: ['rain', 'showers', 'storm', 'cloud', 'weather', 'wet'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Shadow cloud
      { tag: 'path', attrs: { d: 'M13.5 27.5 H33 A6.2 6.2 0 0 0 33.8 15.3 A8.8 8.8 0 0 0 17.2 13.3 A6.6 6.6 0 0 0 13.5 27.5 Z', fill: 'stone', stroke: 'ink' } },
      // Foreground paper cloud
      { tag: 'path', attrs: { d: 'M10.5 25 H30 A6.2 6.2 0 0 0 30.8 12.8 A8.8 8.8 0 0 0 14.2 10.8 A6.6 6.6 0 0 0 10.5 25 Z', fill: 'paper', stroke: 'ink' } },
      // Bold slanted rain streaks
      { tag: 'line', attrs: { x1: 15, y1: 30, x2: 12, y2: 37.5, stroke: 'accent', strokeWidth: 1.9 } },
      { tag: 'line', attrs: { x1: 22.5, y1: 30, x2: 19.5, y2: 37.5, stroke: 'accent', strokeWidth: 1.9 } },
      { tag: 'line', attrs: { x1: 30, y1: 30, x2: 27, y2: 37.5, stroke: 'accent', strokeWidth: 1.9 } },
    ],
  },
  {
    name: 'CloudSnow',
    category: 'Weather Conditions',
    description: 'Snow or flurries with distinct flake crosses',
    keywords: ['snow', 'flurries', 'winter', 'cold', 'cloud', 'weather'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Shadow cloud
      { tag: 'path', attrs: { d: 'M13.5 27.5 H33 A6.2 6.2 0 0 0 33.8 15.3 A8.8 8.8 0 0 0 17.2 13.3 A6.6 6.6 0 0 0 13.5 27.5 Z', fill: 'stone', stroke: 'ink' } },
      // Foreground paper cloud
      { tag: 'path', attrs: { d: 'M10.5 25 H30 A6.2 6.2 0 0 0 30.8 12.8 A8.8 8.8 0 0 0 14.2 10.8 A6.6 6.6 0 0 0 10.5 25 Z', fill: 'paper', stroke: 'ink' } },
      // Left snowflake cross
      { tag: 'line', attrs: { x1: 13.2, y1: 30.2, x2: 13.2, y2: 35.4, stroke: 'accent', strokeWidth: 1.55 } },
      { tag: 'line', attrs: { x1: 10.6, y1: 32.8, x2: 15.8, y2: 32.8, stroke: 'accent', strokeWidth: 1.55 } },
      // Center lower snowflake cross
      { tag: 'line', attrs: { x1: 21.5, y1: 33.2, x2: 21.5, y2: 38.4, stroke: 'accent', strokeWidth: 1.55 } },
      { tag: 'line', attrs: { x1: 18.9, y1: 35.8, x2: 24.1, y2: 35.8, stroke: 'accent', strokeWidth: 1.55 } },
      // Right snowflake cross
      { tag: 'line', attrs: { x1: 29.8, y1: 30.2, x2: 29.8, y2: 35.4, stroke: 'accent', strokeWidth: 1.55 } },
      { tag: 'line', attrs: { x1: 27.2, y1: 32.8, x2: 32.4, y2: 32.8, stroke: 'accent', strokeWidth: 1.55 } },
    ],
  },
  {
    name: 'Droplets',
    category: 'Weather Conditions',
    description: 'Precipitation chance dual water droplets',
    keywords: ['droplets', 'precipitation', 'humidity', 'water', 'chance', 'weather'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Larger primary droplet shadow + paper + blue fill
      { tag: 'path', attrs: { d: 'M29.2 9.5 C29.2 9.5 38 19.5 38 26.2 A8.8 8.8 0 0 1 20.4 26.2 C20.4 19.5 29.2 9.5 29.2 9.5 Z', fill: 'stone', stroke: 'ink' } },
      { tag: 'path', attrs: { d: 'M27 7.5 C27 7.5 35.8 17.5 35.8 24.2 A8.8 8.8 0 0 1 18.2 24.2 C18.2 17.5 27 7.5 27 7.5 Z', fill: 'paper', stroke: 'ink' } },
      { tag: 'path', attrs: { d: 'M27 12.2 C27 12.2 32.8 19.2 32.8 23.8 A5.8 5.8 0 0 1 21.2 23.8 C21.2 19.2 27 12.2 27 12.2 Z', fill: 'accent', fillOpacity: 0.2, stroke: 'accent', strokeWidth: 1.1 } },
      // Companion smaller droplet
      { tag: 'path', attrs: { d: 'M12.5 20.5 C12.5 20.5 18 26.8 18 31 A5.5 5.5 0 0 1 7 31 C7 26.8 12.5 20.5 12.5 20.5 Z', fill: 'stone', stroke: 'ink' } },
    ],
  },
  {
    name: 'Wind',
    category: 'Weather Conditions',
    description: 'Wind speed and direction airflow streams',
    keywords: ['wind', 'breeze', 'gust', 'air', 'speed', 'weather'],
    baseStrokeWidth: 1.35,
    primitives: [
      // Soft drafting wind ribbons
      { tag: 'path', attrs: { d: 'M6 16.5 H26.5 A4.5 4.5 0 1 0 22.8 9.2', fill: 'none', stroke: 'ink', strokeWidth: 1.75 } },
      { tag: 'path', attrs: { d: 'M6 23 H33.5 A4.8 4.8 0 1 1 29.6 30.8', fill: 'none', stroke: 'accent', strokeWidth: 1.9 } },
      { tag: 'path', attrs: { d: 'M6 29.5 H19.5 A4 4 0 1 1 16.2 36', fill: 'none', stroke: 'ink', strokeWidth: 1.75 } },
      // Tinted curl fills to echo Editorial stone/blue geometry
      { tag: 'circle', attrs: { cx: 26.5, cy: 12, r: 2.3, fill: 'stone', stroke: 'ink', strokeWidth: 1 } },
      { tag: 'circle', attrs: { cx: 33.5, cy: 27.8, r: 2.5, fill: 'accent', fillOpacity: 0.22, stroke: 'accent', strokeWidth: 1 } },
    ],
  },
];
