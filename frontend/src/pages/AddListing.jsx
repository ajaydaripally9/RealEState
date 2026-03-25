import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, DollarSign, MapPin, Bed, Bath, Square, Image as ImageIcon, Compass, Layers, Car, CheckCircle, ChevronRight, ChevronLeft, Sparkles, LocateFixed } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getCoordinates } from '../utils/coordinates';

const AddListing = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [geocoding, setGeocoding] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        pricePerSqft: '',
        city: '',
        locality: '',
        location: '', // Combined for display
        latitude: 17.3850, // Default to Hyderabad
        longitude: 78.4867,
        area: '',
        bedrooms: '2',
        bathrooms: '2',
        parking: '1',
        balconies: '1',
        imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000',
        type: 'Apartment',
        purpose: 'Buy',
        status: 'Available',
        facing: 'East',
        floorNumber: '1',
        totalFloors: '5',
        constructionStatus: 'Ready to Move',
        amenities: []
    });

    const amenitiesList = [
        'Swimming Pool', 'Gymnasium', 'Club House', '24/7 Security', 
        'Power Backup', 'Lift', 'Parking', 'Gas Pipeline', 
        'Garden', 'Play Area', 'Intercom', 'Water Softener'
    ];

    useEffect(() => {
        if (!user) navigate('/auth');
    }, [user, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => {
            const newData = { ...prev, [name]: value };
            // Auto-calculate price per sqft if possible
            if ((name === 'price' || name === 'area') && newData.price && newData.area) {
                newData.pricePerSqft = (parseFloat(newData.price) / parseFloat(newData.area)).toFixed(2);
            }
            return newData;
        });
    };

    const toggleAmenity = (amenity) => {
        setFormData(prev => ({
            ...prev,
            amenities: prev.amenities.includes(amenity)
                ? prev.amenities.filter(a => a !== amenity)
                : [...prev.amenities, amenity]
        }));
    };

    const handleAutoGeocode = async () => {
        if (!formData.locality || !formData.city) {
            alert("Please enter locality and city first.");
            return;
        }
        setGeocoding(true);
        const address = `${formData.locality}, ${formData.city}`;
        const coords = await getCoordinates(address);
        if (coords) {
            setFormData(prev => ({ ...prev, latitude: coords.lat, longitude: coords.lng }));
        }
        setGeocoding(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const payload = {
            ...formData,
            price: parseFloat(formData.price),
            area: parseFloat(formData.area),
            pricePerSqft: parseFloat(formData.pricePerSqft),
            bedrooms: parseInt(formData.bedrooms),
            bathrooms: parseInt(formData.bathrooms),
            parking: parseInt(formData.parking),
            balconies: parseInt(formData.balconies),
            floorNumber: parseInt(formData.floorNumber),
            totalFloors: parseInt(formData.totalFloors),
            location: `${formData.locality}, ${formData.city}`,
            userId: user.id
        };

        try {
            const res = await fetch('http://localhost:8081/api/properties', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (!res.ok) throw new Error("Failed to add listing");
            const data = await res.json();
            navigate(`/properties/${data.id}`);
        } catch (err) {
            console.error(err);
            alert("Failed to post listing. Please check backend connection.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container animate-fade-in" style={{ padding: '4rem 2rem', maxWidth: '1000px', minHeight: '80vh' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <span style={{ background: '#f5f3ff', color: 'var(--primary)', padding: '0.6rem 1.2rem', borderRadius: '12px', fontSize: '0.9rem', fontWeight: 800, marginBottom: '1rem', display: 'inline-block' }}>
                    <Sparkles size={16} /> SELL OR RENT YOUR PROPERTY
                </span>
                <h1 style={{ fontSize: '3rem', fontWeight: 900, color: 'var(--dark)' }}>Post Your Property</h1>
                <p style={{ color: '#64748b', fontSize: '1.2rem' }}>Reach 10 million+ potential buyers instantly.</p>
            </div>

            {/* Stepper */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '4rem', marginBottom: '4rem', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '20px', left: '25%', right: '25%', height: '2px', background: '#e2e8f0', zIndex: 0 }}></div>
                {[1, 2, 3].map(s => (
                    <div key={s} style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{
                            width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800,
                            background: step >= s ? 'var(--primary)' : 'white',
                            color: step >= s ? 'white' : '#94a3b8',
                            border: step >= s ? 'none' : '2px solid #e2e8f0',
                            boxShadow: step === s ? '0 0 0 4px rgba(79, 70, 229, 0.2)' : 'none'
                        }}>{s}</div>
                        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: step >= s ? 'var(--dark)' : '#94a3b8' }}>
                            {s === 1 ? 'BASIC INFO' : s === 2 ? 'LOCATION' : 'FEATURES'}
                        </span>
                    </div>
                ))}
            </div>

            <form onSubmit={handleSubmit} style={{ background: 'white', padding: '3.5rem', borderRadius: '32px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.05)' }}>
                {step === 1 && (
                    <div className="animate-slide-in">
                        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '2rem' }}>Property Details</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                            <div style={{ gridColumn: 'span 2' }}>
                                <label style={{ display: 'block', marginBottom: '0.8rem', fontWeight: 700, colo: 'var(--dark)' }}>Title</label>
                                <input required type="text" name="title" value={formData.title} onChange={handleChange} placeholder="e.g. Ultra Luxury 3BHK Apartment with Lake View" style={inputStyle} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.8rem', fontWeight: 700 }}>Property Type</label>
                                <select name="type" value={formData.type} onChange={handleChange} style={inputStyle}>
                                    <option>Apartment</option><option>Villa</option><option>Independent House</option><option>Plot</option><option>Commercial</option>
                                </select>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.8rem', fontWeight: 700 }}>Purpose</label>
                                <select name="purpose" value={formData.purpose} onChange={handleChange} style={inputStyle}>
                                    <option value="Buy">Sell</option><option value="Rent">Rent</option>
                                </select>
                            </div>
                            <div style={{ gridColumn: 'span 2' }}>
                                <label style={{ display: 'block', marginBottom: '0.8rem', fontWeight: 700 }}>Description</label>
                                <textarea required name="description" value={formData.description} onChange={handleChange} rows="5" placeholder="Highlight key features, connectivity, and USP..." style={inputStyle}></textarea>
                            </div>
                            <div style={{ gridColumn: 'span 2' }}>
                                <label style={{ display: 'block', marginBottom: '0.8rem', fontWeight: 700 }}>Cover Image URL</label>
                                <div style={{ position: 'relative' }}>
                                    <ImageIcon size={20} style={{ position: 'absolute', left: '1rem', top: '1.1rem', color: '#64748b' }} />
                                    <input required type="url" name="imageUrl" value={formData.imageUrl} onChange={handleChange} style={{ ...inputStyle, paddingLeft: '3rem' }} />
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div className="animate-slide-in">
                        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '2rem' }}>Location & Pricing</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.8rem', fontWeight: 700 }}>City</label>
                                <input required type="text" name="city" value={formData.city} onChange={handleChange} placeholder="e.g. Hyderabad" style={inputStyle} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.8rem', fontWeight: 700 }}>Locality</label>
                                <input required type="text" name="locality" value={formData.locality} onChange={handleChange} placeholder="e.g. Banjara Hills" style={inputStyle} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.8rem', fontWeight: 700 }}>Price (₹)</label>
                                <div style={{ position: 'relative' }}>
                                    <span style={{ position: 'absolute', left: '1rem', top: '1rem', fontWeight: 700, color: '#64748b' }}>₹</span>
                                    <input required type="number" name="price" value={formData.price} onChange={handleChange} style={{ ...inputStyle, paddingLeft: '2.5rem' }} />
                                </div>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.8rem', fontWeight: 700 }}>Area (sq.ft)</label>
                                <input required type="number" name="area" value={formData.area} onChange={handleChange} style={inputStyle} />
                            </div>
                            
                            <div style={{ gridColumn: 'span 2', background: '#f8fafc', padding: '1.5rem', borderRadius: '20px', border: '1px dashed #e2e8f0' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                    <label style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}><MapPin size={18} /> GPS Coordinates</label>
                                    <button type="button" onClick={handleAutoGeocode} disabled={geocoding} style={{ background: 'var(--dark)', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '10px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                        <LocateFixed size={14} /> {geocoding ? 'Detecting...' : 'Auto-Detect Coordinates'}
                                    </button>
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <input type="number" step="any" name="latitude" value={formData.latitude} onChange={handleChange} placeholder="Latitude" style={{ ...inputStyle, background: 'white' }} />
                                    <input type="number" step="any" name="longitude" value={formData.longitude} onChange={handleChange} placeholder="Longitude" style={{ ...inputStyle, background: 'white' }} />
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div className="animate-slide-in">
                        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '2rem' }}>Property Features & Amenities</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.8rem', fontWeight: 700 }}><Bed size={16} /> Bedrooms</label>
                                <input type="number" name="bedrooms" value={formData.bedrooms} onChange={handleChange} style={inputStyle} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.8rem', fontWeight: 700 }}><Bath size={16} /> Bathrooms</label>
                                <input type="number" name="bathrooms" value={formData.bathrooms} onChange={handleChange} style={inputStyle} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.8rem', fontWeight: 700 }}><Layers size={16} /> Facing</label>
                                <select name="facing" value={formData.facing} onChange={handleChange} style={inputStyle}>
                                    <option>East</option><option>West</option><option>North</option><option>South</option><option>NE</option><option>NW</option><option>SE</option><option>SW</option>
                                </select>
                            </div>
                        </div>

                        <label style={{ display: 'block', marginBottom: '1rem', fontWeight: 800, fontSize: '1.1rem' }}>Select Amenities</label>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.8rem', marginBottom: '3rem' }}>
                            {amenitiesList.map(a => (
                                <div key={a} onClick={() => toggleAmenity(a)} style={{
                                    padding: '1rem', borderRadius: '16px', border: '2px solid', cursor: 'pointer', transition: '0.2s', fontSize: '0.9rem', fontWeight: 700, textAlign: 'center',
                                    borderColor: formData.amenities.includes(a) ? 'var(--primary)' : '#f1f5f9',
                                    background: formData.amenities.includes(a) ? '#f5f3ff' : 'white',
                                    color: formData.amenities.includes(a) ? 'var(--primary)' : '#64748b'
                                }}>
                                    {a}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '3rem', borderTop: '1px solid #f1f5f9', paddingTop: '2rem' }}>
                    {step > 1 ? (
                        <button type="button" onClick={() => setStep(step - 1)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', color: '#64748b', fontWeight: 700, cursor: 'pointer' }}>
                            <ChevronLeft size={20} /> PREVIOUS
                        </button>
                    ) : <div></div>}
                    
                    {step < 3 ? (
                        <button type="button" onClick={() => setStep(step + 1)} style={{ background: 'var(--primary)', color: 'white', border: 'none', padding: '1rem 2.5rem', borderRadius: '16px', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 10px 15px -3px rgba(79, 70, 229, 0.4)' }}>
                            NEXT STEP <ChevronRight size={20} />
                        </button>
                    ) : (
                        <button type="submit" disabled={isSubmitting} style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', color: 'white', border: 'none', padding: '1.2rem 3rem', borderRadius: '16px', fontWeight: 800, cursor: 'pointer', boxShadow: '0 15px 30px -10px rgba(79, 70, 229, 0.5)', opacity: isSubmitting ? 0.7 : 1 }}>
                            {isSubmitting ? 'POSTING...' : 'LIST PROPERTY NOW'}
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

const inputStyle = {
    width: '100%',
    padding: '1rem 1.2rem',
    borderRadius: '16px',
    border: '1px solid #e2e8f0',
    outline: 'none',
    fontSize: '1rem',
    color: 'var(--dark)',
    transition: '0.2s',
    background: '#f8fafc'
};

export default AddListing;
