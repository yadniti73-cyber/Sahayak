// Brand mark. Use the supplied transparent logo asset consistently.
export function GLogo({ size = 36, className = "" }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/guideshala-logo-2048-transparent.png" alt="" height={size} style={{ height: size, width: size, objectFit: "contain" }} className={className} aria-hidden="true" />
  );
}
