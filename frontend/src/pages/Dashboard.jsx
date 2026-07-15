import React, { useEffect, useState, useCallback } from 'react'
import Sidebar from '../components/Sidebar.jsx'
import EquipmentTable from '../components/EquipmentTable.jsx'
import AddEquipmentModal from '../components/AddEquipmentModal.jsx'
import AssignModal from '../components/AssignModal.jsx'
import { getEquipment, getHistory, returnEquipment } from '../api/api.js'

export default function Dashboard() {
  const [items, setItems] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const [assignTarget, setAssignTarget] = useState(null)
  const [banner, setBanner] = useState('')

  const load = useCallback(async (term) => {
    setLoading(true)
    setError('')
    try {
      const res = await getEquipment(term)
      setItems(res.data)
    } catch (err) {
      setError('Could not load equipment')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  function handleSearch(e) {
    e.preventDefault()
    load(query)
  }

  function handleAdded() {
    setShowAdd(false)
    setBanner('Equipment added.')
    load(query)
  }

  function handleAssigned() {
    setAssignTarget(null)
    setBanner('Equipment assigned.')
    load(query)
  }

  async function handleReturn(item) {
    setError('')
    try {
      const res = await getHistory()
      const active = res.data.find((a) => a.equipmentId === item.id && a.active)
      if (!active) { setError('No active assignment found for this item.'); return }
      await returnEquipment(active.id, '')
      setBanner(`${item.assetTag} marked available.`)
      load(query)
    } catch (err) {
      setError(err.response?.data?.messages?.join(', ') || 'Could not return equipment')
    }
  }

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        <header className="top-header">
          <div>
            <h1>⚡Smart Equipment⚡</h1>
            <p className="page-subtitle">Manage inventory, assignments, and availability.</p>
          </div>
          <button className="btn btn-primary" onClick={() => setShowAdd(true)}>
            + Add equipment
          </button>
        </header>

        <div className="page-body">
          {banner && <div className="banner banner-success">{banner}</div>}
          {error && <div className="banner banner-error">{error}</div>}

          <form className="search-bar" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search by asset tag, name, model, or serial number…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="btn btn-ghost">Search</button>
          </form>

          <div className="card">
            {loading ? (
              <div className="empty-state">Loading equipment…</div>
            ) : (
              <EquipmentTable items={items} onAssign={setAssignTarget} onReturn={handleReturn} />
            )}
          </div>
        </div>
      </main>

      {showAdd && <AddEquipmentModal onClose={() => setShowAdd(false)} onAdded={handleAdded} />}
      {assignTarget && (
        <AssignModal equipment={assignTarget} onClose={() => setAssignTarget(null)} onAssigned={handleAssigned} />
      )}
    </div>
  )
}
