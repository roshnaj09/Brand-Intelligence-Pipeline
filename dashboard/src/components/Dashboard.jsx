import React from 'react'
import { ArrowLeft, Download, FileText, MessageSquare, Globe, AlertTriangle } from 'lucide-react'
import ScoreGauge from './ScoreGauge.jsx'
import { SentimentPieChart, PlatformBarChart } from './Charts.jsx'
import ThemesPanel from './ThemesPanel.jsx'
import RepresentativeComments from './RepresentativeComments.jsx'
import CommentsTable from './CommentsTable.jsx'

function scoreVerdict(score) {
  if (score >= 7.5) return 'Excellent reputation. The brand is widely praised across sources.'
  if (score >= 6) return 'Generally positive reputation, with some recurring complaints to address.'
  if (score >= 4.5) return 'Mixed reputation. Praise and criticism are roughly balanced.'
  return 'Reputation needs attention — negative sentiment dominates the conversation.'
}

export default function Dashboard({ results, jobId, onReset }) {
  const {
    company, total_comments, sources_analyzed, reputation_score,
    positive_pct, neutral_pct, negative_pct,
    positive_themes, negative_themes, platform_breakdown, comments,
    is_synthetic,
  } = results

  const topPositive = [...comments]
    .filter((c) => c.sentiment === 'Positive')
    .sort((a, b) => (b.confidence || 0) - (a.confidence || 0))
    .slice(0, 3)

  const topNegative = [...comments]
    .filter((c) => c.sentiment === 'Negative')
    .sort((a, b) => (b.confidence || 0) - (a.confidence || 0))
    .slice(0, 3)

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <button className="back-btn" onClick={onReset}>
            <ArrowLeft size={14} /> New analysis
          </button>
        </div>
        <h1 className="dashboard-title">
          Reputation report — <span>{company}</span>
        </h1>
        <div className="export-btns">
          <a className="btn-export" href={`/api/export/${jobId}/csv`} download>
            <Download size={14} /> CSV
          </a>
          <a className="btn-export" href={`/api/export/${jobId}/pdf`} download>
            <FileText size={14} /> PDF
          </a>
        </div>
      </div>

      {is_synthetic && (
        <div style={{
          display: 'flex', alignItems: 'flex-start', gap: 12,
          background: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(245, 158, 11, 0.3)',
          borderRadius: 'var(--radius)', padding: '14px 18px', marginBottom: 24,
        }}>
          <AlertTriangle size={18} color="#f59e0b" style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <strong style={{ color: '#f59e0b', fontSize: 13 }}>No live data could be scraped for this company.</strong>
            <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginTop: 4 }}>
              Every source either blocked automated access or returned no content, so the figures below
              use a small synthetic sample for demonstration only — they do not reflect real public sentiment.
            </p>
          </div>
        </div>
      )}

      <div className="reputation-card">
        <ScoreGauge score={reputation_score} size={110} />
        <div className="rep-info">
          <h3>Overall Reputation Score</h3>
          <p>{scoreVerdict(reputation_score)}</p>
        </div>
      </div>

      <div className="metrics-grid">
        <div className="metric-card accent">
          <div className="metric-label">Total Comments</div>
          <div className="metric-value">{total_comments}</div>
          <div className="metric-sub"><MessageSquare size={11} style={{ verticalAlign: -1 }} /> collected and analyzed</div>
        </div>
        <div className="metric-card accent">
          <div className="metric-label">Sources Analyzed</div>
          <div className="metric-value">{sources_analyzed}</div>
          <div className="metric-sub"><Globe size={11} style={{ verticalAlign: -1 }} /> platforms scanned</div>
        </div>
        <div className="metric-card positive">
          <div className="metric-label">Positive</div>
          <div className="metric-value">{positive_pct}%</div>
          <div className="metric-sub">of all analyzed opinions</div>
        </div>
        <div className="metric-card negative">
          <div className="metric-label">Negative</div>
          <div className="metric-value">{negative_pct}%</div>
          <div className="metric-sub">of all analyzed opinions</div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-title">Sentiment Distribution</div>
          <SentimentPieChart positive={positive_pct} neutral={neutral_pct} negative={negative_pct} />
        </div>
        <div className="chart-card">
          <div className="chart-title">Platform-wise Sentiment Breakdown</div>
          <PlatformBarChart breakdown={platform_breakdown} />
        </div>
      </div>

      <ThemesPanel positiveThemes={positive_themes} negativeThemes={negative_themes} />

      <RepresentativeComments topPositive={topPositive} topNegative={topNegative} />

      <CommentsTable comments={comments} />
    </div>
  )
}
