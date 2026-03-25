import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Heart, User, Building2, PlusCircle, LogOut, TrendingUp, Menu, X, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const { user, logout } = useAuth();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        logout();
        setMobileMenuOpen(false);
        navigate('/');
    };

    const isActive = (path) => location.pathname === path;

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <Link to="/" className="nav-brand">
                <Building2 size={28} color="var(--primary)" />
                <span>EstateSpace</span>
            </Link>

            {/* Mobile Menu Button */}
            <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem' }}>
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <div className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
                <Link to="/" className={`nav-item ${isActive('/') ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>Home</Link>
                <Link to="/properties" className={`nav-item ${isActive('/properties') ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>Buy</Link>
                <Link to="/properties?purpose=rent" className={`nav-item ${location.search.includes('rent') ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>Rent</Link>
                <Link to="/price-trends" className={`nav-item ${isActive('/price-trends') ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>
                    <TrendingUp size={16} style={{ marginRight: '0.25rem' }} /> Trends
                </Link>
            </div>

            <div className="nav-actions" style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <button className="btn btn-secondary hide-mobile" style={{ padding: '0.6rem', borderRadius: '50%' }}>
                    <Search size={20} />
                </button>
                <button
                    className="btn btn-secondary hide-mobile"
                    style={{ padding: '0.6rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600, color: 'var(--primary)', borderColor: 'var(--primary)' }}
                    onClick={() => navigate('/add-listing')}
                >
                    <PlusCircle size={18} />
                    <span>List Property</span>
                </button>

                {user ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        {user.role === 'ADMIN' && (
                            <Link to="/admin" className="btn btn-secondary" style={{ padding: '0.6rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, borderColor: '#eff6ff', color: '#1e40af', background: '#eff6ff' }}>
                                <ShieldCheck size={18} /> Admin
                            </Link>
                        )}
                        <button className="btn" style={{ padding: '0.6rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }} onClick={() => navigate('/dashboard')}>
                            <User size={18} />
                            <span className="hide-mobile">{user.username}</span>
                        </button>
                        <button className="btn btn-secondary" style={{ padding: '0.6rem', borderRadius: '50%', color: 'var(--danger)', borderColor: '#FEE2E2' }} onClick={handleLogout} title="Logout">
                            <LogOut size={18} />
                        </button>
                    </div>
                ) : (
                    <button className="btn btn-primary" style={{ padding: '0.6rem 1.2rem' }} onClick={() => navigate('/auth')}>
                        <User size={18} />
                        <span>Sign In</span>
                    </button>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
