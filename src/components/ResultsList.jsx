
const ResultsList = ({ results }) => {
    if (!results || results.length === 0) return null;

    return (
        <div className="fade-in" style={{ marginTop: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--color-primary)' }}>Top Places for You</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {results.map((place, index) => (
                    <div key={place.id} style={{
                        background: 'white',
                        padding: '1rem',
                        borderRadius: 'var(--radius-md)',
                        boxShadow: 'var(--shadow-sm)',
                        borderLeft: `6px solid ${place.color || 'var(--color-secondary)'}`,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <div>
                            <div style={{ fontWeight: 600, fontSize: '1.1rem', color: place.color }}>
                                {index + 1}. {place.name}
                            </div>
                            <div style={{ fontSize: '0.9rem', color: '#555', margin: '0.2rem 0' }}>
                                📍 {place.address}
                            </div>
                            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginTop: '0.3rem' }}>
                                Average Distance: <strong>{place.avgDist.toFixed(2)} km</strong>
                            </div>
                            <div style={{ fontSize: '0.8rem', color: '#b2bec3', marginTop: '0.2rem' }}>
                                {place.distances.map((d, i) => `Friend ${i + 1}: ${d.toFixed(1)}km`).join(' • ')}
                            </div>
                        </div>
                        {index === 0 && <span style={{
                            background: 'var(--color-secondary)',
                            color: '#006266',
                            padding: '0.2rem 0.6rem',
                            borderRadius: '10px',
                            fontSize: '0.75rem',
                            fontWeight: 'bold'
                        }}>BEST</span>}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ResultsList;
