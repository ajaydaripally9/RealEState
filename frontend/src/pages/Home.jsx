import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Home as HomeIcon, DollarSign, Sparkles, TrendingUp, Eye, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';

const formatINR = (price, purpose) => {
    if (purpose === 'Rent') return `₹${price.toLocaleString('en-IN')}/mo`;
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(1)} Cr`;
    if (price >= 100000) return `₹${(price / 100000).toFixed(1)} Lakh`;
    return `₹${price.toLocaleString('en-IN')}`;
};

const Home = () => {
    const navigate = useNavigate();
    const [properties, setProperties] = useState([]);
    const [recommended, setRecommended] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        // Fetch featured properties
        fetch('http://localhost:8081/api/properties?size=3')
            .then(res => res.json())
            .then(data => setProperties(data.content || []))
            .catch(err => console.error("Could not fetch properties", err));

        // Fetch AI recommendations
        fetch('http://localhost:8081/api/ai/search?query=best value luxury apartments')
            .then(res => res.json())
            .then(data => setRecommended(data.slice(0, 3)))
            .catch(err => console.error("Could not fetch AI recommendations", err));
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        navigate(`/properties?city=${searchQuery}`);
    };

    return (
        <div className="home-page animate-fade-in">
            {/* Hero Section */}
            <div className="hero-section" style={{ position: 'relative', height: '650px', borderRadius: '0 0 60px 60px', overflow: 'hidden', marginBottom: '4rem' }}>
                <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000")', backgroundSize: 'cover', backgroundPosition: 'center', filter: 'brightness(0.5)' }}></div>
                <div style={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'white', textAlign: 'center', padding: '0 2rem' }}>
                    <div style={{ background: 'rgba(255,255,255,0.1)', padding: '0.5rem 1.5rem', borderRadius: '999px', backdropFilter: 'blur(10px)', marginBottom: '1.5rem', fontSize: '0.9rem', fontWeight: 700, border: '1px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Zap size={16} color="#fbbf24" /> THE #1 REAL ESTATE PLATFORM
                    </div>
                    <h1 style={{ fontSize: '4.5rem', fontWeight: 900, marginBottom: '1.5rem', lineHeight: '1', textShadow: '0 4px 12px rgba(0,0,0,0.3)' }}>Find Your Next <br /><span style={{ color: '#818cf8' }}>Perfect</span> Space</h1>
                    <p style={{ fontSize: '1.25rem', marginBottom: '3rem', maxWidth: '700px', opacity: 0.9 }}>Browse through 50,000+ verified listings across India with AI-powered insights and virtual tours.</p>
                    
                    <form onSubmit={handleSearch} style={{ background: 'white', padding: '0.8rem', borderRadius: '999px', display: 'flex', gap: '0.5rem', width: '100%', maxWidth: '800px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>
                        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.8rem', paddingLeft: '1.5rem' }}>
                            <Search size={24} color="#6366f1" />
                            <input type="text" placeholder="Search by City, Locality or Landmark..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ border: 'none', outline: 'none', width: '100%', fontSize: '1.1rem', color: '#1e293b' }} />
                        </div>
                        <button type="submit" style={{ background: 'var(--primary)', color: 'white', border: 'none', padding: '1rem 2.5rem', borderRadius: '999px', fontWeight: 700, fontSize: '1.1rem', cursor: 'pointer', transition: '0.2s' }}>Search Now</button>
                    </form>
                </div>
            </div>

            {/* Quick Stats/Trust */}
            <div className="container" style={{ marginBottom: '6rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
                    <div style={{ textAlign: 'center', padding: '2rem', borderRight: '1px solid #e2e8f0' }}>
                        <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--primary)', marginBottom: '0.5rem' }}>12k+</div>
                        <div style={{ color: '#64748b', fontWeight: 600 }}>PREMIUM PROPERTIES</div>
                    </div>
                    <div style={{ textAlign: 'center', padding: '2rem', borderRight: '1px solid #e2e8f0' }}>
                        <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--primary)', marginBottom: '0.5rem' }}>5k+</div>
                        <div style={{ color: '#64748b', fontWeight: 600 }}>HAPPY FAMILIES</div>
                    </div>
                    <div style={{ textAlign: 'center', padding: '2rem' }}>
                        <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--primary)', marginBottom: '0.5rem' }}>100%</div>
                        <div style={{ color: '#64748b', fontWeight: 600 }}>VERIFIED LISTINGS</div>
                    </div>
                </div>
            </div>

            {/* AI Recommendations */}
            <div className="container" style={{ marginBottom: '6rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.8rem' }}>
                            <span style={{ background: 'linear-gradient(135deg, #f59e0b, #ef4444)', color: 'white', padding: '0.4rem 1rem', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                <Sparkles size={14} /> AI RECOMMENDED
                            </span>
                        </div>
                        <h2 style={{ fontSize: '2.8rem', fontWeight: 800 }}>Smart Picks For You</h2>
                        <p style={{ color: '#64748b', fontSize: '1.1rem' }}>Our AI analyzed 5,000+ points to find these high-value listings.</p>
                    </div>
                    <button className="btn btn-secondary" onClick={() => navigate('/properties')}>View Insights <ArrowRight size={18} /></button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: '2.5rem' }}>
                    {recommended.map(property => (
                        <div key={property.id} style={{ position: 'relative' }}>
                            <PropertyCard property={property} />
                        </div>
                    ))}
                    {recommended.length === 0 && <div style={{ textAlign: 'center', gridColumn: 'span 3', padding: '4rem', color: '#94a3b8' }}>Analyzing market data...</div>}
                </div>
            </div>

            {/* Services/Features */}
            <div style={{ background: '#f8fafc', padding: '6rem 0', marginBottom: '6rem' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ fontSize: '2.8rem', fontWeight: 800, marginBottom: '1rem' }}>Everything You Need</h2>
                        <p style={{ color: '#64748b', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto' }}>We provide end-to-end services to make your home buying journey seamless and transparent.</p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2.5rem' }}>
                        {[
                            { title: 'Virtual Tours', desc: 'Experience properties from anywhere with our 360° virtual tours.', icon: <Eye size={32} /> },
                            { title: 'Price Analysis', desc: 'Predict future price trends with our historical data models.', icon: <TrendingUp size={32} /> },
                            { title: 'Verified Owners', desc: 'Every property on our platform is physically verified by experts.', icon: <ShieldCheck size={32} /> }
                        ].map((s, i) => (
                            <div key={i} style={{ background: 'white', padding: '3rem', borderRadius: '32px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', textAlign: 'center', transition: '0.3s' }}>
                                <div style={{ background: '#f5f3ff', color: 'var(--primary)', width: '70px', height: '70px', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}>{s.icon}</div>
                                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '1rem' }}>{s.title}</h3>
                                <p style={{ color: '#64748b', lineHeight: '1.7' }}>{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Featured Listings */}
            <div className="container" style={{ marginBottom: '8rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
                    <div>
                        <h2 style={{ fontSize: '2.8rem', fontWeight: 800, marginBottom: '0.5rem' }}>Featured Listings</h2>
                        <p style={{ color: '#64748b', fontSize: '1.1rem' }}>Handpicked properties with exceptional design and location.</p>
                    </div>
                    <button className="btn btn-primary" onClick={() => navigate('/properties')} style={{ padding: '0.8rem 2rem' }}>See All Listings</button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: '2.5rem' }}>
                    {properties.map(property => <PropertyCard key={property.id} property={property} />)}
                </div>
            </div>
        </div>
    );
};

export default Home;
