import { ArtDefs, Box, Floor, Thread } from "./artKit";
import { Camera, CodeCard, MapPin, Phone, R, SignCard } from "./deviceArt";

/** Hugs the drawing. */
const VIEW = "33 14 523 444";

/**
 * "De la calle a la oficina" (/solutions/apps, Ian 2026-11-26): the app of
 * the person in the street with its route, and what the phone itself brings
 * around it: camera, signature, location and the code scanner, plus the
 * delivered order.
 */
export function BusinessArt() {
  return (
    <svg
      viewBox={VIEW}
      fill="none"
      role="img"
      aria-label="Un teléfono con la ruta de entregas en el mapa, rodeado de lo que usa la app: la cámara, la firma del cliente, la ubicación, un código para escanear y el paquete entregado"
      className="h-auto w-full max-w-[min(34rem,calc((100svh-var(--header-h))*1.17))] select-none overflow-visible"
    >
      <ArtDefs />
      <Thread d="M150 150C180 160 200 172 226 182" />
      <Thread d="M178 318C196 312 210 306 228 300" />
      <Thread d="M378 136C398 128 412 118 424 104" />
      <Thread d="M378 250C400 250 420 244 440 236" />
      <Floor cx={300} cy={420} rx={110} ry={14} />
      <Floor cx={494} cy={450} rx={80} ry={10} />

      <Phone x={228} y={58} w={150} h={320}>
        {/* The route on the map */}
        {R(0, 0, 134, 170, 17, "#e3efff")}
        <path d="M0 64h134M0 124h134M42 0v170M98 0v170" stroke="#ffffff" strokeWidth="9" />
        <path d="M22 146C30 118 42 104 66 100s34-20 40-48" stroke="#0f74fd" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 9" fill="none" />
        <circle cx="22" cy="146" r="8" fill="url(#art-green)" />
        <circle cx="66" cy="100" r="8" fill="url(#art-green)" />
        <circle cx="106" cy="46" r="10" fill="url(#art-azure)" />
        <circle cx="106" cy="46" r="4" fill="#ffffff" />
        {/* The stop */}
        {R(12, 184, 58, 9, 4.5, "#2a3457")}
        {R(12, 200, 86, 7, 3.5, "#c9dcfb")}
        {[0, 1, 2].map((i) => (
          <g key={i}>
            {R(12 + i * 38, 220, 32, 32, 9, "#f3f8ff")}
            <circle cx={28 + i * 38} cy="236" r="7" fill="url(#art-green)" />
          </g>
        ))}
        {R(12, 268, 110, 22, 11, "url(#art-green)")}
        {R(42, 276, 50, 7, 3.5, "#ffffff")}
      </Phone>

      <Camera x={50} y={98} rot={-8} />
      <SignCard x={36} y={286} rot={6} />
      <MapPin x={424} y={14} s={0.78} />
      <CodeCard x={446} y={190} rot={8} />
      <g transform="translate(-56 -26)">
        <Box />
      </g>
    </svg>
  );
}
