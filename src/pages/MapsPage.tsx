import { useRef } from 'react'

export function MapsPage() {
    const fileInputRef = useRef<HTMLInputElement>(null)

    return (
        <section className="maps-page">
            <header className="page-header">
                <div>
                    <p className="eyebrow">Campaign collection</p>
                    <h1>Your maps</h1>
                </div>
                <button className="primary-button" type="button" onClick={() => fileInputRef.current?.click()}>
                    <span aria-hidden="true">＋</span>
                    New map
                </button>
                <input ref={fileInputRef} className="visually-hidden" type="file" accept="image/*" />
            </header>

            <div className="empty-state">
                <div className="empty-grid" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <span />
                </div>
                <div className="empty-icon">⌁</div>
                <h2>No maps yet</h2>
                <p>Upload a battlemat or dungeon map to begin revealing areas as you play.</p>
                <button className="secondary-button" type="button" onClick={() => fileInputRef.current?.click()}>
                    Upload a map
                </button>
            </div>
        </section>
    )
}
