
const PlaceTypeSelector = ({ placeType, setPlaceType }) => {
    const options = ["McDonald's", "Outback", "Starbucks", "Pizza", "Park", "Cinema", "Bar"];

    return (
        <div style={{ marginTop: '1rem' }} className="fade-in">
            <label style={{
                display: 'block',
                marginBottom: '0.5rem',
                fontWeight: 600,
                color: 'var(--color-text-muted)',
                fontSize: '0.9rem'
            }}>
                Where do you want to meet?
            </label>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {options.map(opt => (
                    <button
                        key={opt}
                        onClick={() => setPlaceType(opt)}
                        style={{
                            padding: '0.5rem 1rem',
                            borderRadius: '20px',
                            background: placeType === opt ? 'var(--color-primary)' : 'white',
                            color: placeType === opt ? 'white' : 'var(--color-text-main)',
                            border: '1px solid var(--color-border)',
                            fontSize: '0.9rem',
                            transition: 'all 0.2s ease'
                        }}
                    >
                        {opt}
                    </button>
                ))}
            </div>
            <input
                type="text"
                placeholder="Or type something else..."
                value={placeType}
                onChange={(e) => setPlaceType(e.target.value)}
                style={{
                    width: '100%',
                    marginTop: '0.8rem',
                    padding: '0.8rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--color-border)'
                }}
            />
        </div>
    )
}

export default PlaceTypeSelector;
