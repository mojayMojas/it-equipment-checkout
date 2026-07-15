import React from 'react'
import StatusBadge from './StatusBadge.jsx'

export default function EquipmentTable({ items, onAssign, onReturn }) {
  if (items.length === 0) {
    return <div className="empty-state">No equipment found. Add your first item to get started.</div>
  }

  return (
    <table className="data-table">
      <thead>
        <tr>
          <th>Asset tag</th>
          <th>Name</th>
          <th>Type</th>
          <th>Model</th>
          <th>Status</th>
          <th>Assigned to</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.id}>
            <td className="mono">{item.assetTag}</td>
            <td>{item.name}</td>
            <td>{item.type}</td>
            <td>{item.model || '—'}</td>
            <td>
              <StatusBadge status={item.status} />
            </td>
            <td>
              {item.currentHolderName
                ? `${item.currentHolderName} (${item.currentHolderCode})`
                : '—'}
            </td>
            <td className="table-actions">
              {item.status === 'AVAILABLE' && (
                <button className="btn btn-small btn-primary" onClick={() => onAssign(item)}>
                  Assign
                </button>
              )}
              {item.status === 'ISSUED' && (
                <button className="btn btn-small btn-ghost" onClick={() => onReturn(item)}>
                  Return
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
