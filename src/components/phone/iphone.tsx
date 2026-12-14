/*
 * The studio's iPhone, rebuilt for the landing from the app's simulator
 * (app/src/features/simulator/device): same 393 × 852 point screen, bezel,
 * radii, Dynamic Island, status bar and home bar. It is laid out at real
 * size and scaled down as a whole, so every screen keeps iOS proportions.
 */

export const DEVICE = {
  width: 393,
  height: 852,
  screenRadius: 55,
  bezel: 12,
  frameRadius: 67,
  statusBarHeight: 54,
} as const;

export const IOS_FONT =
  '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Helvetica Neue", system-ui, sans-serif';

const OUTER_W = DEVICE.width + DEVICE.bezel * 2;
const OUTER_H = DEVICE.height + DEVICE.bezel * 2;

/* Side buttons: brushed metal, as in the app's IPhoneFrame. */
const SIDE_BUTTON = "absolute w-[4px] rounded-[2px] bg-[linear-gradient(180deg,#5b5b60,#3a3a3e,#5b5b60)]";

/**
 * `scale` comes from CSS (--phone-scale), so the phone can shrink on small
 * screens without JavaScript measuring anything.
 */
export function IPhone({ children, label, music }: { children: React.ReactNode; label: string; music?: string }) {
  return (
    <div
      className="relative shrink-0 [--phone-scale:0.6] sm:[--phone-scale:0.66]"
      style={{ width: `calc(${OUTER_W}px * var(--phone-scale))`, height: `calc(${OUTER_H}px * var(--phone-scale))` }}
    >
      <div
        role="img"
        aria-label={label}
        className="absolute top-0 left-0 origin-top-left"
        style={{ width: OUTER_W, height: OUTER_H, transform: "scale(var(--phone-scale))" }}
      >
        <span aria-hidden className={SIDE_BUTTON} style={{ left: -3, top: 172, height: 32 }} />
        <span aria-hidden className={SIDE_BUTTON} style={{ left: -3, top: 230, height: 62 }} />
        <span aria-hidden className={SIDE_BUTTON} style={{ left: -3, top: 306, height: 62 }} />
        <span aria-hidden className={SIDE_BUTTON} style={{ right: -3, top: 262, height: 100 }} />
        {/* Titanium band: the only gradient here, because it is a metal edge, not decoration. */}
        <div
          className="absolute inset-0"
          style={{
            borderRadius: DEVICE.frameRadius,
            background: "linear-gradient(145deg,#4a4a4f 0%,#1d1d20 35%,#2b2b2f 65%,#55555a 100%)",
            boxShadow: "0 0 0 1px rgba(0,0,0,0.6), 0 50px 90px -30px rgba(30,30,60,0.45), 0 18px 36px -18px rgba(0,0,0,0.5)",
            padding: 3,
          }}
        >
          <div className="h-full w-full bg-black" style={{ borderRadius: DEVICE.frameRadius - 3, padding: DEVICE.bezel - 3 }}>
            <div
              className="relative isolate overflow-hidden bg-black antialiased"
              style={{ width: DEVICE.width, height: DEVICE.height, borderRadius: DEVICE.screenRadius, fontFamily: IOS_FONT }}
            >
              {children}
              {/* Dynamic Island: idle, or the compact music activity (cover + orange bars), as in the app's DynamicIsland. */}
              <span
                aria-hidden
                className="absolute left-1/2 z-50 flex -translate-x-1/2 items-center justify-between rounded-full bg-black px-[10px]"
                style={{ top: 11, width: music ? 156 : 126, height: 37 }}
              >
                {music && (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element -- static export, cover is pre-sized */}
                    <img src={music} alt="" className="size-[22px] rounded-full object-cover" />
                    <AudioLines />
                  </>
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Lucide's audio-lines, the island's "now playing" mark. */
function AudioLines() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF9F0A" strokeWidth="2" strokeLinecap="round">
      <path d="M2 10v3M6 6v11M10 3v18M14 8v7M18 5v13M22 10v3" />
    </svg>
  );
}

function SignalBars({ color }: { color: string }) {
  return (
    <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={i * 4.8} y={9 - i * 3} width="3.2" height={3 + i * 3} rx="1" fill={color} opacity={i < 3 ? 1 : 0.3} />
      ))}
    </svg>
  );
}

function Wifi({ color }: { color: string }) {
  return (
    <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden fill={color}>
      <path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.1-1.1A10 10 0 0 0 8 .6 10 10 0 0 0 .9 3.5L2 4.6a8.4 8.4 0 0 1 6-2.4Z" />
      <path d="M8 5.4c1.4 0 2.7.5 3.7 1.4l1.1-1.1A7 7 0 0 0 8 3.8a7 7 0 0 0-4.8 1.9l1.1 1.1c1-.9 2.3-1.4 3.7-1.4Z" />
      <path d="M8 8.6c.6 0 1.1.2 1.5.6L8 10.8 6.5 9.2c.4-.4.9-.6 1.5-.6Z" />
    </svg>
  );
}

function Battery({ color, level }: { color: string; level: number }) {
  return (
    <svg width="27" height="13" viewBox="0 0 27 13" aria-hidden>
      <rect x="0.5" y="0.5" width="23" height="12" rx="3.8" fill="none" stroke={color} strokeOpacity="0.35" />
      <rect x="2" y="2" width={(20 * level) / 100} height="9" rx="2.5" fill={level <= 20 ? "#FF3B30" : color} />
      <path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2Z" fill={color} fillOpacity="0.4" />
    </svg>
  );
}

/** iOS status bar. On the lock screen the carrier takes the time's place, as in the app. */
export function StatusBar({ tone, left, battery = 64 }: { tone: "dark" | "light"; left: string; battery?: number }) {
  const color = tone === "light" ? "#FFFFFF" : "#000000";
  return (
    <div
      className="absolute inset-x-0 top-0 z-40 flex items-center justify-between"
      style={{ height: DEVICE.statusBarHeight, paddingLeft: 28, paddingRight: 30, paddingTop: 6, color }}
    >
      {/* A time is 17pt; the carrier name on the lock screen is 15pt and stays on one line (app's StatusBar). */}
      <span
        className={`flex w-[86px] justify-center font-semibold tracking-[-0.2px] whitespace-nowrap tabular-nums ${/\d/.test(left) ? "text-[17px]" : "text-[15px]"}`}
      >
        {left}
      </span>
      <span className="flex items-center gap-[6px]">
        <SignalBars color={color} />
        <Wifi color={color} />
        <Battery color={color} level={battery} />
      </span>
    </div>
  );
}

export function HomeBar({ tone }: { tone: "dark" | "light" }) {
  return (
    <span
      aria-hidden
      className="absolute left-1/2 z-50 -translate-x-1/2 rounded-full"
      style={{ bottom: 8, width: 139, height: 5, background: tone === "light" ? "rgba(255,255,255,0.92)" : "rgba(0,0,0,0.85)" }}
    />
  );
}

export function Avatar({ src, size }: { src: string; size: number }) {
  // eslint-disable-next-line @next/next/no-img-element -- static export, photos are pre-sized
  return <img src={src} alt="" width={size} height={size} className="shrink-0 rounded-full object-cover" style={{ width: size, height: size }} />;
}
