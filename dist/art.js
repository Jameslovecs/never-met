// Small original still-life drawings. No external images or fonts are loaded.
export function art(kind) {
  const labels = { window: 'A rainy window, a warm cup, and a small plant', letter: 'An open envelope, a handwritten letter, and a pencil', stars: 'A sleeping cat curled beside an open book' };
  const head = `<svg viewBox="0 0 360 260" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${labels[kind] || labels.stars}" stroke-linecap="round" stroke-linejoin="round">`;
  if (kind === 'window') return head + `
    <path d="M79 39 266 37 268 195 78 198Z" fill="#eeeee7"/>
    <path d="M86 43 260 42 261 194 85 195Z M172 43v152 M86 121l174-1" stroke="#7c8273" stroke-width="1.6"/>
    <path d="m89 42-5 156 179-2 M168 44l2 151" stroke="#8e9385" stroke-width=".6"/>
    <path d="m108 63-5 12m29-16-8 18m22 13-5 13m48-41-6 15m29 17-5 13m24-39-7 16m-122 55-5 13m39-15-6 17m60-15-6 16m36-14-5 12" stroke="#a4aea0" stroke-width="1.2"/>
    <path d="M65 199q96-3 222-1 M68 204l221-2" stroke="#777d6d" stroke-width="1.5"/>
    <path d="m112 173 34-1-3 25-26 1Z" fill="#c8a28c"/>
    <path d="m113 172 33 1-3 25-26-1-4-25m33 6q19-5 14 9-2 6-15 5" stroke="#7d7467" stroke-width="1.4"/>
    <path d="M124 161q-7-8 0-16m12 15q7-7 1-14" stroke="#aaa18d" stroke-width="1.2"/>
    <path d="m215 176 27-1-4 23-19-1Z" fill="#dad6c7" stroke="#8e8e7b" stroke-width="1.2"/>
    <path d="M229 177q-3-24 5-45m-5 35q-20-4-19-20 16 0 19 20m1-11q19-2 20-18-17 0-20 18m3-12q-11-8-7-19 12 4 7 19" fill="#b7c0a5" stroke="#7f8a70" stroke-width="1.2"/>
    <path d="M88 222q30-2 65-1m83-2 36 1" stroke="#cecac0" stroke-width="1"/>
  </svg>`;
  if (kind === 'letter') return head + `
    <path d="m69 140 141-35 78 78-143 39Z" fill="#ebe2d6" stroke="#958e81" stroke-width="1.4"/>
    <path d="m79 134 5-83 124-9 12 135-120 8Z" fill="#f4f1e9" stroke="#9b9789" stroke-width="1.2"/>
    <path d="m97 70 35-2m-35 17q18-3 31 0t33-2 28-1m-92 18q14-3 29-1t36-2 30 0m-92 18q13-2 28-1t29-3m-56 20q21-2 42-2" stroke="#a5a18e" stroke-width="1.1"/>
    <path d="m70 140 95 24 123 19-143 39Z" fill="#e1d4c0" stroke="#958e81" stroke-width="1.4"/>
    <path d="m70 141 97 20 44-55m-65 115 31-62 110 23" stroke="#a19888" stroke-width="1.1"/>
    <path d="m253 69 8-2 32 102-4 15-9-11Z" fill="#b0b39a" stroke="#8e907c" stroke-width="1.2"/>
    <path d="m254 70 28 99m1 3 6 12" stroke="#777e6c" stroke-width=".8"/>
    <path d="m54 235 213-4" stroke="#d2cec4"/>
  </svg>`;
  return head + `
    <path d="M67 173q49-16 104 0 44-20 107-4l9 49q-62-10-111 2-51-9-113 4Z" fill="#eeeadf" stroke="#969484" stroke-width="1.3"/>
    <path d="M69 168q51-13 105 2 47-19 104-5l4 47q-58-12-107 2-55-10-109 3Z" fill="#f7f4ec" stroke="#999786" stroke-width="1.2"/>
    <path d="m174 172 1 41m-90-21q32-7 66 1m-68 10q34-8 67-1m46-9q29-9 62-6m-60 14q27-7 63-6" stroke="#c1bba7" stroke-width="1"/>
    <path d="M119 160q-19-22-6-53 17-39 67-42 44-5 71 24 23 23 14 50-8 29-45 32-33 5-56-5Z" fill="#d4c4ad" stroke="#8f8272" stroke-width="1.5"/>
    <path d="m123 133-13-22 26 6q13-9 28-4l23-15-1 30q9 26-13 36-23 13-41-2-16-12-9-29Z" fill="#e5d9c6" stroke="#948777" stroke-width="1.4"/>
    <path d="m118 119 12 6m48-15-2 15m-45 18q5 5 11 0m16-5q5 4 10-1m-22 12 6 3-2 5m-8 4q8 5 14-2m-18-5-22 2m21 4-18 7m41-15 20-6m-19 11 20-1" stroke="#91816f" stroke-width="1.15"/>
    <path d="M241 113q17 23-2 36-16 10-40 3-13-4-11-14 2-9 16-5 18 5 23-4" stroke="#a39179" stroke-width="9"/>
    <path d="M242 112q19 24-3 39-15 7-36 3" stroke="#897b68" stroke-width="1.2"/>
    <path d="M194 84q18 0 32 10m-31-3q14 0 23 8" stroke="#b09e86" stroke-width="1.2"/>
  </svg>`;
}
