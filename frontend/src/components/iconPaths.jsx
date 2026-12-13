export const iconPaths = {
  code: (
    <path d="M8 6 3 12l5 6M16 6l5 6-5 6" strokeLinecap="round" strokeLinejoin="round" />
  ),
  robot: (
    <>
      <rect x="4" y="8" width="16" height="11" rx="3" />
      <path d="M12 8V4M8.5 13h.01M15.5 13h.01M9 19v2M15 19v2" strokeLinecap="round" />
    </>
  ),
  laptop: (
    <>
      <rect x="4" y="5" width="16" height="11" rx="2" />
      <path d="M2.5 19h19" strokeLinecap="round" />
    </>
  ),
  users: (
    <>
      <circle cx="9.5" cy="7.5" r="3.2" />
      <path d="M3 20v-1.5a4 4 0 0 1 4-4h5a4 4 0 0 1 4 4V20" strokeLinecap="round" />
      <path d="M17 11.6a3.2 3.2 0 0 0 0-6M21 20v-1.6a4 4 0 0 0-2.8-3.7" strokeLinecap="round" />
    </>
  ),
  globus: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a16 16 0 0 1 0 18a16 16 0 0 1 0-18" />
    </>
  ),
  window: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M7 4v5" />
    </>
  ),
  terminal: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="m7 10 2.5 2.5L7 15M13 15h4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  chart: (
    <path d="M4 20V4M4 20h16M8.5 16v-4M12.5 16V8M16.5 16v-6" strokeLinecap="round" />
  ),
  database: (
    <>
      <ellipse cx="12" cy="6" rx="8" ry="3" />
      <path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
    </>
  ),
  pencil: (
    <>
      <path d="M4 20h4L20 8l-4-4L4 16v4Z" strokeLinejoin="round" />
      <path d="m14.5 5.5 4 4" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" strokeLinejoin="round" />
    </>
  ),
  chip: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <path d="M10 3v3M14 3v3M10 18v3M14 18v3M3 10h3M3 14h3M18 10h3M18 14h3" strokeLinecap="round" />
    </>
  ),
  cpu: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <rect x="9" y="9" width="6" height="6" />
    </>
  ),
  wifi: (
    <>
      <path d="M3.5 9a13 13 0 0 1 17 0M6.6 12.6a8.5 8.5 0 0 1 10.8 0M9.6 16.1a4 4 0 0 1 4.8 0" strokeLinecap="round" />
      <circle cx="12" cy="19" r="1" />
    </>
  ),
  sliders: (
    <>
      <path d="M4 7h9M19 7h1M4 12h3M13 12h7M4 17h11M19 17h1" strokeLinecap="round" />
      <circle cx="16" cy="7" r="2.2" />
      <circle cx="10" cy="12" r="2.2" />
      <circle cx="17" cy="17" r="2.2" />
    </>
  ),
  bulb: (
    <>
      <path d="M12 3a6 6 0 0 0-3.4 10.9c.6.4 1 1 1 1.7V16h4.8v-.4c0-.7.4-1.3 1-1.7A6 6 0 0 0 12 3Z" />
      <path d="M9.5 19h5M10.5 21.5h3" strokeLinecap="round" />
    </>
  ),
  puzzle: (
    <path
      d="M10 4a2 2 0 1 1 4 0v1h3a1 1 0 0 1 1 1v3h1a2 2 0 1 1 0 4h-1v3a1 1 0 0 1-1 1h-3v1a2 2 0 1 1-4 0v-1H7a1 1 0 0 1-1-1v-3H5a2 2 0 1 1 0-4h1V6a1 1 0 0 1 1-1h3V4Z"
      strokeLinejoin="round"
    />
  ),
  open: (
    <>
      <path d="M5 21V4a1 1 0 0 1 1-1h9v18M15 21h4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.5 12h.01" strokeLinecap="round" />
    </>
  ),
  badge: (
    <>
      <circle cx="12" cy="9" r="5.5" />
      <path d="m8.6 14-1.6 7 5-3 5 3-1.6-7" strokeLinejoin="round" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v6c0 4.5 3 8 7 9 4-1 7-4.5 7-9V6l-7-3Z" strokeLinejoin="round" />
      <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.8 7 8.2 6 8.2-6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  phone: (
    <path
      d="M6 3h3l2 5-2.4 1.4a12 12 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4 5.2 2 2 0 0 1 6 3Z"
      strokeLinejoin="round"
    />
  ),
  pin: (
    <>
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" strokeLinecap="round" />
    </>
  ),
  book: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5V5.5Z" strokeLinejoin="round" />
      <path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H19v3H6.5A2.5 2.5 0 0 1 4 20.5Z" strokeLinejoin="round" />
    </>
  ),
  check: <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />,
  close: <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />,
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3.5" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="2.6" />
    </>
  ),
  school: (
    <>
      <path d="M3 10 12 4l9 6M5 10v9h14v-9M9.5 19v-5h5v5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  tools: (
    <>
      <path d="M15 4a4 4 0 0 0 5.2 5.2L11 18.4 5.6 13 15 4Z" strokeLinejoin="round" />
      <path d="M5.6 13 3 18.6 5.4 21 11 18.4" strokeLinejoin="round" />
    </>
  ),
  rocket: (
    <>
      <path d="M12 3c3.5 2 5 5.5 5 9l-2 2H9l-2-2c0-3.5 1.5-7 5-9Z" strokeLinejoin="round" />
      <path d="M9 14l-2.4 3.4M15 14l2.4 3.4M12 8v4" strokeLinecap="round" />
    </>
  ),
}

