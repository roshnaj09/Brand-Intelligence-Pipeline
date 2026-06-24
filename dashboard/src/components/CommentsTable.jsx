import React, { useState, useMemo } from 'react'
import { Search, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'

const PAGE_SIZE = 10

export default function CommentsTable({ comments }) {
  const [query, setQuery] = useState('')
  const [platformFilter, setPlatformFilter] = useState('All')
  const [sentimentFilter, setSentimentFilter] = useState('All')
  const [page, setPage] = useState(1)

  const platforms = useMemo(() => {
    const set = new Set(comments.map((c) => c.platform))
    return ['All', ...Array.from(set).sort()]
  }, [comments])

  const filtered = useMemo(() => {
    return comments.filter((c) => {
      if (platformFilter !== 'All' && c.platform !== platformFilter) return false
      if (sentimentFilter !== 'All' && c.sentiment !== sentimentFilter) return false
      if (query && !c.text.toLowerCase().includes(query.toLowerCase())) return false
      return true
    })
  }, [comments, query, platformFilter, sentimentFilter])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const handleFilterChange = (setter) => (e) => {
    setter(e.target.value)
    setPage(1)
  }

  return (
    <div className="comments-section">
      <div className="comments-header">
        <span className="comments-title">All Comments ({filtered.length})</span>
        <div className="filters-row">
          <div style={{ position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: 10, top: 10, color: 'var(--text-muted)' }} />
            <input
              className="filter-input"
              style={{ paddingLeft: 30, width: 220 }}
              placeholder="Search comments…"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setPage(1) }}
            />
          </div>
          <select className="filter-select" value={platformFilter} onChange={handleFilterChange(setPlatformFilter)}>
            {platforms.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
          <select className="filter-select" value={sentimentFilter} onChange={handleFilterChange(setSentimentFilter)}>
            <option value="All">All sentiments</option>
            <option value="Positive">Positive</option>
            <option value="Neutral">Neutral</option>
            <option value="Negative">Negative</option>
          </select>
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Sentiment</th>
              <th>Confidence</th>
              <th>Platform</th>
              <th>Comment</th>
              <th>Source</th>
            </tr>
          </thead>
          <tbody>
            {pageItems.map((c) => (
              <tr key={c.id}>
                <td><span className={`badge ${c.sentiment}`}>{c.sentiment}</span></td>
                <td>
                  <div className="conf-bar-wrap">
                    <div className="conf-bar">
                      <div className={`conf-fill ${c.sentiment}`} style={{ width: `${(c.confidence || 0) * 100}%` }} />
                    </div>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{Math.round((c.confidence || 0) * 100)}%</span>
                  </div>
                </td>
                <td><span className="platform-badge">{c.platform}</span></td>
                <td className="comment-text">{c.text}</td>
                <td>
                  <a href={c.url} target="_blank" rel="noreferrer" style={{ color: 'var(--accent-light)' }}>
                    <ExternalLink size={14} />
                  </a>
                </td>
              </tr>
            ))}
            {pageItems.length === 0 && (
              <tr><td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 30 }}>No comments match your filters.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button className="page-btn" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
            <ChevronLeft size={14} />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
            .map((p, idx, arr) => (
              <React.Fragment key={p}>
                {idx > 0 && arr[idx - 1] !== p - 1 && <span style={{ color: 'var(--text-muted)' }}>…</span>}
                <button className={`page-btn ${p === page ? 'active' : ''}`} onClick={() => setPage(p)}>{p}</button>
              </React.Fragment>
            ))}
          <button className="page-btn" disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}>
            <ChevronRight size={14} />
          </button>
        </div>
      )}
    </div>
  )
}
