import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, AreaChart, Area } from 'recharts';
import { TrendingUp, TrendingDown, MapPin, DollarSign, BarChart3, ArrowUpRight } from 'lucide-react';

// Mock price trend data per Indian location (prices in ₹ per sq.ft)
const trendData = {
    'Bandra West, Mumbai': [
        { month: 'Jan', avgPrice: 55000, listings: 22 },
        { month: 'Feb', avgPrice: 56200, listings: 25 },
        { month: 'Mar', avgPrice: 57000, listings: 20 },
        { month: 'Apr', avgPrice: 57800, listings: 28 },
        { month: 'May', avgPrice: 58500, listings: 24 },
        { month: 'Jun', avgPrice: 59200, listings: 30 },
        { month: 'Jul', avgPrice: 59800, listings: 26 },
        { month: 'Aug', avgPrice: 60500, listings: 32 },
        { month: 'Sep', avgPrice: 61200, listings: 29 },
        { month: 'Oct', avgPrice: 61800, listings: 27 },
        { month: 'Nov', avgPrice: 62500, listings: 31 },
        { month: 'Dec', avgPrice: 63200, listings: 35 },
    ],
    'Koramangala, Bangalore': [
        { month: 'Jan', avgPrice: 12500, listings: 45 },
        { month: 'Feb', avgPrice: 12800, listings: 42 },
        { month: 'Mar', avgPrice: 13000, listings: 50 },
        { month: 'Apr', avgPrice: 13200, listings: 48 },
        { month: 'May', avgPrice: 13500, listings: 55 },
        { month: 'Jun', avgPrice: 13800, listings: 52 },
        { month: 'Jul', avgPrice: 14000, listings: 60 },
        { month: 'Aug', avgPrice: 14300, listings: 58 },
        { month: 'Sep', avgPrice: 14500, listings: 53 },
        { month: 'Oct', avgPrice: 14800, listings: 49 },
        { month: 'Nov', avgPrice: 15000, listings: 47 },
        { month: 'Dec', avgPrice: 15300, listings: 51 },
    ],
    'Sector 62, Noida': [
        { month: 'Jan', avgPrice: 7200, listings: 30 },
        { month: 'Feb', avgPrice: 7350, listings: 28 },
        { month: 'Mar', avgPrice: 7500, listings: 35 },
        { month: 'Apr', avgPrice: 7800, listings: 32 },
        { month: 'May', avgPrice: 8000, listings: 40 },
        { month: 'Jun', avgPrice: 8200, listings: 38 },
        { month: 'Jul', avgPrice: 8100, listings: 42 },
        { month: 'Aug', avgPrice: 8500, listings: 45 },
        { month: 'Sep', avgPrice: 8400, listings: 39 },
        { month: 'Oct', avgPrice: 8600, listings: 36 },
        { month: 'Nov', avgPrice: 8700, listings: 33 },
        { month: 'Dec', avgPrice: 8900, listings: 37 },
    ],
    'DLF Phase 5, Gurugram': [
        { month: 'Jan', avgPrice: 14000, listings: 18 },
        { month: 'Feb', avgPrice: 14500, listings: 20 },
        { month: 'Mar', avgPrice: 15000, listings: 22 },
        { month: 'Apr', avgPrice: 15200, listings: 19 },
        { month: 'May', avgPrice: 15800, listings: 25 },
        { month: 'Jun', avgPrice: 16000, listings: 23 },
        { month: 'Jul', avgPrice: 16500, listings: 27 },
        { month: 'Aug', avgPrice: 16800, listings: 30 },
        { month: 'Sep', avgPrice: 17000, listings: 26 },
        { month: 'Oct', avgPrice: 17500, listings: 24 },
        { month: 'Nov', avgPrice: 17800, listings: 28 },
        { month: 'Dec', avgPrice: 18200, listings: 32 },
    ]
};

const pricePerSqFt = {
    'Bandra West, Mumbai': { current: 63200, change: 14.9 },
    'Koramangala, Bangalore': { current: 15300, change: 22.4 },
    'Sector 62, Noida': { current: 8900, change: 23.6 },
    'DLF Phase 5, Gurugram': { current: 18200, change: 30.0 },
};

const locations = Object.keys(trendData);

