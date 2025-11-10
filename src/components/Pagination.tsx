import React from 'react'

export default function Pagination({ current, total, onChange }: { current: number; total: number; onChange: (p: number) => void }) {
  const pages = Array.from({ length: total }, (_, i) => i + 1)
  return (
    <div style={{ marginTop: 16, display: 'flex', gap: 8, alignItems: 'center' }}>
      <button onClick={() => onChange(Math.max(1, current - 1))} disabled={current === 1}>Previous</button>
      {pages.map((p) => (
        <button key={p} onClick={() => onChange(p)} style={{ fontWeight: p === current ? 'bold' : 'normal' }}>
          {p}
        </button>
      ))}
      <button onClick={() => onChange(Math.min(total, current + 1))} disabled={current === total}>Next</button>
    </div>
  )
}
