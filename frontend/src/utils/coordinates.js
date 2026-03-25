import { MapPin } from 'lucide-react';

// Indian city coordinates mapping
export const cityCoords = {
    'Mumbai': { lat: 19.0760, lng: 72.8777 },
    'Bandra': { lat: 19.0596, lng: 72.8295 },
    'Bangalore': { lat: 12.9716, lng: 77.5946 },
    'Koramangala': { lat: 12.9352, lng: 77.6245 },
    'Indiranagar': { lat: 12.9784, lng: 77.6408 },
    'Noida': { lat: 28.5355, lng: 77.3910 },
    'Gurugram': { lat: 28.4595, lng: 77.0266 },
    'Delhi': { lat: 28.6139, lng: 77.2090 },
    'Chattarpur': { lat: 28.5070, lng: 77.1744 },
    'Hyderabad': { lat: 17.3850, lng: 78.4867 },
    'Banjara Hills': { lat: 17.4156, lng: 78.4347 },
};

// Memory cache for geocoding to prevent duplicate API requests
const geocodeCache = {};
const delay = ms => new Promise(res => setTimeout(res, ms));

// Gets precise coordinates based on location string dynamically
export const getCoordinates = async (location) => {
    let lat = 19.0760, lng = 72.8777; // default Mumbai
    if (!location) return { lat, lng };

    // Return from cache if we already fetched this exact string
    if (geocodeCache[location]) {
        return geocodeCache[location];
    }

    try {
        // Respect Nominatim rate limit by waiting briefly
        await delay(500);

        const query = `${location}, India`;
        const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`, {
            headers: {
                'User-Agent': 'EstateSpace-App/1.0' // Good practice for Nominatim API
            }
        });

        if (response.ok) {
            const data = await response.json();
            if (data && data.length > 0) {
                const coords = {
                    lat: parseFloat(data[0].lat),
                    lng: parseFloat(data[0].lon)
                };
                geocodeCache[location] = coords;
                return coords;
            }
        }
    } catch (error) {
        console.error("Geocoding failed for", location, error);
    }

    // Fallback to hardcoded city centers if API fails or location is totally unfindable
    if (location.includes('Bandra')) { lat = 19.0596; lng = 72.8295; }
    else if (location.includes('Koramangala')) { lat = 12.9352; lng = 77.6245; }
    else if (location.includes('Indiranagar')) { lat = 12.9784; lng = 77.6408; }
    else if (location.includes('Noida') || location.includes('Sector 62')) { lat = 28.5355; lng = 77.3910; }
    else if (location.includes('Gurugram') || location.includes('DLF')) { lat = 28.4595; lng = 77.0266; }
    else if (location.includes('Chattarpur')) { lat = 28.5070; lng = 77.1744; }
    else if (location.includes('Delhi')) { lat = 28.6139; lng = 77.2090; }
    else if (location.includes('Bangalore')) { lat = 12.9716; lng = 77.5946; }
    else if (location.includes('Hyderabad') || location.includes('Banjara')) { lat = 17.4156; lng = 78.4347; }

    const fallbackCoords = { lat, lng };
    geocodeCache[location] = fallbackCoords;
    return fallbackCoords;
};

// Haversine formula to calculate distance between two lat/lng pairs in kilometers
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius of the earth in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in km
};
