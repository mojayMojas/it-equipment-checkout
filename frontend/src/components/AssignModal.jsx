import React, { useEffect, useState } from 'react'
import { assignEquipment, getEmployees, addEmployee } from '../api/api.js'

export default function AssignModal({ equipment, onClose, onAssigned }) {
  const [employees, setEmployees] = useState([])
  const [employeeId, setEmployeeId] = useState('')
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [creatingNew, setCreatingNew] = useState(false)
  const [newEmployee, setNewEmployee] = useState({ employeeCode: '', fullName: '', department: '', email: '' })

  useEffect(() => {
    getEmployees()
      .then((res) => setEmployees(res.data))
      .catch(() => setError('Could not load employees'))
  }, [])

  async function handleCreateEmployee(e) {
    e.preventDefault()
    setError('')
    try {
      const res = await addEmployee(newEmployee)
      setEmployees((list) => [...list, res.data])
      setEmployeeId(String(res.data.id))
      setCreatingNew(false)
    } catch (err) {
      setError(err.response?.data?.messages?.join(', ') || 'Could not add employee')
    }
  }

  async function handleAssign(e) {
    e.preventDefault()
    setError('')
    if (!employeeId) {
      setError('Select an employee first')
      return
    }
    setSaving(true)
    try {
      await assignEquipment({ equipmentId: equipment.id, employeeId: Number(employeeId), notes })
      onAssigned()
    } catch (err) {
      // This is where the "already issued" conflict from the backend surfaces
      setError(err.response?.data?.messages?.join(', ') || 'Could not assign equipment')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Assign {equipment.name}</h2>
        <p className="modal-subtitle">Asset tag: {equipment.assetTag}</p>

        {!creatingNew ? (
          <form onSubmit={handleAssign}>
            <label>
              Employee
              <select value={employeeId} onChange={(e) => setEmployeeId(e.target.value)} required>
                <option value="">Select an employee…</option>
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.fullName} ({emp.employeeCode})
                  </option>
                ))}
              </select>
            </label>

            <button type="button" className="link-btn" onClick={() => setCreatingNew(true)}>
              + Add a new employee
            </button>

            <label>
              Notes (optional)
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} />
            </label>

            {error && <div className="form-error">{error}</div>}

            <div className="modal-actions">
              <button type="button" className="btn btn-ghost" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Assigning…' : 'Assign equipment'}
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleCreateEmployee}>
            <label>
              Employee code
              <input
                value={newEmployee.employeeCode}
                onChange={(e) => setNewEmployee((f) => ({ ...f, employeeCode: e.target.value }))}
                placeholder="EMP-001"
                required
              />
            </label>
            <label>
              Full name
              <input
                value={newEmployee.fullName}
                onChange={(e) => setNewEmployee((f) => ({ ...f, fullName: e.target.value }))}
                required
              />
            </label>
            <label>
              Department
              <input
                value={newEmployee.department}
                onChange={(e) => setNewEmployee((f) => ({ ...f, department: e.target.value }))}
              />
            </label>
            <label>
              Email
              <input
                type="email"
                value={newEmployee.email}
                onChange={(e) => setNewEmployee((f) => ({ ...f, email: e.target.value }))}
              />
            </label>

            {error && <div className="form-error">{error}</div>}

            <div className="modal-actions">
              <button type="button" className="btn btn-ghost" onClick={() => setCreatingNew(false)}>
                Back
              </button>
              <button type="submit" className="btn btn-primary">
                Save employee
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
