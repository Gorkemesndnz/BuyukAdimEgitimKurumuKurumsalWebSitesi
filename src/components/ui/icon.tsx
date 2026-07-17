import type { IconName } from "@/data/services";

type Props = {
  name: IconName | "phone" | "map" | "arrow" | "menu" | "close" | "mail" | "whatsapp" | "instagram" | "chevron" | "clock" | "image" | "wifi-off" | "check";
  className?: string;
};

const iconPaths = {
  heart: <path d="M12 20.5S3.5 15.1 3.5 8.8A4.3 4.3 0 0 1 11.2 6l.8 1 .8-1a4.3 4.3 0 0 1 7.7 2.8C20.5 15.1 12 20.5 12 20.5Z" />,
  book: <><path d="M4.5 4.5h6A2.5 2.5 0 0 1 13 7v12a2.5 2.5 0 0 0-2.5-2.5h-6Z" /><path d="M19.5 4.5h-6A2.5 2.5 0 0 0 11 7v12a2.5 2.5 0 0 1 2.5-2.5h6Z" /></>,
  puzzle: <path d="M8.5 3.5h3.2c-.4.6-.7 1.3-.7 2.1a2.5 2.5 0 1 0 5 0c0-.8-.3-1.5-.7-2.1h3.2v5.1c.6-.4 1.3-.7 2.1-.7a2.5 2.5 0 1 1 0 5c-.8 0-1.5-.3-2.1-.7v5.3h-5.3c.4.6.7 1.3.7 2.1a2.5 2.5 0 1 1-5 0c0-.8.3-1.5.7-2.1H3.5v-5.3c.6.4 1.3.7 2.1.7a2.5 2.5 0 1 0 0-5c-.8 0-1.5.3-2.1.7V3.5Z" />,
  movement: <><circle cx="13" cy="4.5" r="2" /><path d="m11 8-2.5 4 3.2 2.1-1.3 5.4M11 8l4 2.3 2.8-2.2M10.3 14.1l-4.8 2.2M15 10.3l1.8 4.4 3.7 1" /></>,
  users: <><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.2" /><path d="M3.8 20c.5-3.4 2.4-5.1 5.2-5.1s4.7 1.7 5.2 5.1M15 15.2c2.8.2 4.5 1.8 5.1 4.8" /></>,
  shield: <path d="M12 3.3 19 6v5.6c0 4.5-2.7 7.7-7 9.1-4.3-1.4-7-4.6-7-9.1V6l7-2.7Z" />,
  message: <path d="M5 5.2h14v10.4H9l-4 3.2v-3.2H5Z" />,
  route: <><circle cx="7" cy="17" r="2.6" /><path d="M7 14.4V8.5c0-2.4 1.8-4.3 4.2-4.3h1.4M15.3 4.2l2.7 2.7-2.7 2.7" /></>,
  sparkle: <path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3ZM19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" />,
  calendar: <><rect x="4" y="5.5" width="16" height="14" rx="2" /><path d="M8 3v5M16 3v5M4 10.5h16" /></>,
  home: <><path d="m3.5 11 8.5-7 8.5 7v9h-17Z" /><path d="M9 20v-5h6v5" /></>,
  phone: <path d="M7 3.8 4.9 6c-.6.6-.7 1.5-.3 2.2 2.7 5.7 5.8 8.8 11.5 11.5.7.3 1.6.2 2.2-.3l2.2-2.1-3.4-3.4-2.1 1.4c-1.4-.7-2.7-2-3.4-3.4L13 9.8 9.6 6.4 7 3.8Z" />,
  map: <><path d="M12 21s6.5-6.5 6.5-11A6.5 6.5 0 1 0 5.5 10c0 4.5 6.5 11 6.5 11Z" /><circle cx="12" cy="10" r="2.2" /></>,
  arrow: <><path d="M5 12h13" /><path d="m13 6 6 6-6 6" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  mail: <><rect x="3.5" y="5" width="17" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  whatsapp: <><path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.4-4.2A8.5 8.5 0 1 1 20.5 11.6Z" /><path d="M8.2 7.7c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.3.1.5-.1.7l-.5.6c.5 1 1.3 1.8 2.3 2.3l.6-.5c.2-.2.4-.2.7-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3 0 .5-.5.7-.5.2-1.1.3-1.7.1-2.7-.8-4.8-2.9-5.6-5.6-.2-.6-.1-1.2.1-1.7Z" /></>,
  instagram: <><rect x="4" y="4" width="16" height="16" rx="4" /><circle cx="12" cy="12" r="3.5" /><circle cx="17.3" cy="6.8" r=".6" fill="currentColor" /></>,
  chevron: <path d="m7 10 5 5 5-5" />,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3.3 2" /></>,
  image: <><rect x="3.5" y="4.5" width="17" height="15" rx="2" /><circle cx="8.5" cy="9" r="1.5" /><path d="m4 17 4.5-4 3.2 2.7 2.4-2 5.9 4.8" /></>,
  "wifi-off": <><path d="m3 3 18 18" /><path d="M8.5 8.6A10.7 10.7 0 0 1 21 10.5M3 10.5a14.7 14.7 0 0 1 2.8-1.7M6.5 14a9 9 0 0 1 6.8-2.4M17.5 14a9.4 9.4 0 0 1 .9.6M9.5 17.5a3.8 3.8 0 0 1 5 0M12 21h.01" /></>,
  check: <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.7 2.7L16.5 9" /></>,
};

export function Icon({ name, className = "" }: Props) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {iconPaths[name]}
    </svg>
  );
}
