export function FourPointStar({ className = 'w-4 h-4', color = 'currentColor' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 0C12.3 6.5 17.5 11.7 24 12C17.5 12.3 12.3 17.5 12 24C11.7 17.5 6.5 12.3 0 12C6.5 11.7 11.7 6.5 12 0Z"
        fill={color}
      />
    </svg>
  );
}

export default function SparkleOrnament({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`} aria-hidden="true">
      <FourPointStar className="w-1.5 h-1.5 text-white/40" />
      <FourPointStar className="w-2.5 h-2.5 text-white/75" />
      <FourPointStar className="w-4 h-4 text-white" />
      <FourPointStar className="w-2.5 h-2.5 text-white/75" />
      <FourPointStar className="w-1.5 h-1.5 text-white/40" />
    </div>
  );
}
