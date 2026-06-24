import React from 'react'

export default function ScoreGauge({ score, size = 100 }) {
  const radius = (size - 12) / 2
  const circumference = 2 * Math.PI * radius
  const pct = score / 10
  const offset = circumference * (1 - pct)

  const color = score >= 7 ? 'var(--positive)' : score >= 4.5 ? '#f59e0b' : 'var(--negative)'

  return (
    <div className="rep-score-circle" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke="var(--bg-surface)" strokeWidth="8"
        />
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke={color} strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s ease' }}
        />
      </svg>
      <div className="rep-score-number">
        <span className="num" style={{ color }}>{score.toFixed(1)}</span>
        <span className="denom">/ 10</span>
      </div>
    </div>
  )
}
