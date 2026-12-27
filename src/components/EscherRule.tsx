interface EscherRuleProps {
  variant?: 'rhombus' | 'steps';
}

export function EscherRule({ variant = 'rhombus' }: EscherRuleProps) {
  const patternId = `swiss-rule-${variant}`;

  return (
    <div className="py-1" aria-hidden="true">
      <svg className="h-4 w-full text-[#D8D0C5]" preserveAspectRatio="none">
        <defs>
          {variant === 'rhombus' ? (
            <pattern id={patternId} width="48" height="16" patternUnits="userSpaceOnUse">
              <path
                d="M0 8 L12 1.5 L24 8 L12 14.5 Z M24 8 L36 1.5 L48 8 L36 14.5 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.9"
              />
              <path
                d="M12 1.5 L12 14.5 M36 1.5 L36 14.5 M0 8 L48 8"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.6"
                strokeOpacity="0.6"
              />
            </pattern>
          ) : (
            <pattern id={patternId} width="40" height="16" patternUnits="userSpaceOnUse">
              <path
                d="M0 12 H10 V4 H20 V12 H30 V4 H40"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.95"
              />
              <path
                d="M0 4 H10 V12 H20 V4 H30 V12 H40"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.65"
                strokeOpacity="0.5"
              />
            </pattern>
          )}
        </defs>
        <rect width="100%" height="16" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
