import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Heart, MessageCircle, LogOut, User, Mail, Phone, Calendar, CheckCircle2, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import PropertyCard from '../components/PropertyCard';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const [activeTab, setActiveTab] = useState('favorites');
    const [favorites, setFavorites] = useState([]);
    const [myListings, setMyListings] = useState([]);
    const [receivedInquiries, setReceivedInquiries] = useState([]);
    const [myInquiries, setMyInquiries] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/auth');
            return;
        }

        const fetchData = async () => {
            setLoading(true);
            try {
                // Fetch Favorites
                const favRes = await fetch(`http://localhost:8081/api/favorites/user/${user.id}`);
                const favData = await favRes.json();
                setFavorites(favData);

                // Fetch My Listings
                const listRes = await fetch(`http://localhost:8081/api/properties/user/${user.id}`);
                const listData = await listRes.json();
                setMyListings(listData);

                // Fetch Received Inquiries (as owner)
                const recInqRes = await fetch(`http://localhost:8081/api/inquiries/owner/${user.id}`);
                const recInData = await recInqRes.json();
                setReceivedInquiries(recInData);

                // Fetch My Sent Inquiries
                const sentInqRes = await fetch(`http://localhost:8081/api/inquiries/user/${user.id}`);
                const sentInData = await sentInqRes.json();
                setMyInquiries(sentInData);

            } catch (err) {
                console.error("Dashboard data fetch failed", err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [user, navigate]);

    const handleMarkAsRead = async (id) => {
        try {
            const res = await fetch(`http://localhost:8081/api/inquiries/${id}/read`, { method: 'PATCH' });
            if (res.ok) {
                setReceivedInquiries(prev => prev.map(inq => inq.id === id ? { ...inq, isRead: true } : inq));
            }
        } catch (error) {
            console.error("Failed to mark as read:", error);
        }
    };

    const handleUpdateStatus = async (id, status) => {
        try {
            const res = await fetch(`http://localhost:8081/api/inquiries/${id}/status?status=${status}`, { method: 'PATCH' });
            if (res.ok) {
                setReceivedInquiries(prev => prev.map(inq => inq.id === id ? { ...inq, status: status } : inq));
            }
        } catch (error) {
            console.error("Failed to update status:", error);
        }
    };

    if (!user) return null;

    const stats = [
        { label: 'Saved', value: favorites.length, icon: <Heart size={20} />, color: '#ef4444' },
        { label: 'Listings', value: myListings.length, icon: <Building2 size={20} />, color: 'var(--primary)' },
        { label: 'Leads', value: receivedInquiries.length, icon: <MessageCircle size={20} />, color: '#10b981' },
    ];

    return (
        <div className="container animate-fade-in" style={{ padding: '3rem 2rem', maxWidth: '1280px' }}>
            {/* Profile Header */}
            <div style={{ background: 'white', padding: '2.5rem', borderRadius: '32px', boxShadow: 'var(--shadow-sm)', marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '2rem', fontWeight: 800 }}>
                        {user.username.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <h1 style={{ fontSize: '2.2rem', fontWeight: 800, margin: 0, color: 'var(--dark)' }}>{user.username}</h1>
                        <p style={{ color: '#64748b', margin: '0.2rem 0 0', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                            <Mail size={16} /> {user.email} • Premium Member
                        </p>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                    {stats.map((s, i) => (
                        <div key={i} style={{ textAlign: 'center', padding: '0 1.5rem', borderRight: i < stats.length - 1 ? '1px solid #e2e8f0' : 'none' }}>
                            <div style={{ color: s.color, fontWeight: 800, fontSize: '1.5rem' }}>{s.value}</div>
                            <div style={{ color: '#94a3b8', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>{s.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '3rem' }}>
                {/* Modern Sidebar */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    {[
                        { id: 'favorites', label: 'Saved Properties', icon: <Heart size={20} /> },
                        { id: 'listings', label: 'My Listings', icon: <Building2 size={20} /> },
                        { id: 'inquiries', label: 'Inquiries (Leads)', icon: <MessageCircle size={20} />, count: receivedInquiries.filter(i => !i.isRead).length },
                        { id: 'sent', label: 'My Inquiries', icon: <Mail size={20} /> },
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            style={{
                                display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.2rem 1.5rem', borderRadius: '16px', border: 'none', cursor: 'pointer', transition: '0.2s', fontWeight: 700, fontSize: '1rem',
                                background: activeTab === tab.id ? 'var(--primary)' : 'white',
                                color: activeTab === tab.id ? 'white' : '#64748b',
                                boxShadow: activeTab === tab.id ? '0 10px 15px -3px rgba(79, 70, 229, 0.3)' : 'none'
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                {tab.icon} {tab.label}
                            </div>
                            {tab.count > 0 && <span style={{ background: '#ef4444', color: 'white', fontSize: '0.7rem', padding: '0.2rem 0.5rem', borderRadius: '99px' }}>{tab.count}</span>}
                        </button>
                    ))}
                    <div style={{ marginTop: 'auto', padding: '2rem 1rem 0' }}>
                        <button onClick={logout} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: '#ef4444', background: 'none', border: 'none', fontWeight: 700, cursor: 'pointer', padding: '1rem' }}>
                            <LogOut size={20} /> Logout Account
                        </button>
                    </div>
                </div>

                {/* Content Area */}
                <div style={{ background: 'white', padding: '2.5rem', borderRadius: '32px', boxShadow: 'var(--shadow-sm)', minHeight: '600px' }}>
                    {loading ? (
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '400px', color: 'var(--primary)', fontWeight: 700 }}>Updating Dashboard...</div>
                    ) : (
                        <>
                            {activeTab === 'favorites' && (
                                <div>
                                    <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '2rem' }}>Saved Properties</h2>
                                    {favorites.length === 0 ? (
                                        <EmptyState icon={<Heart size={80} />} title="No favorites yet" desc="Properties you heart will appear here." btnText="Explore Properties" onBtnClick={() => navigate('/properties')} />
                                    ) : (
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
                                            {favorites.map(p => <PropertyCard key={p.id} property={p} />)}
                                        </div>
                                    )}
                                </div>
                            )}

                            {activeTab === 'listings' && (
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                                        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, margin: 0 }}>My Listed Properties</h2>
                                        <button className="btn btn-primary" onClick={() => navigate('/add-listing')}>+ Add New</button>
                                    </div>
                                    {myListings.length === 0 ? (
                                        <EmptyState icon={<Building2 size={80} />} title="No listings yet" desc="Start selling or renting by adding your first property." btnText="List Your Property" onBtnClick={() => navigate('/add-listing')} />
                                    ) : (
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
                                            {myListings.map(p => <PropertyCard key={p.id} property={p} />)}
                                        </div>
                                    )}
                                </div>
                            )}

                            {activeTab === 'inquiries' && (
                                <div>
                                    <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '2rem' }}>Property Inquiries</h2>
                                    {receivedInquiries.length === 0 ? (
                                        <EmptyState icon={<MessageCircle size={80} />} title="No leads yet" desc="Inquiries from interested buyers will show up here." />
                                    ) : (
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                            {receivedInquiries.map(inq => (
                                                <div key={inq.id} style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '24px', border: inq.isRead ? '1px solid #e2e8f0' : '2px solid #818cf8', position: 'relative' }}>
                                                    {!inq.isRead && <span style={{ position: 'absolute', top: '1rem', right: '1rem', background: '#818cf8', color: 'white', padding: '0.2rem 0.6rem', borderRadius: '6px', fontSize: '0.7rem', fontWeight: 800 }}>NEW LEAD</span>}
                                                    <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '1.5rem' }}>
                                                        <div>
                                                            <div style={{ fontWeight: 800, fontSize: '1.2rem', marginBottom: '0.5rem' }}>{inq.name}</div>
                                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', color: '#64748b', fontSize: '0.9rem', marginBottom: '1rem' }}>
                                                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Mail size={14} /> {inq.email}</span>
                                                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Phone size={14} /> {inq.phone}</span>
                                                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Clock size={14} /> {new Date(inq.createdAt).toLocaleDateString()}</span>
                                                            </div>
                                                            <div style={{ background: 'white', padding: '1rem', borderRadius: '12px', color: '#475569', fontSize: '0.95rem', border: '1px solid #e2e8f0' }}>
                                                                "{inq.message}"
                                                            </div>
                                                        </div>
                                                        <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                                            <div style={{ color: '#64748b', fontSize: '0.8rem' }}>Inquired for Property ID: <span style={{ fontWeight: 700 }}>#{inq.propertyId}</span></div>
                                                            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
                                                                {!inq.isRead && (
                                                                    <button className="btn btn-secondary" onClick={() => handleMarkAsRead(inq.id)} style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>Mark as Read</button>
                                                                )}
                                                                {inq.status !== 'RESPONDED' ? (
                                                                    <button className="btn btn-primary" onClick={() => handleUpdateStatus(inq.id, 'RESPONDED')} style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>Reply to Lead</button>
                                                                ) : (
                                                                    <span style={{ color: '#10b981', fontSize: '0.8rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.3rem' }}><CheckCircle2 size={16} /> Responded</span>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}

                            {activeTab === 'sent' && (
                                <div>
                                    <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '2rem' }}>My Sent Inquiries</h2>
                                    {myInquiries.length === 0 ? (
                                        <EmptyState icon={<Mail size={80} />} title="No inquiries sent" desc="Start asking questions about properties you like." btnText="Browse Listings" onBtnClick={() => navigate('/properties')} />
                                    ) : (
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                            {myInquiries.map(inq => (
                                                <div key={inq.id} style={{ background: '#f8fafc', padding: '1.2rem', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                    <div>
                                                        <div style={{ fontWeight: 700 }}>Sent to Property #{inq.propertyId}</div>
                                                        <div style={{ fontSize: '0.85rem', color: '#64748b' }}>{new Date(inq.createdAt).toLocaleDateString()}</div>
                                                    </div>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#10b981', fontWeight: 700, fontSize: '0.9rem' }}>
                                                        <CheckCircle2 size={18} /> Sent Successfully
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

const EmptyState = ({ icon, title, desc, btnText, onBtnClick }) => (
    <div style={{ textAlign: 'center', padding: '5rem 2rem', color: '#94a3b8' }}>
        <div style={{ marginBottom: '1.5rem', color: '#e2e8f0', display: 'flex', justifyContent: 'center' }}>{icon}</div>
        <h3 style={{ color: 'var(--dark)', fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.5rem' }}>{title}</h3>
        <p style={{ maxWidth: '300px', margin: '0 auto 2rem' }}>{desc}</p>
        {btnText && <button className="btn btn-primary" style={{ padding: '0.8rem 2rem' }} onClick={onBtnClick}>{btnText}</button>}
    </div>
);

export default Dashboard;
