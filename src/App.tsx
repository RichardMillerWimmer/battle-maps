import { Navigate, NavLink, Route, Routes } from 'react-router-dom'
import { CampaignsPage } from './pages/CampaignPage'
import { HomePage } from './pages/HomePage'

function App() {
    return (
        <div className="app-shell">
            <aside className="sidebar">
                <div className="brand" aria-label="Battle Maps">
                    <span className="brand-mark">BM</span>
                    <span>Battle Maps</span>
                </div>
                <nav className="nav-list" aria-label="Main navigation">
                    <NavLink to="/" end>
                        <span className="nav-icon">⌂</span>
                        Home
                    </NavLink>
                    <NavLink to="/campaigns">
                        <span className="nav-icon">◈</span>
                        Campaigns
                    </NavLink>
                </nav>
                <button className="profile" type="button" aria-label="Open profile">
                    <span className="avatar">RM</span>
                    <span>
                        <strong>Dungeon Master</strong>
                        <small>Local workspace</small>
                    </span>
                </button>
            </aside>

            <main className="main-content">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/campaigns" element={<CampaignsPage />} />
                    <Route path="/maps" element={<Navigate to="/campaigns" replace />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </main>
        </div>
    )
}

export default App
