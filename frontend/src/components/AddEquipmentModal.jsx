import React, { useState } from 'react'
import { addEquipment } from '../api/api.js'

const TYPES = ['LAPTOP', 'MONITOR', 'PHONE', 'TABLET', 'KEYBOARD', 'MOUSE', 'OTHER']

export default function AddEquipmentModal({ onClose, onAdded }) {
  const [form, setForm] = useState({ assetTag: '', name: '', type: 'LAPTOP', serialNumber: '', model: '' })
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    try {
      await addEquipment(form)
      onAdded()
    } catch (err) {
      setError(err.response?.data?.messages?.join(', ') || 'Could not add equipment')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Add equipment</h2>
        <form onSubmit={handleSubmit}>
          <label>
            Asset tag
            <input
              value={form.assetTag}
              onChange={(e) => update('assetTag', e.target.value)}
              placeholder="LAPTOP-001"
              required
            />
          </label>

          <label>
            Name
            <input
              value={form.name}
              onChange={(e) => update('name', e.target.value)}
              placeholder="Dell Latitude 5440"
              required
            />
          </label>

          <label>
            Type
            <select value={form.type} onChange={(e) => update('type', e.target.value)}>
              {TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>

          <label>
            Model
            <input value={form.model} onChange={(e) => update('model', e.target.value)} />
          </label>

          <label>
            Serial number
            <input value={form.serialNumber} onChange={(e) => update('serialNumber', e.target.value)} />
          </label>

          {error && <div className="form-error">{error}</div>}

          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving…' : 'Add equipment'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
