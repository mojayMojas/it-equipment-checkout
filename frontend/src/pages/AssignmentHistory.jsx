import React, { useEffect, useState } from 'react'
import Sidebar from '../components/Sidebar.jsx'
import { getHistory } from '../api/api.js'

export default function AssignmentHistory() {
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getHistory()
      .then((res) => setRecords(res.data))
      .catch(() => setError('Could not load assignment history'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        <header className="top-header">
          <div>
            <h1>Assignment history</h1>
            <p className="page-subtitle">Every issue and return, most recent first.</p>
          </div>
        </header>

        <div className="page-body">
          {error && <div className="banner banner-error">{error}</div>}

          <div className="card">
            {loading ? (
              <div className="empty-state">Loading…</div>
            ) : records.length === 0 ? (
              <div className="empty-state">No assignments yet.</div>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Asset tag</th>
                    <th>Equipment</th>
                    <th>Employee</th>
                    <th>Issued</th>
                    <th>Returned</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {records.map((r) => (
                    <tr key={r.id}>
                      <td className="mono">{r.equipmentAssetTag}</td>
                      <td>{r.equipmentName}</td>
                      <td>{r.employeeName} ({r.employeeCode})</td>
                      <td>{new Date(r.issuedAt).toLocaleString()}</td>
                      <td>{r.returnedAt ? new Date(r.returnedAt).toLocaleString() : '—'}</td>
                      <td>
                        <span className={r.active ? 'badge badge-issued' : 'badge badge-available'}>
                          {r.active ? 'Active' : 'Returned'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
