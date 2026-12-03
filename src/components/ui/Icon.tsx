import type { ReactNode } from "react";

const stroke = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;

const paths = {
  cart: (<><path d="M3 4h2.2l2.3 11.2a1.6 1.6 0 0 0 1.6 1.3h8.3a1.6 1.6 0 0 0 1.6-1.2L20.6 8H6.1" {...stroke} strokeWidth="1.8" /><circle cx="9.5" cy="20" r="1.5" fill="currentColor" /><circle cx="17" cy="20" r="1.5" fill="currentColor" /></>),
  search: (<><circle cx="11" cy="11" r="6.5" {...stroke} strokeWidth="2" /><path d="m16 16 4.5 4.5" {...stroke} strokeWidth="2" /></>),
  user: (<><circle cx="12" cy="8.5" r="3.8" {...stroke} strokeWidth="1.7" /><path d="M4.5 20.2c1.3-3.6 4.2-5.4 7.5-5.4s6.2 1.8 7.5 5.4" {...stroke} strokeWidth="1.7" /></>),
  heart: <path d="M12 20.3s-7.6-4.6-7.6-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.6 2.7c0 5.6-7.6 10.2-7.6 10.2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />,
  menu: <path d="M3.5 7h17M3.5 12h17M3.5 17h11" {...stroke} strokeWidth="2" />,
  x: <path d="m6 6 12 12M18 6 6 18" {...stroke} strokeWidth="2" />,
  arrow: <path d="M4 12h15m-5-5 5 5-5 5" {...stroke} strokeWidth="2" />,
  chevron: <path d="m6 9 6 6 6-6" {...stroke} strokeWidth="2" />,
  truck: (<><path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3v3h-7" {...stroke} strokeWidth="1.7" /><circle cx="7" cy="17.5" r="1.8" {...stroke} strokeWidth="1.7" /><circle cx="17" cy="17.5" r="1.8" {...stroke} strokeWidth="1.7" /></>),
  shield: (<><path d="M12 3 4.5 6v5.5c0 4.5 3.2 8.2 7.5 9.5 4.3-1.3 7.5-5 7.5-9.5V6L12 3Z" {...stroke} strokeWidth="1.7" /><path d="m8.8 12 2.2 2.2 4.2-4.4" {...stroke} strokeWidth="1.7" /></>),
  star: <path d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8L12 2.8Z" fill="currentColor" />,
  pix: <path d="m12 2.5 3.6 3.6-2.4 2.4a1.7 1.7 0 0 1-2.4 0L8.4 6.1 12 2.5Zm0 19-3.6-3.6 2.4-2.4a1.7 1.7 0 0 1 2.4 0l2.4 2.4L12 21.5ZM2.5 12l3.6-3.6 2.4 2.4a1.7 1.7 0 0 1 0 2.4l-2.4 2.4L2.5 12Zm19 0-3.6 3.6-2.4-2.4a1.7 1.7 0 0 1 0-2.4l2.4-2.4L21.5 12Z" fill="currentColor" />,
  card: (<><rect x="2.5" y="5" width="19" height="14" rx="2.5" {...stroke} strokeWidth="1.7" /><path d="M2.5 9.5h19M6 15h4" {...stroke} strokeWidth="1.7" /></>),
  wa: (<><path d="M12 2.4a9.6 9.6 0 0 0-8.3 14.5L2.4 21.6l4.8-1.3A9.6 9.6 0 1 0 12 2.4Z" {...stroke} strokeWidth="1.7" /><path d="M8.7 7.3c.3-.3.8-.3 1 .1l1 1.6c.2.3.1.7-.1 1l-.6.6c.6 1.3 1.7 2.4 3 3l.6-.6c.3-.2.7-.3 1-.1l1.6 1c.4.2.4.7.1 1l-.7.7c-.6.6-1.6.8-2.4.4a10 10 0 0 1-4.6-4.6c-.4-.8-.3-1.8.4-2.4Z" fill="currentColor" /></>),
  ig: (<><rect x="3" y="3" width="18" height="18" rx="5" {...stroke} strokeWidth="1.7" /><circle cx="12" cy="12" r="4.2" {...stroke} strokeWidth="1.7" /><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" /></>),
  pin: (<><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z" {...stroke} strokeWidth="1.7" /><circle cx="12" cy="10" r="2.4" {...stroke} strokeWidth="1.7" /></>),
  clock: (<><circle cx="12" cy="12" r="8.5" {...stroke} strokeWidth="1.7" /><path d="M12 7.5V12l3 2" {...stroke} strokeWidth="1.7" /></>),
  store: <path d="M4 9.5V20h16V9.5M3 9.5l1.8-5h14.4l1.8 5a2.6 2.6 0 0 1-4.5 1.8 2.6 2.6 0 0 1-4.5 0 2.6 2.6 0 0 1-4.5 0A2.6 2.6 0 0 1 3 9.5ZM10 20v-5h4v5" {...stroke} strokeWidth="1.7" />,
  dumbbell: <path d="M6.5 7v10M17.5 7v10M3.5 9.5v5M20.5 9.5v5M6.5 12h11" {...stroke} strokeWidth="2.2" />,
  fire: <path d="M12 21.5c3.9 0 6.5-2.6 6.5-6.3 0-4.4-3.6-6.4-4.4-10.7-2.7 1.6-3.7 4.5-3.6 6.6-1-.6-1.8-1.9-1.9-3.3C6.7 9.8 5.5 12 5.5 15.2c0 3.7 2.6 6.3 6.5 6.3Z" {...stroke} strokeWidth="1.8" />,
  bolt: <path d="M13.5 2.5 4.5 13.5h6l-1 8 9-11h-6l1-8Z" {...stroke} strokeWidth="1.8" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" {...stroke} strokeWidth="2.4" />,
  lock: (<><rect x="5" y="10.5" width="14" height="10" rx="2.2" {...stroke} strokeWidth="1.7" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" {...stroke} strokeWidth="1.7" /></>),
  plus: <path d="M12 5v14M5 12h14" {...stroke} strokeWidth="2.2" />,
  minus: <path d="M5 12h14" {...stroke} strokeWidth="2.2" />,
  sliders: (<><path d="M4 7h9M17 7h3M4 17h3M11 17h9" {...stroke} strokeWidth="1.8" /><circle cx="15" cy="7" r="2.2" {...stroke} strokeWidth="1.8" /><circle cx="9" cy="17" r="2.2" {...stroke} strokeWidth="1.8" /></>),
  eye: (<><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" {...stroke} strokeWidth="1.7" /><circle cx="12" cy="12" r="3" {...stroke} strokeWidth="1.7" /></>),
  zoom: (<><circle cx="11" cy="11" r="6.5" {...stroke} strokeWidth="1.8" /><path d="m16 16 4.5 4.5M11 8v6M8 11h6" {...stroke} strokeWidth="1.8" /></>),
  copy: (<><rect x="8" y="8" width="12" height="12" rx="2" {...stroke} strokeWidth="1.8" /><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8" {...stroke} strokeWidth="1.8" /></>),
  box: <path d="m12 3 8 4v10l-8 4-8-4V7l8-4Z M4 7l8 4 8-4M12 11v10" {...stroke} strokeWidth="1.7" />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof paths;

export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false" className={`shrink-0 ${className}`}>
      {paths[name]}
    </svg>
  );
}
