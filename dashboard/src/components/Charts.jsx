import React from 'react'
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from 'recharts'

const SENTIMENT_COLORS = {
  Positive: '#22c55e',
  Neutral: '#94a3b8',
  Negative: '#ef4444',
}

export function SentimentPieChart({ positive, neutral, negative }) {
  const data = [
    { name: 'Positive', value: positive },
    { name: 'Neutral', value: neutral },
    { name: 'Negative', value: negative },
  ]

  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie
          data={data}
          cx="50%" cy="50%"
          innerRadius={60} outerRadius={95}
          paddingAngle={3}
          dataKey="value"
          stroke="none"
        >
          {data.map((entry) => (
            <Cell key={entry.name} fill={SENTIMENT_COLORS[entry.name]} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(99,102,241,0.4)', borderRadius: 8, fontSize: 13 }}
          formatter={(v) => [`${v}%`, '']}
        />
        <Legend
          iconType="circle"
          formatter={(value) => <span style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{value}</span>}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}

export function PlatformBarChart({ breakdown }) {
  const data = Object.entries(breakdown || {}).map(([platform, counts]) => ({
    platform,
    Positive: counts.Positive || 0,
    Neutral: counts.Neutral || 0,
    Negative: counts.Negative || 0,
  })).sort((a, b) => (b.Positive + b.Neutral + b.Negative) - (a.Positive + a.Neutral + a.Negative))

  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} barGap={2}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.08)" vertical={false} />
        <XAxis dataKey="platform" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={{ stroke: 'rgba(99,102,241,0.15)' }} />
        <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={{ stroke: 'rgba(99,102,241,0.15)' }} />
        <Tooltip
          contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(99,102,241,0.4)', borderRadius: 8, fontSize: 13 }}
          cursor={{ fill: 'rgba(99,102,241,0.05)' }}
        />
        <Legend formatter={(value) => <span style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{value}</span>} />
        <Bar dataKey="Positive" stackId="a" fill={SENTIMENT_COLORS.Positive} radius={[0,0,0,0]} />
        <Bar dataKey="Neutral" stackId="a" fill={SENTIMENT_COLORS.Neutral} />
        <Bar dataKey="Negative" stackId="a" fill={SENTIMENT_COLORS.Negative} radius={[4,4,0,0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
