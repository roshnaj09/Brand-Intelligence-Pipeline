import React, { useState, useCallback, useRef, useEffect } from 'react'
import HeroSearch from './components/HeroSearch.jsx'
import LoadingScreen from './components/LoadingScreen.jsx'
import Dashboard from './components/Dashboard.jsx'

const API_BASE = '/api'

export default function App() {
  const [view, setView] = useState('hero') // hero | loading | dashboard
  const [jobId, setJobId] = useState(null)
  const [company, setCompany] = useState('')
  const [progress, setProgress] = useState({ task: '', progress: 0 })
  const [results, setResults] = useState(null)
  const [error, setError] = useState(null)
  const pollRef = useRef(null)

  const stopPolling = useCallback(() => {
    if (pollRef.current) {
      clearInterval(pollRef.current)
      pollRef.current = null
    }
  }, [])

  const fetchResults = useCallback(async (id) => {
    try {
      const res = await fetch(`${API_BASE}/results/${id}`)
      if (!res.ok) throw new Error('Failed to fetch results')
      const data = await res.json()
      setResults(data)
      setView('dashboard')
    } catch (e) {
      setError(e.message)
      setView('hero')
    }
  }, [])

  const pollStatus = useCallback((id) => {
    pollRef.current = setInterval(async () => {
      try {
        const res = await fetch(`${API_BASE}/status/${id}`)
        if (!res.ok) throw new Error('Status check failed')
        const data = await res.json()
        setProgress({ task: data.current_task, progress: Math.max(0, data.progress) })

        if (data.status === 'completed') {
          stopPolling()
          await fetchResults(id)
        } else if (data.status === 'failed') {
          stopPolling()
          setError(data.current_task || 'Analysis failed')
          setView('hero')
        }
      } catch (e) {
        stopPolling()
        setError(e.message)
        setView('hero')
      }
    }, 1500)
  }, [fetchResults, stopPolling])

  const startAnalysis = useCallback(async (companyName) => {
    setError(null)
    setCompany(companyName)
    setProgress({ task: 'Starting analysis...', progress: 0 })
    setView('loading')
    try {
      const res = await fetch(`${API_BASE}/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ company: companyName }),
      })
      if (!res.ok) throw new Error('Failed to start analysis')
      const data = await res.json()
      setJobId(data.job_id)
      pollStatus(data.job_id)
    } catch (e) {
      setError(e.message)
      setView('hero')
    }
  }, [pollStatus])

  const reset = useCallback(() => {
    stopPolling()
    setView('hero')
    setResults(null)
    setJobId(null)
    setCompany('')
    setError(null)
  }, [stopPolling])

  useEffect(() => () => stopPolling(), [stopPolling])

  return (
    <div className="app">
      {view === 'hero' && (
        <HeroSearch onAnalyze={startAnalysis} error={error} />
      )}
      {view === 'loading' && (
        <LoadingScreen company={company} progress={progress} />
      )}
      {view === 'dashboard' && results && (
        <Dashboard results={results} jobId={jobId} onReset={reset} />
      )}
    </div>
  )
}
