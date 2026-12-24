/** Circle and corner marks of an empty crop, for use on the cutting mat. */
export function CropMarks() {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden
      className="absolute inset-4 m-auto h-[calc(100%-2rem)] max-w-[calc(100%-2rem)]"
    >
      <circle
        cx="50"
        cy="50"
        r="49"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeDasharray="4 4"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M1 9V1h8M91 1h8v8M99 91v8h-8M9 99H1v-8"
        stroke="currentColor"
        strokeOpacity="0.6"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
