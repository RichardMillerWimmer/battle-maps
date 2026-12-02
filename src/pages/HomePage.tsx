import { Link } from 'react-router-dom'

export function HomePage() {
    return (
        <section className="home-page">
            <header className="home-hero">
                <div>
                    <p className="eyebrow">Battle Maps</p>
                    <h1>Prepare for your next adventure</h1>
                    <p>Organize every campaign, map, and encounter from one dungeon-master workspace.</p>
                </div>
                <Link className="primary-button home-primary" to="/campaigns">
                    View campaigns
                </Link>
            </header>

            <div className="home-content">
                <section className="quick-start" aria-labelledby="quick-start-title">
                    <p className="eyebrow">Workspace</p>
                    <h2 id="quick-start-title">Quick start</h2>
                    <div className="quick-start-grid">
                        <Link className="quick-start-card" to="/campaigns">
                            <span className="quick-start-icon">⌁</span>
                            <div>
                                <strong>Manage campaigns</strong>
                                <small>Create campaigns and keep their maps together.</small>
                            </div>
                            <span aria-hidden="true">→</span>
                        </Link>
                        <Link className="quick-start-card" to="/campaigns">
                            <span className="quick-start-icon">＋</span>
                            <div>
                                <strong>Upload a map</strong>
                                <small>Add battle maps and dungeon maps to an adventure.</small>
                            </div>
                            <span aria-hidden="true">→</span>
                        </Link>
                    </div>
                </section>

                <aside className="ad-column" aria-label="Sponsored content">
                    <div className="ad-slot ad-slot-featured">
                        <span>Advertisement</span>
                        <strong>Your adventuring company</strong>
                        <p>Premium placement for campaigns, supplements, or tools.</p>
                    </div>
                    <div className="ad-slot">
                        <span>Advertisement</span>
                        <strong>Featured sponsor</strong>
                    </div>
                </aside>
            </div>
        </section>
    )
}
