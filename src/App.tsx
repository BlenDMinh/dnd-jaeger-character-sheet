import { useState } from 'react'
import CharacterSheet from './pages/CharacterSheet'
import Background from './pages/Background'

type Page = 'character' | 'background'

const PAGES: { id: Page; label: string }[] = [
  { id: 'character', label: 'Character Sheet' },
  { id: 'background', label: 'Background'     },
]

export default function App() {
  const [page, setPage] = useState<Page>('character')

  return (
    <div className="app-layout">

      <aside className="app-sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-brand-title">Jaeger</div>
          <div className="sidebar-brand-sub">Character Sheet</div>
        </div>

        <div className="sidebar-divider" />

        <nav className="sidebar-nav">
          {PAGES.map(p => (
            <button
              key={p.id}
              className={`sidebar-btn${page === p.id ? ' active' : ''}`}
              onClick={() => setPage(p.id)}
            >
              {p.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="app-main">
        {page === 'character' ? <CharacterSheet /> : <Background />}
      </main>

    </div>
  )
}
