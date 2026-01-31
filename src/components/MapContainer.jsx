import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect } from 'react';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';

// Utility for colored icons
const createColoredIcon = (color) => {
    return L.divIcon({
        className: 'custom-icon',
        html: `<div style="
        background-color: ${color};
        width: 30px;
        height: 30px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        border: 2px solid white;
        box-shadow: 0 2px 5px rgba(0,0,0,0.3);
        display: flex; 
        align-items: center; 
        justify-content: center;
    ">
        <div style="
            width: 10px; 
            height: 10px; 
            background: rgba(255,255,255,0.8); 
            border-radius: 50%;
            transform: rotate(45deg);
        "></div>
    </div>`,
        iconSize: [30, 42],
        iconAnchor: [15, 42],
        popupAnchor: [0, -40]
    });
};

const createResultIcon = (color) => {
    return L.divIcon({
        className: 'result-icon',
        html: `<div style="
            background-color: ${color};
            width: 24px;
            height: 24px;
            border-radius: 50%;
            border: 2px solid white;
            box-shadow: 0 2px 5px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            color: white;
            font-size: 14px;
        ">★</div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
    });
};

const ChangeView = ({ markers }) => {
    const map = useMap();
    useEffect(() => {
        if (markers.length > 0) {
            const group = new L.LatLngBounds(markers.map(m => [m.lat, m.lon]));
            map.fitBounds(group, { padding: [50, 50] });
        }
    }, [markers, map]);
    return null;
}

const SimpleMap = ({ origins, results, center, colors }) => {
    const allMarkers = [
        ...origins.map((o, i) => ({ ...o, type: 'origin', title: `Friend ${i + 1}`, color: colors && colors[i % colors.length] })),
        ...(results || []).map((r, i) => ({ ...r, type: 'result', title: r.name }))
    ];

    if (!center) return null;

    return (
        <div style={{ height: '400px', width: '100%', borderRadius: 'var(--radius-md)', overflow: 'hidden', marginTop: '2rem', boxShadow: 'var(--shadow-md)' }} className="fade-in">
            <MapContainer center={[center.lat, center.lon]} zoom={13} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <ChangeView markers={allMarkers} />
                {origins.map((origin, idx) => (
                    <Marker
                        key={`origin-${idx}`}
                        position={[origin.lat, origin.lon]}
                        icon={createColoredIcon(colors ? colors[idx % colors.length] : '#FF7E5F')}
                    >
                        <Popup>Friend {idx + 1}<br />{origin.address}</Popup>
                    </Marker>
                ))}

                {results && results.map((place, idx) => (
                    <Marker key={`place-${place.id}`} position={[place.lat, place.lon]} icon={createResultIcon(place.color)}>
                        <Popup>
                            <strong style={{ color: place.color }}>{place.name}</strong><br />
                            {place.address}<br />
                            Avg Dist: {place.avgDist.toFixed(2)}km
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
};

export default SimpleMap;
