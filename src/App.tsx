import { useState } from 'react'
import { apps } from './data'
import './App.css'

type SortKey = 'name' | 'owner' | 'annualCost' | 'monthlyUsers' | 'lastUpdated'

const columns: { key: SortKey; label: string; numeric?: boolean }[] = [
  { key: 'name', label: 'Name' },
  { key: 'owner', label: 'Owner' },
  { key: 'annualCost', label: 'Annual cost', numeric: true },
  { key: 'monthlyUsers', label: 'Monthly users', numeric: true },
  { key: 'lastUpdated', label: 'Last updated' },
]

// Helpers that turn raw values into easy-to-read text.
const formatMoney = (amount: number) => '$' + amount.toLocaleString('en-US')
const formatNumber = (value: number) => value.toLocaleString('en-US')
const formatDate = (date: string) =>
  new Date(date + 'T00:00:00').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })

export default function App() {
  // "State" is what the page remembers. Changing it redraws the page.
  const [search, setSearch] = useState('')
  const [department, setDepartment] = useState('')
  const [sortKey, setSortKey] = useState<SortKey>('name')
  const [ascending, setAscending] = useState(true)
  const [selectedId, setSelectedId] = useState<number | null>(null)

  // 1. Keep only the apps whose name or owner matches the search.
  const query = search.trim().toLowerCase()
  const visibleApps = apps.filter(
    (app) =>
      (app.name.toLowerCase().includes(query) ||
        app.owner.toLowerCase().includes(query)) &&
      (department === '' || app.department === department),
  )

  // 2. Put them in the chosen order.
  visibleApps.sort((a, b) => {
    const x = a[sortKey]
    const y = b[sortKey]
    const order =
      typeof x === 'number' && typeof y === 'number'
        ? x - y
        : String(x).localeCompare(String(y))
    return ascending ? order : -order
  })

  // 3. Find the app to show in the detail panel, if one is selected.
  const selected = visibleApps.find((app) => app.id === selectedId)

  function sortBy(key: SortKey) {
    if (key === sortKey) {
      setAscending(!ascending)
    } else {
      setSortKey(key)
      setAscending(true)
    }
  }

  return (
    <main>
      <h1>Business applications</h1>

      <div className="toolbar">
        <input
          type="search"
          aria-label="Search by name or owner"
          placeholder="Search by name or owner"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select
          aria-label="Department"
          value={department}
          onChange={(event) => setDepartment(event.target.value)}
        >
          <option value="">All departments</option>
          <option>Finance</option>
          <option>HR</option>
          <option>IT</option>
          <option>Analytics</option>
          <option>Facilities</option>
          <option>Legal</option>
          <option>Marketing</option>
          <option>Operations</option>
          <option>Procurement</option>
          <option>Sales</option>
          <option>Support</option>
        </select>
        <span role="status">
          Showing {visibleApps.length} of {apps.length}
        </span>
      </div>

      <div className="layout">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                {columns.map((column) => {
                  const active = column.key === sortKey
                  return (
                    <th
                      key={column.key}
                      className={column.numeric ? 'numeric' : undefined}
                      aria-sort={
                        active ? (ascending ? 'ascending' : 'descending') : undefined
                      }
                    >
                      <button onClick={() => sortBy(column.key)}>
                        {column.label}
                        <span className="arrow" aria-hidden="true">
                          {active ? (ascending ? '▲' : '▼') : ''}
                        </span>
                      </button>
                    </th>
                  )
                })}
              </tr>
            </thead>
            <tbody>
              {visibleApps.map((app) => (
                <tr
                  key={app.id}
                  className={app.id === selected?.id ? 'selected' : undefined}
                  onClick={() => setSelectedId(app.id)}
                >
                  <td>
                    <button className="name">{app.name}</button>
                  </td>
                  <td>{app.owner}</td>
                  <td className="numeric">{formatMoney(app.annualCost)}</td>
                  <td className="numeric">{formatNumber(app.monthlyUsers)}</td>
                  <td>{formatDate(app.lastUpdated)}</td>
                </tr>
              ))}
              {visibleApps.length === 0 && (
                <tr className="empty">
                  <td colSpan={columns.length}>No applications match your search.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <aside aria-label="Application details">
          {selected ? (
            <>
              <div className="panel-head">
                <h2>{selected.name}</h2>
                <button onClick={() => setSelectedId(null)}>Close</button>
              </div>
              <p>{selected.description}</p>
              <dl>
                <dt>Department</dt>
                <dd>{selected.department}</dd>
                <dt>Owner</dt>
                <dd>{selected.owner}</dd>
                <dt>Annual cost</dt>
                <dd>{formatMoney(selected.annualCost)}</dd>
                <dt>Monthly users</dt>
                <dd>{formatNumber(selected.monthlyUsers)}</dd>
                <dt>Cost per monthly user</dt>
                <dd>
                  {formatMoney(Math.round(selected.annualCost / selected.monthlyUsers))} a year
                </dd>
                <dt>Last updated</dt>
                <dd>{formatDate(selected.lastUpdated)}</dd>
              </dl>
            </>
          ) : (
            <p className="hint">Select an application to see its details.</p>
          )}
        </aside>
      </div>
    </main>
  )
}
