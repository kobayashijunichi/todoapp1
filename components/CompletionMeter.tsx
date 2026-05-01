'use client';

type Props = {
  total: number;
  completed: number;
};

export function CompletionMeter({ total, completed }: Props) {
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  const radius = 52;
  const cx = 64;
  const cy = 64;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-1">
      <svg width="140" height="140" viewBox="0 0 128 128">
        <defs>
          <linearGradient id="meterGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Track */}
        <circle
          cx={cx} cy={cy} r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="10"
        />

        {/* Progress arc */}
        <circle
          cx={cx} cy={cy} r={radius}
          fill="none"
          stroke="url(#meterGradient)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          transform="rotate(-90 64 64)"
          filter={percentage > 0 ? 'url(#glow)' : undefined}
          style={{ transition: 'stroke-dashoffset 0.7s cubic-bezier(0.4, 0, 0.2, 1)' }}
        />

        {/* Percentage */}
        <text x="64" y="58" textAnchor="middle" fill="white" fontSize="26" fontWeight="700" fontFamily="sans-serif">
          {percentage}%
        </text>
        <text x="64" y="78" textAnchor="middle" fill="rgba(186,230,253,0.8)" fontSize="11" fontFamily="sans-serif">
          {total === 0 ? 'タスクなし' : `${completed} / ${total} 完了`}
        </text>
      </svg>
    </div>
  );
}
