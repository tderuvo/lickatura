/** A vinyl record, drawn in CSS: grooves, a coloured label, a spindle hole. */
export function Vinyl({ labelColor, className = '' }: { labelColor: string; className?: string }) {
  return (
    <div
      aria-hidden
      className={`relative aspect-square rounded-full shadow-[0_6px_24px_rgba(0,0,0,0.25)] ${className}`}
      style={{
        background:
          'radial-gradient(circle, transparent 0 31%, #0d0d0d 31.5% 33%, transparent 33%),' +
          'repeating-radial-gradient(circle, #151515 0 1.5px, #1f1f1f 1.5px 3px),' +
          '#151515',
      }}
    >
      <div
        className="absolute top-1/2 left-1/2 aspect-square w-[31%] -translate-1/2 rounded-full"
        style={{ background: labelColor }}
      >
        <div className="absolute top-1/2 left-1/2 size-[9%] -translate-1/2 rounded-full bg-white" />
      </div>
    </div>
  );
}
