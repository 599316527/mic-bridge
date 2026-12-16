import type { SVGProps } from "react";

/** Crisp uncompressed raw audio waveform icon for PCM */
export function CodecPcmIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M3 12h2l2 -6l3 12l3 -9l2 6l2 -3h4" />
    </svg>
  );
}

/** Crisp compressed-audio waveform icon for Opus */
export function CodecOpusIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4 8l3 4l-3 4" />
      <path d="M20 8l-3 4l3 4" />
      <path d="M10 9v6" />
      <path d="M14 7v10" />
    </svg>
  );
}
