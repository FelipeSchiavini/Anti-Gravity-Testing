import { useState } from 'react';

export const useGeocode = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const geocodeAddress = async (address) => {
        setIsLoading(true);
        setError(null);
        try {
            // Using OSM Nominatim - Please respect Usage Policy
            const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`, {
                headers: {
                    'User-Agent': 'HelpMariFindHerWay/1.0 (contact@example.com)'
                }
            });
            const data = await response.json();
            if (data && data.length > 0) {
                return {
                    lat: parseFloat(data[0].lat),
                    lon: parseFloat(data[0].lon),
                    display_name: data[0].display_name
                };
            } else {
                throw new Error('Address not found');
            }
        } catch (err) {
            setError(err.message);
            return null;
        } finally {
            setIsLoading(false);
        }
    };

    return { geocodeAddress, isLoading, error };
};
