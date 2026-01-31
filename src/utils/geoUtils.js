export const toRad = (value) => (value * Math.PI) / 180;

export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Radius of the earth in km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return d;
};

export const calculateCenter = (coords) => {
  if (!coords || coords.length === 0) return null;

  let x = 0;
  let y = 0;
  let z = 0;

  for (const coord of coords) {
    const lat = toRad(coord.lat);
    const lon = toRad(coord.lon);

    x += Math.cos(lat) * Math.cos(lon);
    y += Math.cos(lat) * Math.sin(lon);
    z += Math.sin(lat);
  }

  const total = coords.length;
  x = x / total;
  y = y / total;
  z = z / total;

  const centralLon = Math.atan2(y, x);
  const centralSquareRoot = Math.sqrt(x * x + y * y);
  const centralLat = Math.atan2(z, centralSquareRoot);

  return {
    lat: (centralLat * 180) / Math.PI,
    lon: (centralLon * 180) / Math.PI
  };
};

// Simple average for quick approximation (good enough for short distances)
export const calculateSimpleCenter = (coords) => {
    if (!coords || coords.length === 0) return null;
    const sum = coords.reduce((acc, curr) => ({
        lat: acc.lat + curr.lat,
        lon: acc.lon + curr.lon
    }), { lat: 0, lon: 0 });
    return {
        lat: sum.lat / coords.length,
        lon: sum.lon / coords.length
    }
}
