import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Bed, Bath, Square, ArrowLeft, Mail, Calendar, Eye, CheckCircle, Compass, Layers, Car, Inbox, Send, Info } from 'lucide-react';
import { GoogleMap, useJsApiLoader, MarkerF, InfoWindowF, CircleF } from '@react-google-maps/api';
import { useState, useEffect } from 'react';

const mapContainerStyle = {
    height: '100%',
    width: '100%'
};

const formatINR = (price, purpose) => {
    if (purpose === 'Rent') return `₹${price.toLocaleString('en-IN')}/mo`;
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(1)} Cr`;
    if (price >= 100000) return `₹${(price / 100000).toFixed(1)} Lakh`;
    return `₹${price.toLocaleString('en-IN')}`;
};

const PropertyDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [property, setProperty] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedPlace, setSelectedPlace] = useState(null);
    
    // Inquiry Form State
    const [inquiry, setInquiry] = useState({ name: '', email: '', phone: '', message: '' });
    const [sending, setSending] = useState(false);
    const [sent, setSent] = useState(false);

    const { isLoaded } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: ""
    });

    useEffect(() => {
        fetch(`http://localhost:8081/api/properties/${id}`)
            .then(res => res.json())
            .then(data => {
                setProperty(data);
                setLoading(false);
            })
            .catch(err => { console.error(err); setLoading(false); });
    }, [id]);

    const handleInquiryChange = (e) => {
        setInquiry({ ...inquiry, [e.target.name]: e.target.value });
    };

    const submitInquiry = async (e) => {
        e.preventDefault();
        setSending(true);
        try {
            const user = JSON.parse(localStorage.getItem('user'));
            const response = await fetch('http://localhost:8081/api/inquiries', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    propertyId: id,
                    userId: user ? user.id : null,
                    ownerId: property.userId,
                    name: inquiry.name,
                    email: inquiry.email,
                    phone: inquiry.phone,
                    message: inquiry.message,
                    status: 'New'
                })
            });
            if (response.ok) {
                setSent(true);
                setInquiry({ name: '', email: '', phone: '', message: '' });
            }
        } catch (error) {
            console.error("Failed to send inquiry:", error);
        } finally {
            setSending(false);
        }
    };

    if (loading) return <div style={{ textAlign: 'center', padding: '5rem', color: 'var(--primary)', fontWeight: 600 }}>Loading Premium Listing...</div>;
    if (!property) return <div style={{ textAlign: 'center', padding: '5rem' }}>Property not found.</div>;

    const specs = [
        { label: 'Bedrooms', value: `${property.bedrooms} BHK`, icon: <Bed size={20} /> },
        { label: 'Bathrooms', value: property.bathrooms, icon: <Bath size={20} /> },
        { label: 'Super Area', value: `${property.area} sq.ft`, icon: <Square size={20} /> },
        { label: 'Facing', value: property.facing || 'East', icon: <Compass size={20} /> },
        { label: 'Floor', value: `${property.floorNumber} of ${property.totalFloors}`, icon: <Layers size={20} /> },
        { label: 'Parking', value: property.parking > 0 ? `${property.parking} Slots` : 'No', icon: <Car size={20} /> },
    ];

    return (
        <div className="container animate-fade-in" style={{ padding: '2rem', maxWidth: '1280px' }}>
            <button onClick={() => navigate(-1)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', marginBottom: '1.5rem', fontWeight: 600 }}>
                <ArrowLeft size={20} /> BACK TO SEARCH
            </button>

            {/* Premium Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '2.8rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--dark)' }}>{property.title}</h1>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: '#64748b', fontSize: '1.1rem' }}>
                        <MapPin size={22} color="var(--primary)" /> 
                        <span style={{ fontWeight: 500 }}>{property.locality}, {property.city}</span>
                        {property.isVerified && (
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', background: '#dcfce7', color: '#166534', padding: '0.2rem 0.6rem', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 700 }}>
                                <CheckCircle size={14} /> VERIFIED
                            </span>
                        )}
                    </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--primary)' }}>{formatINR(property.price, property.purpose)}</div>
                    <div style={{ color: '#64748b', fontWeight: 600 }}>{property.pricePerSqft ? `₹${property.pricePerSqft}/sq.ft` : ''}</div>
                </div>
            </div>

            {/* Gallery Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gridTemplateRows: '450px', gap: '1rem', marginBottom: '3rem', borderRadius: '24px', overflow: 'hidden' }}>
                <div style={{ position: 'relative' }}>
                    <img src={property.imageUrl} alt="Main" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', top: '1rem', left: '1rem' }}>
                        <span className="badge" style={{ background: 'var(--primary)', color: 'white', padding: '0.5rem 1.2rem', fontSize: '1rem' }}>FOR {property.purpose?.toUpperCase()}</span>
                    </div>
                </div>
                <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: '1rem' }}>
                    <img src={property.images && property.images[0] ? property.images[0] : property.imageUrl} alt="Thumb 1" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ position: 'relative' }}>
                        <img src={property.images && property.images[1] ? property.images[1] : property.imageUrl} alt="Thumb 2" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <button onClick={() => navigate(`/virtual-tour/${id}`)} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', color: 'white', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', backdropFilter: 'blur(2px)' }}>
                            <Eye size={32} />
                            <span style={{ fontWeight: 700 }}>VIEW VIRTUAL TOUR</span>
                        </button>
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '3rem' }}>
                {/* Main Content */}
                <div>
                    {/* Quick Specs Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
                        {specs.map((spec, i) => (
                            <div key={i} style={{ background: 'white', padding: '1.5rem', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '1.2rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                                <div style={{ background: '#f5f3ff', color: 'var(--primary)', padding: '0.8rem', borderRadius: '12px' }}>{spec.icon}</div>
                                <div>
                                    <div style={{ color: '#64748b', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase' }}>{spec.label}</div>
                                    <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--dark)' }}>{spec.value}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={{ background: 'white', padding: '2.5rem', borderRadius: '24px', boxShadow: 'var(--shadow-sm)', marginBottom: '3rem' }}>
                        <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '1.5rem' }}>Description</h3>
                        <p style={{ color: '#475569', lineHeight: '1.8', fontSize: '1.1rem' }}>{property.description}</p>
                        
                        <div style={{ marginTop: '2.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                            {property.amenities?.map((amenity, idx) => (
                                <span key={idx} style={{ background: '#f8fafc', color: '#475569', padding: '0.6rem 1.2rem', borderRadius: '12px', fontSize: '0.9rem', fontWeight: 600, border: '1px solid #e2e8f0' }}>
                                    ✨ {amenity}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Location Map */}
                    <div style={{ background: 'white', padding: '2.5rem', borderRadius: '24px', boxShadow: 'var(--shadow-sm)', marginBottom: '3rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Explore the Area</h3>
                            <div style={{ color: 'var(--primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                <MapPin size={18} /> View on Google Maps
                            </div>
                        </div>
                        
                        <div style={{ height: '450px', borderRadius: '20px', overflow: 'hidden' }}>
                            {!isLoaded ? (
                                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f1f5f9' }}>Loading Map...</div>
                            ) : (
                                <GoogleMap
                                    mapContainerStyle={mapContainerStyle}
                                    center={{ lat: property.latitude, lng: property.longitude }}
                                    zoom={15}
                                    options={{
                                        mapTypeControl: false,
                                        streetViewControl: false,
                                    }}
                                >
                                    <MarkerF 
                                        position={{ lat: property.latitude, lng: property.longitude }}
                                        icon={{
                                            url: `data:image/svg+xml;base64,${btoa('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="%234f46e5" stroke="white" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 1.6-16Z"/><circle cx="12" cy="10" r="3" fill="white"/></svg>')}`,
                                            scaledSize: new window.google.maps.Size(50, 50)
                                        }}
                                    />
                                    <CircleF 
                                        center={{ lat: property.latitude, lng: property.longitude }}
                                        radius={500}
                                        options={{ fillColor: '#4f46e5', fillOpacity: 0.1, strokeColor: '#4f46e5', strokeWeight: 1 }}
                                    />
                                </GoogleMap>
                            )}
                        </div>
                    </div>
                </div>

                {/* Sidebar: Lead Gen Form */}
                <div style={{ position: 'sticky', top: '100px', height: 'fit-content' }}>
                    <div style={{ background: 'var(--dark)', color: 'white', padding: '2.5rem', borderRadius: '32px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                            <div style={{ background: 'rgba(255,255,255,0.1)', padding: '0.8rem', borderRadius: '15px' }}><Inbox size={24} color="#818cf8" /></div>
                            <div>
                                <h4 style={{ fontSize: '1.2rem', fontWeight: 800, margin: 0 }}>Interested?</h4>
                                <p style={{ color: '#94a3b8', margin: 0, fontSize: '0.9rem' }}>Send a direct inquiry to the owner.</p>
                            </div>
                        </div>

                        {sent ? (
                            <div style={{ textAlign: 'center', padding: '2rem 0', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '16px' }}>
                                <div style={{ color: '#10b981', background: 'white', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                                    <CheckCircle size={32} />
                                </div>
                                <h3 style={{ margin: '0 0 0.5rem' }}>Lead Sent!</h3>
                                <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>The property owner will contact you shortly.</p>
                                <button onClick={() => setSent(false)} style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: 'white', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', marginTop: '1rem' }}>Send another?</button>
                            </div>
                        ) : (
                            <form onSubmit={submitInquiry} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <input required type="text" name="name" placeholder="Full Name" value={inquiry.name} onChange={handleInquiryChange} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '1rem', borderRadius: '12px', outline: 'none' }} />
                                <input required type="email" name="email" placeholder="Email Address" value={inquiry.email} onChange={handleInquiryChange} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '1rem', borderRadius: '12px', outline: 'none' }} />
                                <input required type="tel" name="phone" placeholder="Phone Number" value={inquiry.phone} onChange={handleInquiryChange} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '1rem', borderRadius: '12px', outline: 'none' }} />
                                <textarea required name="message" rows="4" placeholder="Your Message..." value={inquiry.message} onChange={handleInquiryChange} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '1rem', borderRadius: '12px', outline: 'none', resize: 'none' }}></textarea>
                                
                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', marginTop: '0.5rem' }}>
                                    <Info size={16} color="#94a3b8" style={{ marginTop: '2px' }} />
                                    <p style={{ fontSize: '0.75rem', color: '#64748b', margin: 0 }}>By clicking send, you agree to our terms of service and privacy policy.</p>
                                </div>

                                <button type="submit" disabled={sending} style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', color: 'white', padding: '1.2rem', borderRadius: '15px', border: 'none', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', marginTop: '1rem', transition: '0.2s', opacity: sending ? 0.7 : 1 }}>
                                    {sending ? 'SENDING...' : (<><Send size={20} /> SEND INQUIRY</>)}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PropertyDetails;
