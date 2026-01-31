
const AddressForm = ({ addresses, setAddresses, colors }) => {

    const handleAdd = () => {
        setAddresses([...addresses, '']);
    };

    const handleRemove = (index) => {
        if (addresses.length <= 2) return; // Minimum 2 addresses
        const newAddresses = addresses.filter((_, i) => i !== index);
        setAddresses(newAddresses);
    };

    const handleChange = (index, value) => {
        const newAddresses = [...addresses];
        newAddresses[index] = value;
        setAddresses(newAddresses);
    };

    return (
        <div className="fade-in" style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            marginTop: '1.5rem'
        }}>
            {addresses.map((addr, index) => (
                <div key={index} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <div style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        backgroundColor: colors && colors[index % colors.length] ? colors[index % colors.length] : '#ccc',
                        border: '2px solid white',
                        boxShadow: '0 0 0 1px var(--color-border)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: '0.7rem',
                        fontWeight: 'bold',
                        flexShrink: 0
                    }}>
                        {index + 1}
                    </div>
                    <input
                        type="text"
                        placeholder={`Friend #${index + 1}'s Address (e.g. Times Square)`}
                        value={addr}
                        onChange={(e) => handleChange(index, e.target.value)}
                        style={{
                            flex: 1,
                            padding: '0.8rem',
                            borderRadius: 'var(--radius-sm)',
                            border: '1px solid var(--color-border)',
                            outlineColor: 'var(--color-primary)'
                        }}
                    />
                    {addresses.length > 2 && (
                        <button onClick={() => handleRemove(index)} style={{
                            padding: '0 1rem',
                            background: '#ff7675',
                            color: 'white',
                            borderRadius: 'var(--radius-sm)',
                            fontWeight: 'bold'
                        }}>×</button>
                    )}
                </div>
            ))}

            <button onClick={handleAdd} style={{
                alignSelf: 'flex-start',
                background: 'none',
                color: 'var(--color-primary)',
                fontWeight: 600,
                padding: '0.5rem 0',
                fontSize: '0.9rem'
            }}>
                + Add another friend
            </button>
        </div>
    );
};

export default AddressForm;
