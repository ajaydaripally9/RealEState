import React from 'react';
import { MapPin, Bed, Bath, Move, CheckCircle, Heart } from 'lucide-react';

const formatINR = (price, purpose) => {
    if (purpose === 'Rent') return `₹${price.toLocaleString('en-IN')}/mo`;
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(1)} Cr`;
    if (price >= 100000) return `₹${(price / 100000).toFixed(1)} Lakh`;
    return `₹${price.toLocaleString('en-IN')}`;
};

const PropertyCard = ({ property, isFavorite, onToggleFavorite, onClick }) => {
    return (
        <div className="property-card" onClick={onClick}>
            <div className="card-image-wrapper">
                <span className="badge">{property.purpose}</span>
                {property.isVerified && (
                    <span className="badge badge-verified" style={{ left: 'auto', right: '1rem', background: 'rgba(16, 185, 129, 0.9)', color: 'white' }}>
                        <CheckCircle size={14} /> Verified
                    </span>
                )}
                <img src={property.imageUrl} alt={property.title} className="card-image" />
                
                <button
                    className="property-favorite"
                    style={{ 
                        position: 'absolute', 
                        bottom: '1rem', 
                        right: '1rem', 
                        background: 'rgba(255, 255, 255, 0.9)', 
                        border: 'none', 
                        padding: '0.6rem', 
                        borderRadius: '50%', 
                        cursor: 'pointer', 
                        boxShadow: 'var(--shadow-md)', 
                        zIndex: 10,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: isFavorite ? '#ef4444' : '#64748b',
                        transition: 'all 0.2s ease'
                    }}
                    onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(property.id);
                    }}
                >
                    <Heart size={20} fill={isFavorite ? '#ef4444' : 'none'} />
                </button>
            </div>
            
            <div className="card-content">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div className="card-price">{formatINR(property.price, property.purpose)}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                        {property.pricePerSqft ? `₹${property.pricePerSqft}/sq.ft` : ''}
                    </div>
                </div>
                
                <h3 className="card-title">{property.title}</h3>
                <div className="card-location">
                    <MapPin size={14} /> {property.locality}, {property.city}
                </div>
                
                <div className="card-features">
                    <div className="feature-item">
                        <Bed size={16} /> <span>{property.bedrooms} BHK</span>
                    </div>
                    <div className="feature-item">
                        <Bath size={16} /> <span>{property.bathrooms} Bath</span>
                    </div>
                    <div className="feature-item">
                        <Move size={16} /> <span>{property.area} sq.ft</span>
                    </div>
                </div>
                
                <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {property.amenities && property.amenities.slice(0, 2).map((amenity, idx) => (
                        <span key={idx} style={{ fontSize: '0.7rem', background: '#f1f5f9', padding: '0.2rem 0.5rem', borderRadius: '4px', color: '#475569' }}>
                            {amenity}
                        </span>
                    ))}
                    {property.amenities && property.amenities.length > 2 && (
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>+{property.amenities.length - 2} more</span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PropertyCard;
