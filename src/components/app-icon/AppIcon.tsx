// Copied from app/src/components/app-icon. Keep in sync when icons change there.
import { useId, type ReactNode } from "react";
const cn = (...c: (string | undefined)[]) => c.filter(Boolean).join(" ");
import type { AppIconId } from "./app-icon-ids";

/**
 * App icons drawn as our own vector shapes (no brand asset files): an iOS
 * squircle with each app's usual colours and a simple glyph. Shared by the
 * simulator (home screen, dock, notifications, switcher) and the editor
 * (block list, Add block menu). Crisp from 16px to 62px+.
 */
export function AppIcon({ app, size, className, title }: { app: AppIconId; size: number; className?: string; title?: string }) {
  const uid = useId().replace(/:/g, "");
  const g = (name: string) => `${uid}-${name}`;
  const url = (name: string) => `url(#${g(name)})`;

  const lin = (name: string, from: string, to: string, angle = 90) => (
    <linearGradient id={g(name)} gradientTransform={`rotate(${angle - 90} .5 .5)`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={from} />
      <stop offset="1" stopColor={to} />
    </linearGradient>
  );

  let defs: ReactNode = null;
  let bg: string;
  let glyph: ReactNode;

  switch (app) {
    case "messages":
      defs = lin("bg", "#6CF283", "#22C33E");
      bg = url("bg");
      glyph = (
        <>
          <ellipse cx="50" cy="47" rx="32" ry="26" fill="#fff" />
          <path d="M26 62c-1 9-5 15-11 18 10 1 19-2 25-8z" fill="#fff" />
        </>
      );
      break;
    case "whatsapp":
      defs = lin("bg", "#5DF27A", "#1FBE50");
      bg = url("bg");
      glyph = (
        <>
          <path d="M50 20a29 29 0 1 1-14.6 54.1L20 79l5-14.6A29 29 0 0 1 50 20z" fill="none" stroke="#fff" strokeWidth="6" strokeLinejoin="round" />
          <path
            d="M40 36c1.5-1.5 3.5-1.2 4.3.6l2.4 5.2c.6 1.3.2 2.7-.9 3.6l-1.6 1.3c1.7 3.6 4.6 6.6 8.2 8.4l1.4-1.6c.9-1.1 2.4-1.4 3.6-.8l5.1 2.5c1.8.9 2 2.9.5 4.3-2.6 2.6-6.7 3.4-10.4 1.8-7.4-3.3-13-9.1-16-16.5-1.4-3.6-.4-7 2-8.8z"
            fill="#fff"
          />
        </>
      );
      break;
    case "telegram":
      defs = lin("bg", "#3ABBF5", "#1C93E3");
      bg = url("bg");
      glyph = (
        <>
          <path
            d="M21 48.5 74.5 27.6c2.6-1 5 1.1 4.4 3.8L70.2 72c-.6 2.7-3.5 3.8-5.7 2.2L51.7 64.8l-6.8 6.6c-1.4 1.4-3.8.5-3.9-1.5l-.6-11.7L32 55.2l-10.8-3.5c-2.7-.9-2.8-2.4-.2-3.2z"
            fill="#fff"
          />
          <path d="m40.4 58.2 27-24.6-31.6 19.6" fill="none" stroke="#B9E2F8" strokeWidth="2.6" strokeLinejoin="round" />
        </>
      );
      break;
    case "instagram":
      defs = (
        <radialGradient id={g("bg")} cx="0.28" cy="1.05" r="1.25">
          <stop offset="0" stopColor="#FFD776" />
          <stop offset="0.22" stopColor="#F9A63B" />
          <stop offset="0.45" stopColor="#F2414E" />
          <stop offset="0.7" stopColor="#CE2B88" />
          <stop offset="1" stopColor="#6A36D4" />
        </radialGradient>
      );
      bg = url("bg");
      glyph = (
        <>
          <rect x="22" y="22" width="56" height="56" rx="17" fill="none" stroke="#fff" strokeWidth="6.5" />
          <circle cx="50" cy="50" r="13" fill="none" stroke="#fff" strokeWidth="6.5" />
          <circle cx="66.5" cy="33.5" r="4.2" fill="#fff" />
        </>
      );
      break;
    case "x":
      bg = "#0b0b0c";
      glyph = (
        <path
          transform="translate(20 20) scale(2.5)"
          d="M18.2 2.3h3.3l-7.2 8.2 8.5 11.2h-6.6L11 14.9l-6 6.8H1.7l7.7-8.8L1.3 2.3h6.8l4.7 6.2zM17.1 19.8h1.8L7.1 4.1H5.1z"
          fill="#fff"
          fillRule="evenodd"
        />
      );
      break;
    case "tiktok": {
      bg = "#0b0b0c";
      const note = "M52 20h10c.8 8.5 6.6 14.4 15 15v10c-5.7 0-10.8-1.8-15-5v23a17 17 0 1 1-17-17h2v10.2h-2a6.8 6.8 0 1 0 7 6.8z";
      glyph = (
        <>
          <path d={note} fill="#25F4EE" transform="translate(-3 -2.5)" />
          <path d={note} fill="#FE2C55" transform="translate(3 2.5)" />
          <path d={note} fill="#fff" />
        </>
      );
      break;
    }
    case "threads":
      bg = "#0b0b0c";
      // An original "@"-like spiral: an open ring that curls into a smaller loop.
      glyph = (
        <>
          <path
            d="M63 64c-4 5-9.6 8-16 8-12.7 0-21-9.6-21-22s8.7-22 22-22c12 0 20 7.6 21.4 18.6.9 6.8-.6 13.4-5.6 15.4-4.2 1.7-8.2-1-8.2-6.4V44"
            fill="none"
            stroke="#fff"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <circle cx="47.5" cy="50" r="8.6" fill="none" stroke="#fff" strokeWidth="6.5" />
        </>
      );
      break;
    case "safari":
      defs = (
        <>
          {lin("bg", "#FFFFFF", "#E6E6EB")}
          {lin("dial", "#1BC9FF", "#1166FF")}
        </>
      );
      bg = url("bg");
      glyph = (
        <>
          <circle cx="50" cy="50" r="37" fill={url("dial")} />
          {Array.from({ length: 36 }, (_, i) => (
            <line
              key={i}
              x1="50"
              y1="15.5"
              x2="50"
              y2={i % 3 === 0 ? 21 : 18.5}
              stroke="#fff"
              strokeWidth={i % 3 === 0 ? 1.6 : 1}
              opacity="0.9"
              transform={`rotate(${i * 10} 50 50)`}
            />
          ))}
          <g transform="rotate(45 50 50)">
            <path d="M50 22 56 50H44z" fill="#FF3B30" />
            <path d="M50 78 56 50H44z" fill="#fff" />
          </g>
        </>
      );
      break;
    case "phone":
      defs = lin("bg", "#6CF283", "#22C33E");
      bg = url("bg");
      glyph = (
        <path
          d="M33 22c2.6-2.6 6.4-2.2 8 1l4.6 9.6c1.1 2.3.5 5-1.4 6.6l-3.4 2.9c3.3 6.9 8.8 12.6 15.8 15.9l2.9-3.4c1.6-1.9 4.3-2.5 6.6-1.4l9.6 4.6c3.2 1.6 3.6 5.4 1 8-4.9 4.9-12.3 6.3-18.7 3.5-13.9-6.1-24.4-16.8-30.4-30.6-2.8-6.4-1.3-13.8 3.4-16.7z"
          fill="#fff"
        />
      );
      break;
    case "facetime":
      defs = lin("bg", "#6CF283", "#22C33E");
      bg = url("bg");
      glyph = (
        <>
          <rect x="17" y="32" width="44" height="36" rx="10" fill="#fff" />
          <path d="M64 46.5 81 36.5c1.3-.8 3 .2 3 1.7v23.6c0 1.5-1.7 2.5-3 1.7L64 53.5z" fill="#fff" />
        </>
      );
      break;
    case "photos": {
      bg = "#fff";
      const colors = ["#FF9F0A", "#FFD60A", "#30D158", "#40C8E0", "#0A84FF", "#5E5CE6", "#BF5AF2", "#FF375F"];
      glyph = (
        <g style={{ mixBlendMode: "multiply" }}>
          {colors.map((c, i) => (
            <ellipse key={c} cx="50" cy="31" rx="10" ry="19" fill={c} opacity="0.82" transform={`rotate(${i * 45} 50 50)`} />
          ))}
        </g>
      );
      break;
    }
    case "mail":
      defs = lin("bg", "#2AA6FF", "#0A62F0");
      bg = url("bg");
      glyph = (
        <>
          <rect x="18" y="29" width="64" height="44" rx="7" fill="#fff" />
          <path d="M21 33 50 55l29-22" fill="none" stroke="#1E7BF5" strokeWidth="4" strokeLinejoin="round" />
        </>
      );
      break;
    case "notes":
      defs = lin("band", "#FFE27A", "#FFC928");
      bg = "#fff";
      glyph = (
        <>
          <rect x="0" y="0" width="100" height="27" fill={url("band")} />
          <line x1="0" y1="27" x2="100" y2="27" stroke="#E6B21B" strokeWidth="1.5" />
          {[45, 60, 75].map((y) => (
            <line key={y} x1="14" y1={y} x2="86" y2={y} stroke="#D7D7DC" strokeWidth="2.5" />
          ))}
        </>
      );
      break;
    case "settings":
      defs = lin("bg", "#C9C9CE", "#86868C");
      bg = url("bg");
      glyph = (
        <>
          <circle cx="50" cy="50" r="27" fill="none" stroke="#3C3C40" strokeWidth="11" strokeDasharray="7.07 7.07" />
          <circle cx="50" cy="50" r="24" fill="#3C3C40" />
          <circle cx="50" cy="50" r="19" fill="#D9D9DE" />
          {[0, 60, 120].map((a) => (
            <rect key={a} x="47.5" y="33" width="5" height="34" rx="2" fill="#8E8E93" transform={`rotate(${a} 50 50)`} />
          ))}
          <circle cx="50" cy="50" r="7" fill="#3C3C40" />
        </>
      );
      break;
    case "camera":
      defs = lin("bg", "#E8E8ED", "#A9A9AF");
      bg = url("bg");
      glyph = (
        <>
          <rect x="38" y="27" width="24" height="10" rx="4" fill="#1C1C1E" />
          <rect x="16" y="33" width="68" height="42" rx="10" fill="#1C1C1E" />
          <circle cx="50" cy="54" r="14" fill="#48484A" stroke="#8E8E93" strokeWidth="3" />
          <circle cx="50" cy="54" r="6" fill="#1C1C1E" />
          <circle cx="73" cy="42" r="2.6" fill="#FFD60A" />
        </>
      );
      break;
    case "lock":
      defs = lin("bg", "#5A5A60", "#2C2C2E");
      bg = url("bg");
      glyph = (
        <>
          <path d="M37 45v-8a13 13 0 0 1 26 0v8" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
          <rect x="29" y="44" width="42" height="32" rx="7" fill="#fff" />
          <circle cx="50" cy="58" r="4" fill="#2C2C2E" />
        </>
      );
      break;
    case "line":
      // Own drawing: a rounded chat bubble with a small "L" (not LINE's logo).
      defs = lin("bg", "#2BD46B", "#06B14A");
      bg = url("bg");
      glyph = (
        <>
          <path d="M50 22c-17.7 0-32 11.4-32 25.5 0 12.7 11.6 23.2 26.8 25.2l-1.6 8.3c-.3 1.5 1.3 2.6 2.6 1.7 7-4.9 17.8-12.6 23.7-18.6C76.1 59.3 82 53.8 82 47.5 82 33.4 67.7 22 50 22z" fill="#fff" />
          <path d="M40 38v19h14" fill="none" stroke="#06B14A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="62" cy="52" r="4" fill="#06B14A" />
        </>
      );
      break;
    case "messenger":
      // Own drawing: a blue bubble with a white zigzag on white (the App Store icon is blue only; the pink and purple are older).
      defs = lin("bg", "#2D9BFF", "#2F5BF0", 160);
      bg = "#fff";
      glyph = (
        <>
          <path d="M50 14c-20 0-36 14.6-36 34 0 10.4 4.5 19.4 11.7 25.6V87l10.6-5.8c4.2 1.2 8.7 1.8 13.7 1.8 20 0 36-14.6 36-34S70 14 50 14z" fill={url("bg")} />
          <path d="m28 57 15-16 9 8 16-8-15 16-9-8z" fill="#fff" />
        </>
      );
      break;
    case "kakaotalk":
      // Own drawing: a dark bubble with "TALK" on yellow, like the App Store icon (not Kakao's logo file).
      bg = "#FEE500";
      glyph = (
        <>
          <path d="M50 20c-21 0-38 13-38 29 0 10.4 7.2 19.5 18 24.6l-3.8 12.7c-.3 1.1.9 2 1.8 1.3l14.9-9.9c2.4.3 4.7.4 7.1.4 21 0 38-13 38-29S71 20 50 20z" fill="#3B1E1E" />
          <text x="50" y="57" textAnchor="middle" fontSize="25" fontWeight="900" letterSpacing="0.5" fill="#FEE500" fontFamily="-apple-system, system-ui, sans-serif">TALK</text>
        </>
      );
      break;
    case "assistant":
      // ChatGPT: own drawing of an interlaced six-petal knot, black on white (the App Store icon).
      bg = "#fff";
      glyph = (
        <g fill="none" stroke="#000" strokeWidth="4.5" strokeLinejoin="round">
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <rect key={a} x="40" y="18" width="20" height="34" rx="10" transform={`rotate(${a} 50 50)`} />
          ))}
        </g>
      );
      break;
    case "maps":
      // Own drawing: a folded map with a pin.
      bg = "#F2F0E6";
      glyph = (
        <>
          <path d="M14 30 36 22l28 10 22-8v48l-22 8-28-10-22 8z" fill="#CFE6C1" />
          <path d="M36 22v48M64 32v48" stroke="#fff" strokeWidth="3" />
          <path d="M14 58 36 50l28 10 22-8" stroke="#FFD25A" strokeWidth="5" fill="none" />
          <path d="M60 18c-7.7 0-14 6-14 13.5C46 42 60 56 60 56s14-14 14-24.5C74 24 67.7 18 60 18z" fill="#FF3B30" />
          <circle cx="60" cy="31" r="5" fill="#fff" />
        </>
      );
      break;
    case "voicememos":
      // Own drawing: red waveform on black.
      bg = "#111";
      glyph = (
        <>
          {[22, 30, 38, 46, 54, 62, 70, 78].map((x, i) => {
            const h = [14, 30, 48, 26, 40, 56, 22, 12][i];
            return <rect key={x} x={x - 2.5} y={50 - h / 2} width="5" height={h} rx="2.5" fill="#FF453A" />;
          })}
        </>
      );
      break;
    case "weather":
      // Own drawing: sun behind a cloud.
      defs = lin("bg", "#3A8DFF", "#7CC8FF");
      bg = url("bg");
      glyph = (
        <>
          <circle cx="40" cy="40" r="14" fill="#FFD43B" />
          <path d="M36 72h34a13 13 0 0 0 0-26 18 18 0 0 0-34 4 11 11 0 0 0 0 22z" fill="#fff" />
        </>
      );
      break;
    case "clock":
      // Own drawing: a white clock face on black.
      bg = "#111";
      glyph = (
        <>
          <circle cx="50" cy="50" r="31" fill="#fff" />
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1="50" y1="23" x2="50" y2="27" stroke="#111" strokeWidth="2" transform={`rotate(${i * 30} 50 50)`} />
          ))}
          <path d="M50 50V31M50 50l13 8" stroke="#111" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M50 50 38 66" stroke="#FF9F0A" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="50" cy="50" r="2.5" fill="#FF9F0A" />
        </>
      );
      break;
    case "calendar":
      bg = "#fff";
      glyph = (
        <>
          <text x="50" y="30" textAnchor="middle" fontSize="15" fontWeight="600" fill="#FF3B30" fontFamily="-apple-system, system-ui, sans-serif">
            KAM
          </text>
          <text x="50" y="76" textAnchor="middle" fontSize="44" fontWeight="300" fill="#1C1C1E" fontFamily="-apple-system, system-ui, sans-serif">
            17
          </text>
        </>
      );
      break;
    case "reminders":
      bg = "#fff";
      glyph = (
        <>
          {[
            [30, "#0A84FF"],
            [50, "#FF9500"],
            [70, "#34C759"],
          ].map(([y, c]) => (
            <g key={y as number}>
              <circle cx="28" cy={y as number} r="7" fill="none" stroke={c as string} strokeWidth="3.5" />
              <rect x="42" y={(y as number) - 2} width="36" height="4" rx="2" fill="#D1D1D6" />
            </g>
          ))}
        </>
      );
      break;
    case "music":
      // Spotify: own drawing of three sound arcs on a green disc (the disc fills most of the black tile, like the App Store icon).
      bg = "#121212";
      glyph = (
        <g transform="translate(50 50) scale(1.18) translate(-50 -50)">
          <circle cx="50" cy="50" r="32" fill="#1ED760" />
          <path d="M31 40c13-4 27-3 39 4" fill="none" stroke="#121212" strokeWidth="6" strokeLinecap="round" />
          <path d="M33 51c11-3 22-2 32 3.5" fill="none" stroke="#121212" strokeWidth="5" strokeLinecap="round" />
          <path d="M35 61c8.5-2 17-1.5 25 2.5" fill="none" stroke="#121212" strokeWidth="4" strokeLinecap="round" />
        </g>
      );
      break;
    case "youtube":
      // Own drawing: a white play button on red (simplified, not the logo file).
      bg = "#fff";
      glyph = (
        <>
          <rect x="16" y="28" width="68" height="46" rx="14" fill="#FF0033" />
          <path d="m44 40 18 11-18 11z" fill="#fff" />
        </>
      );
      break;
    case "facebook":
      // Own drawing: a white "f" on blue.
      bg = "#0866FF";
      glyph = <path d="M55 84V54h10l1.6-12H55v-7.6c0-3.4 1-5.8 5.9-5.8H67V18c-1.1-.1-4.8-.5-9.2-.5-9.1 0-15.3 5.5-15.3 15.7V42H32v12h10.5v30z" fill="#fff" />;
      break;
    case "ride":
    case "gojek":
      // Gojek: own drawing of a ring with a dot on green.
      bg = "#00AA13";
      glyph = (
        <>
          <circle cx="50" cy="50" r="22" fill="none" stroke="#fff" strokeWidth="10" />
          <circle cx="50" cy="50" r="6" fill="#fff" />
        </>
      );
      break;
    case "bca":
      // myBCA: own drawing of a "my" + bold "BCA" wordmark on blue.
      defs = lin("bg", "#2A86E0", "#0A4FA8");
      bg = url("bg");
      glyph = (
        <text x="50" y="59" textAnchor="middle" fill="#fff" fontFamily="-apple-system, system-ui, sans-serif" letterSpacing="-0.5">
          <tspan fontSize="20" fontWeight="600">my</tspan>
          <tspan fontSize="25" fontWeight="900" fontStyle="italic">BCA</tspan>
        </text>
      );
      break;
    case "ovo":
      // OVO: own drawing of a white wordmark on purple.
      bg = "#4C3494";
      glyph = (
        <text x="50" y="61" textAnchor="middle" fontSize="31" fontWeight="800" letterSpacing="0.5" fill="#fff" fontFamily="-apple-system, system-ui, sans-serif">
          OVO
        </text>
      );
      break;
    case "gopay":
      // GoPay: own drawing of a wallet on light blue.
      bg = "#00AED6";
      glyph = (
        <>
          <rect x="22" y="32" width="56" height="40" rx="9" fill="#fff" />
          <path d="M30 32l26-10a5 5 0 0 1 6 3l2 7z" fill="#fff" opacity=".75" />
          <rect x="54" y="45" width="24" height="14" rx="7" fill="#00AED6" />
          <circle cx="62" cy="52" r="3.2" fill="#fff" />
        </>
      );
      break;
    case "grab":
      // Grab: own drawing of a lowercase wordmark on green.
      bg = "#00B14F";
      glyph = (
        <text x="50" y="62" textAnchor="middle" fontSize="34" fontWeight="800" letterSpacing="-1.5" fill="#fff" fontFamily="-apple-system, system-ui, sans-serif">
          Grab
        </text>
      );
      break;
    case "shop":
      // Shopee: own drawing of a bag with an "S".
      bg = "#EE4D2D";
      glyph = (
        <>
          <path d="M24 36h52l-3.5 40a4 4 0 0 1-4 3.6H31.5a4 4 0 0 1-4-3.6z" fill="#fff" />
          <path d="M39 36v-3a11 11 0 0 1 22 0v3" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
          <text x="50" y="69" textAnchor="middle" fontSize="27" fontWeight="800" fill="#EE4D2D" fontFamily="-apple-system, system-ui, sans-serif">S</text>
        </>
      );
      break;
    case "tinder":
      // Tinder: own drawing of the 2026 icon, a lavender-white flame on red.
      bg = "#CC140A";
      glyph = <path d="M49 13C64 22 77 38 77 58c0 16-12 27-27 27S23 74 23 59c0-11 6-20 14-25-1 4 0 7 1 10 9-1 14-7 14-15 0-5-1-11-3-16z" fill="#F2E6F0" />;
      break;
    case "dating":
    case "bumble":
      // Bumble: own drawing of the black hexagon with three bars on yellow.
      bg = "#FEDB5B";
      glyph = (
        <>
          <path d="M31 20h38l17 30-17 30H31L14 50z" fill="#202020" stroke="#202020" strokeWidth="6" strokeLinejoin="round" />
          <rect x="36" y="30" width="27" height="9.5" rx="4.7" fill="#FEDB5B" />
          <rect x="27" y="45" width="46" height="9.5" rx="4.7" fill="#FEDB5B" />
          <rect x="41" y="60.5" width="17.5" height="9.5" rx="4.7" fill="#FEDB5B" />
        </>
      );
      break;
    case "meet":
      // Zoom: own drawing of a white "zoom" wordmark on blue (the Zoom Workplace icon).
      defs = lin("bg", "#2D8CFF", "#0B5CFF", 160);
      bg = url("bg");
      glyph = (
        <text x="50" y="59" textAnchor="middle" fontSize="27" fontWeight="800" letterSpacing="-1" fill="#fff" fontFamily="-apple-system, system-ui, sans-serif">
          zoom
        </text>
      );
      break;
    case "pinterest":
      // Own drawing of the icon: a red disc with a looping white "P" on white.
      bg = "#fff";
      glyph = (
        <>
          <circle cx="50" cy="50" r="38" fill="#E60023" />
          <path d="M36 58C27 50 28 37 38 31.500c12-6.5 30-3 31.5 11.500C71 55.5 61 64 52.5 61.500c-3.5-1-5-3.5-5.5-6" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
          <path d="M49.5 43 40.5 80" stroke="#fff" strokeWidth="7.5" strokeLinecap="round" />
        </>
      );
      break;
    case "linkedin":
      // Own drawing: "in" letters on blue.
      bg = "#0A66C2";
      glyph = (
        <>
          <rect x="24" y="40" width="11" height="36" rx="2" fill="#fff" />
          <circle cx="29.5" cy="28" r="6.5" fill="#fff" />
          <path d="M44 40h10.5v5c2-3.6 6-5.8 11-5.8 8.5 0 11.5 5.4 11.5 13.4V76H66V55.5c0-4.7-1.4-7.5-5.4-7.5-4.3 0-6.6 3-6.6 8V76H44z" fill="#fff" />
        </>
      );
      break;
    case "discord":
      // Own drawing: a friendly game-controller face on blurple.
      bg = "#5865F2";
      glyph = (
        <>
          <path d="M28 34c8-5 15-6 22-6s14 1 22 6c4 9 6 19 5 30-5 4-10 6-15 7l-3-5c-6 2-12 2-18 0l-3 5c-5-1-10-3-15-7-1-11 1-21 5-30z" fill="#fff" />
          <ellipse cx="40" cy="52" rx="5" ry="6" fill="#5865F2" />
          <ellipse cx="60" cy="52" rx="5" ry="6" fill="#5865F2" />
        </>
      );
      break;
    case "snapchat":
      // Own drawing of the icon: a white ghost with a thick black outline on yellow.
      bg = "#FFFC00";
      glyph = (
        <path
          d="M50 18C38.5 18 32 26.5 32 37V43.5C29.5 43.5 27 41.5 25 42.8C23 44.2 24 46.5 26 47.5C29 49 32.3 50 31.5 53C29.5 59.5 24.5 64 18.5 67.5C20 70.5 23.5 70.2 26.5 71.5C27.3 73.5 26.8 75.5 29.5 75.8C33.5 76.2 36.5 76 40 78.5C43 80.7 46 82 50 82C54 82 57 80.7 60 78.5C63.5 76 66.5 76.2 70.5 75.8C73.2 75.5 72.7 73.5 73.5 71.5C76.5 70.2 80 70.5 81.5 67.5C75.5 64 70.5 59.5 68.5 53C67.7 50 71 49 74 47.5C76 46.5 77 44.2 75 42.8C73 41.5 70.5 43.5 68 43.5V37C68 26.5 61.5 18 50 18Z"
          fill="#fff"
          stroke="#000"
          strokeWidth="5.5"
          strokeLinejoin="round"
        />
      );
      break;
    case "notification":
      defs = lin("bg", "#FF6B5E", "#E8352B");
      bg = url("bg");
      glyph = (
        <>
          <path d="M50 22c-11 0-19 8.5-19 19.5V55l-6 9h50l-6-9V41.5C69 30.5 61 22 50 22z" fill="#fff" />
          <path d="M43 68a7 7 0 0 0 14 0" fill="#fff" />
        </>
      );
      break;
    case "narration":
    default:
      bg = "#EFE8DB";
      glyph = (
        <>
          <path d="M50 30C42 25 30 24 20 26v46c10-2 22-1 30 4z" fill="#fff" stroke="#8A7558" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M50 30c8-5 20-6 30-4v46c-10-2-22-1-30 4z" fill="#fff" stroke="#8A7558" strokeWidth="3.5" strokeLinejoin="round" />
          {[40, 49, 58].map((y) => (
            <g key={y} stroke="#C9B89B" strokeWidth="2.5" strokeLinecap="round">
              <line x1="27" y1={y} x2="43" y2={y + 1.5} />
              <line x1="57" y1={y + 1.5} x2="73" y2={y} />
            </g>
          ))}
        </>
      );
  }

  return (
    <span
      className={cn("relative inline-flex shrink-0 overflow-hidden", className)}
      style={{ width: size, height: size, borderRadius: size * 0.225, boxShadow: "inset 0 0 0 0.5px rgba(0,0,0,0.12)" }}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <svg viewBox="0 0 100 100" width={size} height={size} className="block" style={{ width: size, height: size }}>
        {defs && <defs>{defs}</defs>}
        <rect width="100" height="100" fill={bg} />
        {glyph}
      </svg>
    </span>
  );
}
