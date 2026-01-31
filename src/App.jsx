import { useEffect, useState } from 'react';
import AddressForm from './components/AddressForm';
import Header from './components/Header';
import SimpleMap from './components/MapContainer';
import PlaceTypeSelector from './components/PlaceTypeSelector';
import ResultsList from './components/ResultsList';
import { useGeocode } from './hooks/useGeocode';
import { usePlaces } from './hooks/usePlaces';
import { calculateCenter, calculateDistance } from './utils/geoUtils';

const FRIEND_COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEEAD'];
const RESULT_COLORS = ['#6c5ce7', '#fd79a8', '#e17055', '#00b894', '#0984e3', '#d63031', '#e84393', '#fdcb6e', '#00cec9', '#b2bec3'];

function App() {
  const [addresses, setAddresses] = useState(() => {
    const saved = localStorage.getItem('halfway_addresses');
    try {
      return saved ? JSON.parse(saved) : ['', ''];
    } catch (e) {
      return ['', ''];
    }
  });

  const [placeType, setPlaceType] = useState('McDonald\'s');

  useEffect(() => {
    localStorage.setItem('halfway_addresses', JSON.stringify(addresses));
  }, [addresses]);

  const [origins, setOrigins] = useState([]); // [{lat, lon, address}]
  const [results, setResults] = useState([]);
  const [center, setCenter] = useState(null);

  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState(null);

  const { geocodeAddress } = useGeocode();
  const { searchPlaces } = usePlaces();

  const handleSearch = async () => {
    // Basic validation
    if (addresses.some(a => !a.trim())) {
      setSearchError("Please fill in all address fields.");
      return;
    }

    setIsSearching(true);
    setSearchError(null);
    setResults([]);
    setOrigins([]);

    try {
      // 1. Geocode all addresses
      const geocodedOrigins = [];
      for (const addr of addresses) {
        const result = await geocodeAddress(addr);
        if (!result) {
          throw new Error(`Could not find location for: "${addr}"`);
        }
        geocodedOrigins.push({ ...result, address: addr });
      }
      setOrigins(geocodedOrigins);

      // 2. Calculate Center
      const centerPoint = calculateCenter(geocodedOrigins);
      setCenter(centerPoint);

      // 3. Search Places around center with expanding radius
      let foundPlaces = [];
      const radii = [3000, 10000, 30000, 50000]; // 3km, 10km, 30km, 50km

      for (const r of radii) {
        console.log(`Searching within ${r}m...`);
        // Pass radius to searchPlaces
        foundPlaces = await searchPlaces(centerPoint.lat, centerPoint.lon, placeType, r);
        if (foundPlaces && foundPlaces.length > 0) {
          break;
        }
      }

      if (!foundPlaces || foundPlaces.length === 0) {
        throw new Error(`No ${placeType} found near the center point (checked up to 50km).`);
      }

      // 4. Calculate Distances and Rank
      const rankedPlaces = foundPlaces.map(place => {
        const distances = geocodedOrigins.map(origin =>
          calculateDistance(origin.lat, origin.lon, place.lat, place.lon)
        );
        const avgDist = distances.reduce((a, b) => a + b, 0) / distances.length;
        // Max distance could be another metric
        return { ...place, distances, avgDist };
      });

      // Sort by lowest average distance
      rankedPlaces.sort((a, b) => a.avgDist - b.avgDist);

      // Assign colors to top 10 results
      const finalResults = rankedPlaces.slice(0, 10).map((place, index) => ({
        ...place,
        color: RESULT_COLORS[index % RESULT_COLORS.length]
      }));

      setResults(finalResults);

    } catch (err) {
      setSearchError(err.message);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', background: 'white', minHeight: '100vh', boxShadow: '0 0 20px rgba(0,0,0,0.05)' }}>
      <Header />

      <main style={{ padding: '1.5rem' }}>
        <p style={{ textAlign: 'center', marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
          Enter your locations below and we'll find the best halfway point!
        </p>

        <AddressForm addresses={addresses} setAddresses={setAddresses} colors={FRIEND_COLORS} />

        <PlaceTypeSelector placeType={placeType} setPlaceType={setPlaceType} />

        {searchError && (
          <div style={{
            marginTop: '1rem',
            padding: '1rem',
            background: '#ff7675',
            color: 'white',
            borderRadius: 'var(--radius-sm)'
          }}>
            {searchError}
          </div>
        )}

        <button
          onClick={handleSearch}
          disabled={isSearching}
          style={{
            width: '100%',
            marginTop: '2rem',
            padding: '1rem',
            background: isSearching ? '#b2bec3' : 'var(--color-primary)',
            color: 'white',
            fontSize: '1.1rem',
            fontWeight: 'bold',
            borderRadius: 'var(--radius-md)',
            boxShadow: isSearching ? 'none' : 'var(--shadow-lg)',
            transform: isSearching ? 'none' : 'translateY(-2px)',
            transition: 'all 0.2s'
          }}
        >
          {isSearching ? 'Finding the best spot...' : '✨ Find Best Place'}
        </button>

        {origins.length > 0 && <SimpleMap origins={origins} results={results} center={center} colors={FRIEND_COLORS} />}

        <ResultsList results={results} />

      </main>

      <footer style={{ textAlign: 'center', padding: '2rem', color: '#b2bec3', fontSize: '0.8rem' }}>
        Made with ❤️ for Mari
      </footer>
    </div>
  );
}

export default App;
