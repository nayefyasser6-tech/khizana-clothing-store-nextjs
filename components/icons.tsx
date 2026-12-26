type IconName =
  | "globe" | "heart" | "bag" | "menu" | "close" | "search" | "sliders"
  | "user" | "basket" | "card" | "cash" | "ruler" | "check" | "alert"
  | "leaf" | "palette" | "recycle" | "handshake" | "star";

const PATHS: Record<IconName, React.ReactNode> = {
  globe: (<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z" /></>),
  heart: (<path d="M12 20.5C7 16.5 3.5 13.3 3.5 9.6 3.5 7 5.4 5 7.9 5c1.7 0 3.2.9 4.1 2.3C12.9 5.9 14.4 5 16.1 5c2.5 0 4.4 2 4.4 4.6 0 3.7-3.5 6.9-8.5 10.9Z" />),
  bag: (<><path d="M5 8h14l-1.2 12.2a1.8 1.8 0 0 1-1.8 1.8H8a1.8 1.8 0 0 1-1.8-1.8L5 8Z" /><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10" /></>),
  menu: (<path d="M4 7h16M4 12h16M4 17h16" />),
  close: (<path d="M6 6l12 12M18 6L6 18" />),
  search: (<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" /></>),
  sliders: (<><path d="M5 7h9M18 7h1M5 12h3M12 12h7M5 17h11M20 17h-1" /><circle cx="16" cy="7" r="2" /><circle cx="10" cy="12" r="2" /><circle cx="18" cy="17" r="2" /></>),
  user: (<><circle cx="12" cy="8" r="4" /><path d="M4.5 20.5c1.4-3.4 4.2-5 7.5-5s6.1 1.6 7.5 5" /></>),
  basket: (<><path d="M5 10h14l-1.4 9.2a2 2 0 0 1-2 1.8H8.4a2 2 0 0 1-2-1.8L5 10Z" /><path d="M8.5 10 12 4l3.5 6M9.5 14v3M14.5 14v3" /></>),
  card: (<><rect x="3" y="6" width="18" height="13" rx="2.5" /><path d="M3 10.5h18M7 15.5h4" /></>),
  cash: (<><rect x="3" y="7" width="18" height="11" rx="2" /><circle cx="12" cy="12.5" r="3" /><path d="M6.5 10.5h.01M17.5 15h.01" /></>),
  ruler: (<><rect x="3" y="9" width="18" height="7" rx="1.5" transform="rotate(-18 12 12)" /><path d="m8 8.5 1.5 2M12 7.2l1.5 2M16 6l1.5 2" /></>),
  check: (<path d="m5 12.5 4.5 4.5L19 7.5" />),
  alert: (<><path d="M12 4 21 20H3L12 4Z" /><path d="M12 10v4.5M12 17.4h.01" /></>),
  leaf: (<><path d="M5 19C5 11 10 5.5 20 4c-.5 10-6 15-13 15" /><path d="M5 19c2-5 5.5-8.5 10-11" /></>),
  palette: (<><path d="M12 4a8 8 0 1 0 0 16c1.4 0 2-1 2-2s-.6-1.6-.6-2.6c0-1.2 1-2.4 2.6-2.4H18a3 3 0 0 0 3-3c0-3.3-4-6-9-6Z" /><circle cx="8" cy="10" r="1" /><circle cx="12" cy="7.5" r="1" /><circle cx="16.5" cy="10" r="1" /></>),
  recycle: (<><path d="M7.5 5.5 12 3l2 3.5M17 8l3.5 2.5L18 14M16.5 18.5 12 21l-2-3.5M7 16l-3.5-2.5L6 10" /><path d="M9.5 8.5 12 3M20.5 10.5 18 14M14.5 15.5 12 21M3.5 13.5 6 10" /></>),
  handshake: (<><path d="m8.5 12.5 3 3a2.1 2.1 0 0 0 3 0l1-1" /><path d="M3 10.5 8 6l4 3 4-3 5 4.5-3.5 5-2-1.5M3 10.5l4.5 6 2.5-2" /></>),
  star: (<path d="m12 4 2.3 4.9 5.4.7-3.9 3.7 1 5.3-4.8-2.6-4.8 2.6 1-5.3L4.3 9.6l5.4-.7L12 4Z" />),
};

export function Icon({ name, size = 22, filled = false }: { name: IconName; size?: number; filled?: boolean }) {
  return (
    <svg className="silver-icon" width={size} height={size} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"}
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}
