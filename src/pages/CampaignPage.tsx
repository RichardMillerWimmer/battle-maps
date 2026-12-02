import { useEffect, useRef, useState } from 'react'

type UploadedMap = {
    id: string
    name: string
    size: string
    url: string
}

type Campaign = {
    id: string
    name: string
    maps: UploadedMap[]
}

function formatFileSize(bytes: number) {
    if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function CampaignsPage() {
    const fileInputRef = useRef<HTMLInputElement>(null)
    const mapUrlsRef = useRef<string[]>([])
    const [campaigns, setCampaigns] = useState<Campaign[]>([])
    const [activeCampaignId, setActiveCampaignId] = useState<string | null>(null)
    const [isCreating, setIsCreating] = useState(false)
    const [campaignName, setCampaignName] = useState('')

    useEffect(() => {
        return () => mapUrlsRef.current.forEach((url) => URL.revokeObjectURL(url))
    }, [])

    const createCampaign = (event: React.FormEvent) => {
        event.preventDefault()
        const name = campaignName.trim()
        if (!name) return

        const campaign: Campaign = {
            id: crypto.randomUUID(),
            name,
            maps: [],
        }
        setCampaigns((current) => [...current, campaign])
        setActiveCampaignId(campaign.id)
        setCampaignName('')
        setIsCreating(false)
    }

    const handleFiles = (files: FileList | null) => {
        if (!files || !activeCampaignId) return

        const uploadedMaps = Array.from(files).map((file) => {
            const url = URL.createObjectURL(file)
            mapUrlsRef.current.push(url)
            return {
                id: crypto.randomUUID(),
                name: file.name,
                size: formatFileSize(file.size),
                url,
            }
        })

        setCampaigns((current) => current.map((campaign) =>
            campaign.id === activeCampaignId
                ? { ...campaign, maps: [...campaign.maps, ...uploadedMaps] }
                : campaign,
        ))
        if (fileInputRef.current) fileInputRef.current.value = ''
    }

    const removeMap = (campaignId: string, mapId: string) => {
        setCampaigns((current) => current.map((campaign) => {
            if (campaign.id !== campaignId) return campaign
            const removed = campaign.maps.find((map) => map.id === mapId)
            if (removed) {
                URL.revokeObjectURL(removed.url)
                mapUrlsRef.current = mapUrlsRef.current.filter((url) => url !== removed.url)
            }
            return { ...campaign, maps: campaign.maps.filter((map) => map.id !== mapId) }
        }))
    }

    const activeCampaign = campaigns.find((campaign) => campaign.id === activeCampaignId)

    return (
        <section className="campaigns-page">
            <header className="page-header">
                <div>
                    <p className="eyebrow">Campaign collection</p>
                    <h1>Campaigns</h1>
                </div>
                <button className="primary-button" type="button" onClick={() => setIsCreating(true)}>
                    <span aria-hidden="true">＋</span>
                    New campaign
                </button>
            </header>

            {isCreating && (
                <form className="campaign-form" onSubmit={createCampaign}>
                    <label htmlFor="campaign-name">Campaign name</label>
                    <div>
                        <input
                            id="campaign-name"
                            autoFocus
                            value={campaignName}
                            onChange={(event) => setCampaignName(event.target.value)}
                            placeholder="e.g. Curse of Strahd"
                        />
                        <button className="primary-button" type="submit">Create</button>
                        <button className="secondary-button" type="button" onClick={() => setIsCreating(false)}>Cancel</button>
                    </div>
                </form>
            )}

            {campaigns.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-grid" aria-hidden="true">
                        <span /><span /><span /><span />
                    </div>
                    <div className="empty-icon">⌁</div>
                    <h2>No campaigns yet</h2>
                    <p>Create a campaign to organize and upload all of its maps in one place.</p>
                    <button className="secondary-button" type="button" onClick={() => setIsCreating(true)}>
                        Create a campaign
                    </button>
                </div>
            ) : (
                <div className="campaign-layout">
                    <aside className="campaign-list" aria-label="Campaigns">
                        {campaigns.map((campaign) => (
                            <button
                                key={campaign.id}
                                type="button"
                                className={campaign.id === activeCampaignId ? 'active' : ''}
                                onClick={() => setActiveCampaignId(campaign.id)}
                            >
                                <strong>{campaign.name}</strong>
                                <span>{campaign.maps.length} {campaign.maps.length === 1 ? 'map' : 'maps'}</span>
                            </button>
                        ))}
                    </aside>

                    <div className="campaign-maps">
                        {activeCampaign ? (
                            <>
                                <div className="campaign-title-row">
                                    <div>
                                        <p className="eyebrow">Active campaign</p>
                                        <h2>{activeCampaign.name}</h2>
                                    </div>
                                    <button className="secondary-button" type="button" onClick={() => fileInputRef.current?.click()}>
                                        ＋ Upload maps
                                    </button>
                                </div>

                                <input
                                    ref={fileInputRef}
                                    className="visually-hidden"
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    onChange={(event) => handleFiles(event.target.files)}
                                />

                                {activeCampaign.maps.length === 0 ? (
                                    <div className="campaign-empty">
                                        <div className="empty-icon">⌁</div>
                                        <h3>No maps in this campaign</h3>
                                        <p>Upload battlemats or dungeon maps for this adventure.</p>
                                    </div>
                                ) : (
                                    <div className="map-grid" aria-label="Campaign maps">
                                        {activeCampaign.maps.map((map) => (
                                            <article className="map-card" key={map.id}>
                                                <div className="map-preview"><img src={map.url} alt="" /></div>
                                                <div className="map-card-details">
                                                    <div><h2 title={map.name}>{map.name}</h2><p>{map.size}</p></div>
                                                    <button
                                                        className="remove-map"
                                                        type="button"
                                                        aria-label={`Remove ${map.name}`}
                                                        onClick={() => removeMap(activeCampaign.id, map.id)}
                                                    >×</button>
                                                </div>
                                            </article>
                                        ))}
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="campaign-empty"><p>Select a campaign to view its maps.</p></div>
                        )}
                    </div>
                </div>
            )}
        </section>
    )
}
