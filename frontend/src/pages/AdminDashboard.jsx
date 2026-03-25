import React, { useState, useEffect } from 'react';
import { ShieldCheck, Trash2, CheckCircle, XCircle, BarChart3, Users, Building2, Search, Filter, MessageCircle, Mail, Phone, Calendar, Clock, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [properties, setProperties] = useState([]);
    const [inquiries, setInquiries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [activeTab, setActiveTab] = useState('properties');

    useEffect(() => {
        if (!user || user.role !== 'ADMIN') {
            navigate('/');
            return;
        }
        fetchData();
    }, [user, navigate]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const propRes = await fetch('http://localhost:8081/api/admin/properties');
            const propData = await propRes.json();
            setProperties(propData);

            const inqRes = await fetch('http://localhost:8081/api/inquiries/all');
            const inqData = await inqRes.json();
            setInquiries(inqData);
        } catch (error) {
            console.error("Failed to fetch admin data:", error);
        } finally {
            setLoading(false);
        }
    };

    const toggleVerification = async (id, currentStatus) => {
        try {
            const response = await fetch(`http://localhost:8081/api/admin/properties/${id}/verify`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ isVerified: !currentStatus })
            });
            if (response.ok) {
                setProperties(properties.map(p => p.id === id ? { ...p, isVerified: !currentStatus } : p));
            }
        } catch (error) {
            console.error("Failed to update verification:", error);
        }
    };

    const deleteProperty = async (id) => {
        if (!window.confirm("Are you sure you want to delete this listing permanently?")) return;
        try {
            const response = await fetch(`http://localhost:8081/api/admin/properties/${id}`, {
                method: 'DELETE'
            });
            if (response.ok) {
                setProperties(properties.filter(p => p.id !== id));
            }
        } catch (error) {
            console.error("Failed to delete property:", error);
        }
    };

    const handleMarkAsRead = async (id) => {
        try {
            const res = await fetch(`http://localhost:8081/api/inquiries/${id}/read`, { method: 'PATCH' });
            if (res.ok) {
                setInquiries(prev => prev.map(inq => inq.id === id ? { ...inq, isRead: true } : inq));
            }
        } catch (error) {
            console.error("Failed to mark as read:", error);
        }
    };

    const handleUpdateStatus = async (id, status) => {
        try {
            const res = await fetch(`http://localhost:8081/api/inquiries/${id}/status?status=${status}`, { method: 'PATCH' });
            if (res.ok) {
                setInquiries(prev => prev.map(inq => inq.id === id ? { ...inq, status: status } : inq));
            }
        } catch (error) {
            console.error("Failed to update status:", error);
        }
    };

    const filteredProperties = properties.filter(p => {
        const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                             p.city.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterStatus === 'all' || 
                             (filterStatus === 'verified' && p.isVerified) || 
                             (filterStatus === 'unverified' && !p.isVerified);
        return matchesSearch && matchesFilter;
    });

    const filteredInquiries = inquiries.filter(inq => {
        const matchesSearch = inq.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              inq.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterStatus === 'all' || 
                              (filterStatus === 'read' && inq.isRead) || 
                              (filterStatus === 'unread' && !inq.isRead);
        return matchesSearch && matchesFilter;
    });

    const stats = [
        { label: 'Total Listings', value: properties.length, icon: <Building2 />, color: '#4f46e5' },
        { label: 'Verified', value: properties.filter(p => p.isVerified).length, icon: <ShieldCheck />, color: '#10b981' },
        { label: 'Total Leads', value: inquiries.length, icon: <MessageCircle />, color: '#f59e0b' },
        { label: 'Unread Leads', value: inquiries.filter(i => !i.isRead).length, icon: <Users />, color: '#ef4444' },
    ];

    if (loading) return <div className="container" style={{ padding: '5rem', textAlign: 'center' }}>Loading Admin Console...</div>;

    return (
        <div className="container animate-fade-in" style={{ padding: '2rem', maxWidth: '1400px' }}>
            <div style={{ marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--dark)' }}>Admin Console</h1>
                <p style={{ color: '#64748b' }}>Platform-wide management and lead monitoring.</p>
            </div>

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
                {stats.map((stat, i) => (
                    <div key={i} style={{ background: 'white', padding: '1.5rem', borderRadius: '24px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', border: '1px solid #f1f5f9' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <div style={{ background: `${stat.color}15`, color: stat.color, padding: '0.8rem', borderRadius: '12px' }}>{stat.icon}</div>
                        </div>
                        <div style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--dark)' }}>{stat.value}</div>
                        <div style={{ color: '#64748b', fontSize: '0.9rem', fontWeight: 600 }}>{stat.label}</div>
                    </div>
                ))}
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                <button 
                    onClick={() => { setActiveTab('properties'); setFilterStatus('all'); setSearchTerm(''); }}
                    style={tabBtnStyle(activeTab === 'properties')}
                >
                    <Building2 size={18} /> Properties
                </button>
                <button 
                    onClick={() => { setActiveTab('inquiries'); setFilterStatus('all'); setSearchTerm(''); }}
                    style={tabBtnStyle(activeTab === 'inquiries')}
                >
                    <MessageCircle size={18} /> Waitlist & Leads
                </button>
            </div>

            {/* Management Container */}
            <div style={{ background: 'white', borderRadius: '32px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.05)', overflow: 'hidden', border: '1px solid #f1f5f9' }}>
                <div style={{ padding: '2rem', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ position: 'relative', width: '400px' }}>
                        <Search size={20} style={{ position: 'absolute', left: '1rem', top: '0.8rem', color: '#64748b' }} />
                        <input 
                            type="text" 
                            placeholder={activeTab === 'properties' ? "Search by title or city..." : "Search leads by name or email..."} 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 3rem', borderRadius: '12px', border: '1px solid #e2e8f0', outline: 'none' }}
                        />
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <Filter size={20} color="#64748b" />
                        <select 
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            style={{ padding: '0.75rem 1rem', borderRadius: '12px', border: '1px solid #e2e8f0', outline: 'none', background: 'white' }}
                        >
                            <option value="all">All {activeTab === 'properties' ? 'Listings' : 'Leads'}</option>
                            {activeTab === 'properties' ? (
                                <>
                                    <option value="verified">Verified Only</option>
                                    <option value="unverified">Pending Only</option>
                                </>
                            ) : (
                                <>
                                    <option value="read">Read Only</option>
                                    <option value="unread">Unread Only</option>
                                </>
                            )}
                        </select>
                    </div>
                </div>

                <div style={{ overflowX: 'auto' }}>
                    {activeTab === 'properties' ? (
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead style={{ background: '#f8fafc' }}>
                                <tr>
                                    <th style={thStyle}>PROPERTY</th>
                                    <th style={thStyle}>LOCATION</th>
                                    <th style={thStyle}>PRICE</th>
                                    <th style={thStyle}>STATUS</th>
                                    <th style={thStyle}>ACTIONS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredProperties.map(p => (
                                    <tr key={p.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                        <td style={tdStyle}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                                <img src={p.imageUrl} alt="" style={{ width: '50px', height: '50px', borderRadius: '10px', objectFit: 'cover' }} />
                                                <div>
                                                    <div style={{ fontWeight: 700, color: 'var(--dark)' }}>{p.title}</div>
                                                    <div style={{ fontSize: '0.8rem', color: '#64748b' }}>ID: {p.id}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td style={tdStyle}>{p.city}</td>
                                        <td style={tdStyle}>₹{(p.price / 100000).toFixed(1)}L</td>
                                        <td style={tdStyle}>
                                            <span style={{ 
                                                padding: '0.4rem 0.8rem', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 700,
                                                background: p.isVerified ? '#dcfce7' : '#fef3c7',
                                                color: p.isVerified ? '#166534' : '#92400e'
                                            }}>
                                                {p.isVerified ? 'VERIFIED' : 'PENDING'}
                                            </span>
                                        </td>
                                        <td style={tdStyle}>
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                <button onClick={() => toggleVerification(p.id, p.isVerified)} title={p.isVerified ? "Revoke Verification" : "Verify Listing"} style={{ 
                                                    border: 'none', background: p.isVerified ? '#fee2e2' : '#dcfce7', color: p.isVerified ? '#ef4444' : '#10b981', 
                                                    padding: '0.6rem', borderRadius: '10px', cursor: 'pointer' 
                                                }}>
                                                    {p.isVerified ? <XCircle size={18} /> : <CheckCircle size={18} />}
                                                </button>
                                                <button onClick={() => deleteProperty(p.id)} title="Delete Listing" style={{ border: 'none', background: '#f1f5f9', color: '#ef4444', padding: '0.6rem', borderRadius: '10px', cursor: 'pointer' }}>
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <div style={{ padding: '2rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                {filteredInquiries.map(inq => (
                                    <div key={inq.id} style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '24px', border: inq.isRead ? '1px solid #e2e8f0' : '2px solid #818cf8', position: 'relative' }}>
                                        {!inq.isRead && <span style={{ position: 'absolute', top: '1rem', right: '1rem', background: '#818cf8', color: 'white', padding: '0.2rem 0.6rem', borderRadius: '6px', fontSize: '0.7rem', fontWeight: 800 }}>UNREAD</span>}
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
                                                        <button className="btn btn-primary" onClick={() => handleUpdateStatus(inq.id, 'RESPONDED')} style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>Mark Responded</button>
                                                    ) : (
                                                        <span style={{ color: '#10b981', fontSize: '0.8rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.3rem' }}><CheckCircle2 size={16} /> Responded</span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const thStyle = { textAlign: 'left', padding: '1.2rem 2rem', fontSize: '0.75rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' };
const tdStyle = { padding: '1.5rem 2rem', fontSize: '0.95rem' };
const tabBtnStyle = (active) => ({
    display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '1rem 2rem', borderRadius: '16px', border: 'none', cursor: 'pointer',
    fontWeight: 700, fontSize: '1rem', transition: '0.2s',
    background: active ? 'var(--primary)' : 'white',
    color: active ? 'white' : '#64748b',
    boxShadow: active ? '0 10px 15px -3px rgba(79, 70, 229, 0.3)' : '0 4px 6px -1px rgba(0,0,0,0.05)'
});

export default AdminDashboard;
