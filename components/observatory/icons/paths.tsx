/** 24x24 thin line-art path definitions for the observatory icon set. */

export const iconPaths = {
  // — Contact / social
  behance: (
    <>
      <path d="M3 7h5a2.5 2.5 0 0 1 0 5H3zM3 12h5.5a2.5 2.5 0 0 1 0 5H3z" />
      <path d="M14 14.5h7a3.5 3.5 0 0 0-7 0Zm0 0a3.5 3.5 0 0 0 6.6 1.6" />
      <path d="M15.5 8h4" />
    </>
  ),
  instagram: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="16.8" cy="7.2" r="0.5" fill="currentColor" stroke="none" />
    </>
  ),
  email: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="1" />
      <path d="m3.5 6.5 8.5 7 8.5-7" />
    </>
  ),
  location: (
    <>
      <path d="M12 21c4-4.5 6-8 6-10.8A6.1 6.1 0 0 0 12 4a6.1 6.1 0 0 0-6 6.2C6 13 8 16.5 12 21Z" />
      <circle cx="12" cy="10" r="2" />
    </>
  ),
  linkedin: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="1.5" />
      <path d="M8 11v5M8 8.2v.1M12 16v-3a2 2 0 0 1 4 0v3" />
    </>
  ),
  // — Navigation / actions
  "arrow-right": <path d="M4 12h16m0 0-4-4m4 4-4 4" />,
  "chevron-down": <path d="m6 10 6 6 6-6" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  menu: <path d="M4 8h16M4 16h16" />,
  download: <path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" />,
  // — Observatory system
  moon: <path d="M19 14.5A8 8 0 1 1 9.5 5a6.5 6.5 0 0 0 9.5 9.5Z" />,
  orbit: (
    <>
      <circle cx="12" cy="12" r="3.5" />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="4.5"
        transform="rotate(-24 12 12)"
      />
    </>
  ),
  crater: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="9" cy="10" r="2" />
      <circle cx="15" cy="14.5" r="1.2" />
      <circle cx="14.5" cy="8.5" r="0.8" />
    </>
  ),
  satellite: (
    <>
      <rect x="9.5" y="9.5" width="5" height="5" transform="rotate(45 12 12)" />
      <path d="m7.5 7.5-3-3m15 15-3-3M4 11l3 3m10-10 3 3" />
    </>
  ),
  telescope: (
    <>
      <path d="m4 13 12-8 3 4.5L7.5 18Z" />
      <path d="M10 17.5 8 21m4.5-5 2 5" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m15 9-2 5-4 1 2-5Z" />
    </>
  ),
  signal: (
    <>
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
      <path d="M8.5 15.5a5 5 0 0 1 0-7m7 0a5 5 0 0 1 0 7M6 18a8.5 8.5 0 0 1 0-12m12 0a8.5 8.5 0 0 1 0 12" />
    </>
  ),
  scan: (
    <>
      <path d="M4 8V4h4m8 0h4v4m0 8v4h-4m-8 0H4v-4" />
      <circle cx="12" cy="12" r="1.5" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="7" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
      <path d="M12 2.5v4m0 11v4M2.5 12h4m11 0h4" />
    </>
  ),
  planet: (
    <>
      <circle cx="12" cy="12" r="5.5" />
      <path d="M4.5 14.5c-1.6-.8-2.5-1.7-2.3-2.6.3-1.5 3.6-2.3 7.8-2m4 .1c4.1.4 7.2 1.4 7.5 2.8.2.9-.8 1.8-2.5 2.5" />
    </>
  ),
  constellation: (
    <>
      <path d="m5 17 5-3 5 2 4-9" />
      <circle cx="5" cy="17" r="1" fill="currentColor" stroke="none" />
      <circle cx="10" cy="14" r="1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="16" r="1" fill="currentColor" stroke="none" />
      <circle cx="19" cy="7" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  "new-moon": <circle cx="12" cy="12" r="8" />,
  measurement: (
    <>
      <path d="M3 16h18" />
      <path d="M5 16v-3m4 3v-5m4 5v-3m4 3v-5m3 5v-3" />
    </>
  ),
  ruler: (
    <>
      <rect x="3" y="9" width="18" height="6" rx="0.5" />
      <path d="M7 9v2.5m4-2.5v2.5m4-2.5v2.5" />
    </>
  ),
  calibration: (
    <>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M12 4.5v3m0 9v3M4.5 12h3m9 0h3" />
    </>
  ),
  focus: (
    <>
      <path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5" />
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
    </>
  ),
  direction: (
    <>
      <path d="M12 3v18M3 12h18" />
      <path d="m12 3-2 3h4Zm0 18-2-3h4ZM3 12l3-2v4Zm18 0-3-2v4Z" />
    </>
  ),
  "data-log": (
    <>
      <rect x="4" y="4" width="16" height="16" rx="1" />
      <path d="M4 8.5h16M8 12h8m-8 3.5h5" />
    </>
  ),
  beacon: (
    <>
      <path d="M12 8v-4m0 4a6 6 0 0 1 6 6l1 7H5l1-7a6 6 0 0 1 6-6Z" />
      <path d="M8.5 4.5 7 3m8.5 1.5L17 3" />
    </>
  ),
  archive: (
    <>
      <rect x="4" y="5" width="16" height="4" />
      <path d="M5.5 9v10h13V9M10 13h4" />
    </>
  ),
  navigation: <path d="m12 3 6 18-6-4.5L6 21Z" />,
  research: (
    <>
      <circle cx="12" cy="10" r="4" />
      <path d="M12 2.5v3m0 9v1.5m-7.5-6h3m9 0h3M6 18.5c1.5 1.8 3.6 3 6 3s4.5-1.2 6-3" />
    </>
  ),
} as const;

export type IconName = keyof typeof iconPaths;
