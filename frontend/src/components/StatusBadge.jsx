import React from 'react'

export default function StatusBadge({ status }) {
  const classes = {
    AVAILABLE: 'badge badge-available',
    ISSUED: 'badge badge-issued',
    RETIRED: 'badge badge-retired',
  }
  return <span className={classes[status] || 'badge'}>{status}</span>
}
