import { useState } from 'react';

export const usePlaces = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const searchPlaces = async (lat, lon, queryType = "restaurant", radius = 3000) => {
        setIsLoading(true);
        setError(null);
        try {
            // Mapping common user terms to OSM tags
            let amenityTag = queryType.toLowerCase();
            if (amenityTag === "mcdonald's" || amenityTag === "mcdonalds") amenityTag = "fast_food";
            if (amenityTag === "outback") amenityTag = "restaurant";
            if (amenityTag === "park") amenityTag = "park"; // leisure=park
            
            // Constructing Overpass query
            // We search for nodes with amenity = queryType OR name ~ queryType around the center
            // Note: simple mapping, can be improved
            
            let query = `
                [out:json][timeout:25];
                (
                  node(around:${radius},${lat},${lon})["amenity"="${amenityTag}"];
                  way(around:${radius},${lat},${lon})["amenity"="${amenityTag}"];
                  node(around:${radius},${lat},${lon})["name"~"${queryType}",i];
                );
                out body;
                >;
                out skel qt;
            `;

            // If query is specifically strict like "McDonald's", we rely more on name search if amenity is generic
            if(queryType.toLowerCase().includes("mcdonald")) {
                 query = `
                [out:json][timeout:25];
                (
                  node(around:${radius},${lat},${lon})["name"~"McDonald",i];
                );
                out body;
                >;
                out skel qt;
            `;
            }

            const response = await fetch('https://overpass-api.de/api/interpreter', {
                method: 'POST',
                body: query
            });

            if (!response.ok) {
                 throw new Error('Failed to fetch places');
            }

            const data = await response.json();
            
            // Filter and map results
            const places = data.elements.filter(el => el.type === 'node' && (el.tags.name || el.tags.amenity)).map(el => {
                const street = el.tags['addr:street'] || '';
                const number = el.tags['addr:housenumber'] || '';
                const city = el.tags['addr:city'] || '';
                let address = [street, number, city].filter(Boolean).join(', ');
                
                if (!address) {
                   // Fallback if no specific address tags
                   if(el.tags['addr:full']) address = el.tags['addr:full'];
                }

                return {
                    id: el.id,
                    name: el.tags.name || `Unnamed ${el.tags.amenity}`,
                    lat: el.lat,
                    lon: el.lon,
                    tags: el.tags,
                    address: address || 'Address not available'
                };
            });

            // Deduplicate by name if needed, or take top 20
            return places.slice(0, 50);

        } catch (err) {
            console.error(err);
            setError(err.message);
            return [];
        } finally {
            setIsLoading(false);
        }
    };

    return { searchPlaces, isLoading, error };
};
