export const JOURNEY = [
  { path: "/", label: "Entrance", index: "01" },
  { path: "/identity", label: "Identity", index: "02" },
  { path: "/origin", label: "Origin", index: "03" },
  { path: "/philosophy", label: "Philosophy", index: "04" },
  { path: "/mind", label: "Mind", index: "05" },
  { path: "/empire", label: "Empire", index: "06" },
  { path: "/legacy", label: "Legacy", index: "07" },
  { path: "/reveal", label: "Reveal", index: "08" },
] as const;

export type JourneyPath = (typeof JOURNEY)[number]["path"];

export function journeyIndex(pathname: string) {
  const i = JOURNEY.findIndex((p) => p.path === pathname);
  return i < 0 ? 0 : i;
}

export function nextPath(pathname: string) {
  const i = journeyIndex(pathname);
  return JOURNEY[Math.min(i + 1, JOURNEY.length - 1)]?.path ?? "/";
}
