
const Header = () => {
    return (
        <header style={{
            padding: '2rem 1rem',
            textAlign: 'center',
            background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-hover) 100%)',
            color: 'white',
            borderBottomLeftRadius: 'var(--radius-lg)',
            borderBottomRightRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-md)'
        }}>
            <h1 style={{ fontSize: '1.8rem', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <span>Help Mari Find Her Way</span>
            </h1>
            <p style={{ marginTop: '0.5rem', opacity: 0.9 }}>
                Find the perfect meeting spot for everyone.
            </p>
        </header>
    );
};

export default Header;
