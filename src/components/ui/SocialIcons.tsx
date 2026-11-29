/**
 * Brand icons: in each brand's own colours (artwork, so raw hex is fine
 * here), or `mono` to take the text colour. Sized by `className`.
 */
type Props = { className?: string; mono?: boolean };

export function InstagramIcon({ className, mono }: Props) {
  const ink = mono ? "currentColor" : "url(#ig)";
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {!mono && (
        <defs>
          <linearGradient id="ig" x1="2" y1="22" x2="21" y2="2" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#feda75" />
            <stop offset="0.28" stopColor="#fa7e1e" />
            <stop offset="0.52" stopColor="#d62976" />
            <stop offset="0.76" stopColor="#962fbf" />
            <stop offset="1" stopColor="#4f5bd5" />
          </linearGradient>
        </defs>
      )}
      <g fill="none" stroke={ink} strokeWidth="2.1">
        <rect x="2.1" y="2.1" width="19.8" height="19.8" rx="5.6" />
        <circle cx="12" cy="12" r="4.7" />
      </g>
      <circle cx="17.6" cy="6.4" r="1.35" fill={ink} />
    </svg>
  );
}

export function WhatsAppIcon({ className, mono }: Props) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill={mono ? "currentColor" : "#25d366"} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.030-.967-.273-.099-.471-.148-.670.150-.197.297-.767.966-.940 1.164-.173.199-.347.223-.644.075-.297-.150-1.255-.463-2.390-1.475-.883-.788-1.480-1.761-1.653-2.059-.173-.297-.018-.458.130-.606.134-.133.298-.347.446-.520.149-.174.198-.298.298-.497.099-.198.050-.371-.025-.520-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.500-.669-.510-.173-.008-.371-.010-.570-.010-.198 0-.520.074-.792.372-.272.297-1.040 1.016-1.040 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.200 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.360.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.570-.347m-5.421 7.403h-.004a9.870 9.870 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.860 9.860 0 0 1-1.510-5.260c.001-5.450 4.436-9.884 9.888-9.884 2.640 0 5.122 1.030 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.450-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.050 0C5.495 0 .160 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 0 0-3.480-8.413Z" />
    </svg>
  );
}

export function OutlookIcon({ className, mono }: Props) {
  if (mono) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        {/* The "O" tile, and the envelope behind it. */}
        <path
          fillRule="evenodd"
          d="M1.600 5.200h9.800c.900 0 1.600.700 1.600 1.600v10.400c0 .900-.700 1.600-1.600 1.600H1.600C.700 18.800 0 18.100 0 17.200V6.800c0-.900.700-1.600 1.600-1.600zm4.900 2.700c-2.200 0-3.700 1.800-3.700 4.100s1.500 4.100 3.700 4.100 3.700-1.800 3.700-4.100-1.500-4.100-3.700-4.100zm0 1.700c1.100 0 1.800 1 1.800 2.400s-.700 2.400-1.800 2.400-1.800-1-1.800-2.400.700-2.400 1.800-2.400z"
        />
        <path
          d="M15 6.900h6.700c.800 0 1.400.600 1.400 1.400v7.400c0 .800-.600 1.400-1.400 1.400H15M15 10.900l2.500 1.900 5.400-4.100"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.700"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {/* Page in four blues, open envelope in front, the "O" tile on the left. */}
      <path d="M8.200 3.600c0-.700.500-1.200 1.200-1.200h5.800v6.100H8.200z" fill="#1c8fdc" />
      <path d="M15.200 2.400h5.800c.700 0 1.200.500 1.200 1.200v4.900h-7z" fill="#50d0fa" />
      <path d="M8.200 8.500h7v8.500h-7z" fill="#0f6cc4" />
      <path d="M15.200 8.500h7v8.500h-7z" fill="#28a8ea" />
      <path d="M7.400 12.300 15.700 17 24 12.300v7.600c0 .900-.700 1.600-1.600 1.600H9c-.900 0-1.600-.700-1.600-1.600z" fill="#1490df" />
      <path d="M7.700 20.800 24 12.300v7.600c0 .900-.700 1.600-1.600 1.600H9c-.500 0-1-.300-1.300-.700z" fill="#2fb0f0" />
      <rect x="0" y="6" width="12.600" height="12.600" rx="1.600" fill="#0b5cad" />
      <ellipse cx="6.300" cy="12.300" rx="2.700" ry="3.150" fill="none" stroke="#fff" strokeWidth="1.700" />
    
    </svg>
  );
}

export function GitHubIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 1.500a10.500 10.500 0 0 0-3.320 20.460c.520.100.710-.220.710-.500v-1.780c-2.920.640-3.540-1.410-3.540-1.410-.480-1.210-1.170-1.540-1.170-1.540-.950-.650.070-.640.070-.640 1.060.080 1.610 1.090 1.610 1.090.940 1.600 2.460 1.140 3.060.870.100-.680.370-1.140.670-1.400-2.330-.270-4.780-1.170-4.780-5.190 0-1.150.410-2.080 1.080-2.820-.100-.260-.470-1.330.100-2.780 0 0 .890-.280 2.900 1.080a10.100 10.100 0 0 1 5.280 0c2.010-1.360 2.890-1.080 2.890-1.080.580 1.450.220 2.520.110 2.780.670.740 1.080 1.670 1.080 2.820 0 4.030-2.460 4.920-4.800 5.180.380.320.710.960.710 1.940v2.880c0 .280.190.610.720.500A10.500 10.500 0 0 0 12 1.500Z" />
    </svg>
  );
}
