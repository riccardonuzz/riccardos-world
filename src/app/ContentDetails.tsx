import type { ReactNode } from "react"

export function ContentDetails({ label, children }: { label: string; children: ReactNode }) {
  return <details className="content-details">
    <summary>{label}</summary>
    <div className="content-detail-copy">{children}</div>
  </details>
}

export function Technologies({ items }: { items?: readonly { name: string }[] }) {
  if (!items?.length) return null
  return <p className="content-technologies">{items.map(item => item.name).join(" · ")}</p>
}
