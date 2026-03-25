import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { MapPin, Filter, Search, Grid, Map as MapIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { GoogleMap, useJsApiLoader, MarkerF, InfoWindowF, MarkerClustererF } from '@react-google-maps/api';
import PropertyCard from '../components/PropertyCard';

const mapContainerStyle = {
    height: '100%',
    width: '100%'
};

const Properties = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [viewMode, setViewMode] = useState('list-map'); // 'list-only', 'map-only', 'list-map'

    const queryParams = new URLSearchParams(location.search);
    const initialPurpose = queryParams.get('purpose') === 'rent' ? 'Rent' : 'All';

    const [filters, setFilters] = useState({
        city: '',
        locality: '',
        minPrice: '',
        maxPrice: '',
        type: 'All',
        purpose: initialPurpose,
        bedrooms: '',
        status: ''
    });

    const [user, setUser] = useState(null);
    const [favorites, setFavorites] = useState([]);

    // Map state
    const defaultCenter = useMemo(() => ({ lat: 19.0760, lng: 72.8777 }), []); // Mumbai
    const [mapCenter, setMapCenter] = useState(defaultCenter);
    const [mapRef, setMapRef] = useState(null);
    const [selectedProperty, setSelectedProperty] = useState(null);

    const { isLoaded } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: "" // Add your key here or leave empty for development
    });

    const fetchProperties = useCallback(async (pageNum = 0) => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (filters.city) params.append('city', filters.city);
            if (filters.locality) params.append('locality', filters.locality);
            if (filters.minPrice) params.append('minPrice', filters.minPrice);
            if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
            if (filters.type !== 'All') params.append('type', filters.type);
            if (filters.purpose !== 'All') params.append('purpose', filters.purpose);
            if (filters.bedrooms) params.append('bedrooms', filters.bedrooms);
            if (filters.status) params.append('status', filters.status);
            
            params.append('page', pageNum);
            params.append('size', 10);
            params.append('sort', 'id,desc');

            const response = await fetch(`http://localhost:8081/api/properties?${params.toString()}`);
            const data = await response.json();
            
            setProperties(data.content || []);
            setTotalPages(data.totalPages || 0);
            setPage(data.number || 0);

            // Update map center to the first property if found
            if (data.content && data.content.length > 0 && data.content[0].latitude) {
                setMapCenter({ lat: data.content[0].latitude, lng: data.content[0].longitude });
            }
        } catch (error) {
            console.error("Failed to fetch properties:", error);
        } finally {
            setLoading(false);
        }
    }, [filters]);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
            // Fetch favorites if endpoint exists
        }
        fetchProperties(0);
    }, [fetchProperties]);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchProperties(0);
    };

    const toggleFavorite = (propertyId) => {
        if (!user) {
            alert("Please login to save favorites");
            return;
        }
        setFavorites(prev => prev.includes(propertyId) ? prev.filter(id => id !== propertyId) : [...prev, propertyId]);
        // Call backend to persist
    };

    return (
        <div className="properties-layout animate-fade-in" style={{ display: 'flex', height: 'calc(100vh - 80px)', overflow: 'hidden' }}>
            {/* Left Column: Filters & List */}
            <div className={`properties-list-container ${viewMode === 'map-only' ? 'hide-mobile' : ''}`} 
                 style={{ flex: viewMode === 'map-only' ? 0 : (viewMode === 'list-only' ? 1 : 0.6), padding: '1.5rem', overflowY: 'auto', background: '#f8fafc' }}>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Search Results</h1>
                    <div className="view-toggle" style={{ display: 'flex', background: 'white', padding: '4px', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                        <button onClick={() => setViewMode('list-only')} style={{ border: 'none', background: viewMode === 'list-only' ? 'var(--primary)' : 'transparent', color: viewMode === 'list-only' ? 'white' : 'var(--text-muted)', padding: '8px', borderRadius: '8px', cursor: 'pointer', transition: '0.2s' }}>
                            <Grid size={18} />
                        </button>
                        <button onClick={() => setViewMode('list-map')} style={{ border: 'none', background: viewMode === 'list-map' ? 'var(--primary)' : 'transparent', color: viewMode === 'list-map' ? 'white' : 'var(--text-muted)', padding: '8px', borderRadius: '8px', cursor: 'pointer', transition: '0.2s' }}>
                            <div style={{ display: 'flex', gap: '4px' }}><Grid size={14}/><MapIcon size={14}/></div>
                        </button>
                    </div>
                </div>

                {/* Advanced Search Bar */}
                <form onSubmit={handleSearch} style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', boxShadow: 'var(--shadow-md)', marginBottom: '2rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
                        <div className="form-group">
                            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#64748b', marginBottom: '0.5rem' }}>CITY</label>
                            <input type="text" placeholder="e.g. Mumbai" value={filters.city} onChange={(e) => setFilters({...filters, city: e.target.value})} style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #e2e8f0', outline: 'none' }} />
                        </div>
                        <div className="form-group">
                            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#64748b', marginBottom: '0.5rem' }}>PROPERTY TYPE</label>
                            <select value={filters.type} onChange={(e) => setFilters({...filters, type: e.target.value})} style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #e2e8f0', outline: 'none' }}>
                                <option value="All">All Types</option>
                                <option value="Apartment">Apartment</option>
                                <option value="Villa">Villa</option>
                                <option value="House">House</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#64748b', marginBottom: '0.5rem' }}>BUDGET</label>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <input type="number" placeholder="Min" value={filters.minPrice} onChange={(e) => setFilters({...filters, minPrice: e.target.value})} style={{ width: '50%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #e2e8f0', outline: 'none' }} />
                                <input type="number" placeholder="Max" value={filters.maxPrice} onChange={(e) => setFilters({...filters, maxPrice: e.target.value})} style={{ width: '50%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #e2e8f0', outline: 'none' }} />
                            </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                                <Search size={20} /> Search
                            </button>
                        </div>
                    </div>
                </form>

                {/* Properties Grid */}
                {loading ? (
                    <div className="loader-container" style={{ textAlign: 'center', padding: '3rem' }}>
                        <div className="spinner">Searching properties...</div>
                    </div>
                ) : (
                    <>
                        <div style={{ display: 'grid', gridTemplateColumns: viewMode === 'list-only' ? 'repeat(auto-fill, minmax(300px, 1fr))' : '1fr', gap: '1.5rem' }}>
                            {properties.map(p => (
                                <PropertyCard 
                                    key={p.id} 
                                    property={p} 
                                    isFavorite={favorites.includes(p.id)}
                                    onToggleFavorite={toggleFavorite}
                                    onClick={() => navigate(`/properties/${p.id}`)}
                                />
                            ))}
                        </div>
                        
                        {/* Pagination */}
                        <div className="pagination" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginTop: '2.5rem', paddingBottom: '2rem' }}>
                            <button disabled={page === 0} onClick={() => fetchProperties(page - 1)} style={{ padding: '8px', borderRadius: '8px', border: '1px solid #e2e8f0', background: 'white', cursor: page === 0 ? 'not-allowed' : 'pointer' }}>
                                <ChevronLeft size={20} />
                            </button>
                            <span style={{ fontWeight: 600 }}>Page {page + 1} of {totalPages}</span>
                            <button disabled={page + 1 >= totalPages} onClick={() => fetchProperties(page + 1)} style={{ padding: '8px', borderRadius: '8px', border: '1px solid #e2e8f0', background: 'white', cursor: page + 1 >= totalPages ? 'not-allowed' : 'pointer' }}>
                                <ChevronRight size={20} />
                            </button>
                        </div>
                    </>
                )}
            </div>

            {/* Right Column: Map */}
            {viewMode !== 'list-only' && (
                <div className="properties-map-container" style={{ flex: viewMode === 'map-only' ? 1 : 0.4, height: '100%', position: 'relative' }}>
                    {!isLoaded ? (
                        <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f1f5f9' }}>
                            Loading Maps...
                        </div>
                    ) : (
                        <GoogleMap
                            mapContainerStyle={mapContainerStyle}
                            center={mapCenter}
                            zoom={12}
                            onLoad={map => setMapRef(map)}
                            options={{
                                mapTypeControl: false,
                                streetViewControl: false,
                                zoomControl: true,
                                fullscreenControl: false
                            }}
                        >
                            <MarkerClustererF>
                                {(clusterer) => (
                                    <>
                                        {properties.map(p => p.latitude && p.longitude && (
                                            <MarkerF
                                                key={p.id}
                                                position={{ lat: p.latitude, lng: p.longitude }}
                                                clusterer={clusterer}
                                                onClick={() => setSelectedProperty(p)}
                                                icon={{
                                                    url: `data:image/svg+xml;base64,${btoa('<svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="%234f46e5" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 1.6-16Z"/><circle cx="12" cy="10" r="3" fill="white"/></svg>')}`,
                                                    scaledSize: new window.google.maps.Size(40, 40)
                                                }}
                                            />
                                        ))}
                                    </>
                                )}
                            </MarkerClustererF>

                            {selectedProperty && (
                                <InfoWindowF
                                    position={{ lat: selectedProperty.latitude, lng: selectedProperty.longitude }}
                                    onCloseClick={() => setSelectedProperty(null)}
                                >
                                    <div className="map-infowindow" style={{ width: '200px', cursor: 'pointer' }} onClick={() => navigate(`/properties/${selectedProperty.id}`)}>
                                        <img src={selectedProperty.imageUrl} alt={selectedProperty.title} style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '8px' }} />
                                        <h4 style={{ margin: '8px 0 4px', fontSize: '0.9rem' }}>{selectedProperty.title}</h4>
                                        <p style={{ color: 'var(--primary)', fontWeight: 700, margin: 0 }}>₹{selectedProperty.price.toLocaleString('en-IN')}</p>
                                    </div>
                                </InfoWindowF>
                            )}
                        </GoogleMap>
                    )}
                </div>
            )}
        </div>
    );
};

export default Properties;