const PriceTrends = () => {
    const [selectedLocation, setSelectedLocation] = useState(locations[0]);
    const data = trendData[selectedLocation];
    const sqft = pricePerSqFt[selectedLocation];

    const latestPrice = data[data.length - 1].avgPrice;
    const earliestPrice = data[0].avgPrice;
    const priceChange = ((latestPrice - earliestPrice) / earliestPrice * 100).toFixed(1);
    const isUp = priceChange > 0;

    const formatPrice = (val) => {
        if (val >= 10000000) return `₹${(val / 10000000).toFixed(1)}Cr`;
        if (val >= 100000) return `₹${(val / 100000).toFixed(1)}L`;
        if (val >= 1000) return `₹${(val / 1000).toFixed(0)}K`;
        return `₹${val.toLocaleString('en-IN')}`;
    };

    return (
        <div className="container animate-fade-in" style={{ padding: '3rem 2rem', minHeight: '80vh' }}>
            <div style={{ marginBottom: '2.5rem' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📊 Price Trend Analysis</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Track real estate price movements across top Indian cities.</p>
            </div>

            {/* Location Selector */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                {locations.map(loc => (
                    <button
                        key={loc}
                        onClick={() => setSelectedLocation(loc)}
                        className={`btn ${selectedLocation === loc ? 'btn-primary' : 'btn-secondary'}`}
                        style={{ padding: '0.6rem 1.2rem' }}
                    >
                        <MapPin size={16} /> {loc}
                    </button>
                ))}
            </div>

            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                <div style={{ background: 'white', padding: '1.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 500 }}>Price per Sq.Ft</span>
                        <DollarSign size={20} color="var(--primary)" />
                    </div>
                    <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--dark)' }}>₹{latestPrice.toLocaleString('en-IN')}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: isUp ? '#10B981' : '#EF4444', fontSize: '0.875rem', fontWeight: 600, marginTop: '0.5rem' }}>
                        {isUp ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                        {isUp ? '+' : ''}{priceChange}% this year
                    </div>
                </div>

                <div style={{ background: 'white', padding: '1.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 500 }}>YoY Growth</span>
                        <BarChart3 size={20} color="var(--secondary)" />
                    </div>
                    <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--dark)' }}>+{sqft.change}%</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#10B981', fontSize: '0.875rem', fontWeight: 600, marginTop: '0.5rem' }}>
                        <ArrowUpRight size={16} /> Year over Year
                    </div>
                </div>

                <div style={{ background: 'white', padding: '1.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 500 }}>Active Listings</span>
                        <BarChart3 size={20} color="#F59E0B" />
                    </div>
                    <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--dark)' }}>{data[data.length - 1].listings}</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '0.5rem' }}>In {selectedLocation}</div>
                </div>
            </div>

            {/* Charts Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
                <div style={{ background: 'white', padding: '2rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
                    <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Price per Sq.Ft Trend (12 Months)</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={data}>
                            <defs>
                                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                            <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 12 }} />
                            <YAxis tickFormatter={(val) => `₹${(val / 1000).toFixed(0)}K`} tick={{ fill: '#64748B', fontSize: 12 }} />
                            <Tooltip formatter={(val) => [`₹${val.toLocaleString('en-IN')}/sq.ft`, 'Price']} contentStyle={{ borderRadius: '0.75rem', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                            <Area type="monotone" dataKey="avgPrice" stroke="#4F46E5" strokeWidth={3} fill="url(#colorPrice)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                <div style={{ background: 'white', padding: '2rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
                    <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Monthly Listings Volume</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                            <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 12 }} />
                            <YAxis tick={{ fill: '#64748B', fontSize: 12 }} />
                            <Tooltip contentStyle={{ borderRadius: '0.75rem', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                            <Bar dataKey="listings" fill="#10B981" radius={[6, 6, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Market Insights */}
            <div style={{ background: 'linear-gradient(135deg, #4F46E5, #7C3AED)', padding: '2.5rem', borderRadius: 'var(--radius-xl)', color: 'white' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'white' }}>📈 Market Insights — {selectedLocation}</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                    <div>
                        <div style={{ opacity: 0.8, fontSize: '0.875rem', marginBottom: '0.25rem' }}>Market Status</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>🔥 Seller's Market</div>
                    </div>
                    <div>
                        <div style={{ opacity: 0.8, fontSize: '0.875rem', marginBottom: '0.25rem' }}>Avg Days on Market</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>45 Days</div>
                    </div>
                    <div>
                        <div style={{ opacity: 0.8, fontSize: '0.875rem', marginBottom: '0.25rem' }}>Best Time to Buy</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>Jan — Mar</div>
                    </div>
                    <div>
                        <div style={{ opacity: 0.8, fontSize: '0.875rem', marginBottom: '0.25rem' }}>Forecast (Next 6 mo)</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>↗ +8.5% Expected</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PriceTrends;
