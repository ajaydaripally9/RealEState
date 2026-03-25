import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, RotateCcw, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';

// Mock panoramic images for virtual tour
const tourImages = {
    1: [
        { id: 'living', label: 'Living Room', url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000', description: 'Spacious living room with panoramic views' },
        { id: 'kitchen', label: 'Kitchen', url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=2000', description: 'Modern chef kitchen with marble countertops' },
        { id: 'bedroom', label: 'Master Bedroom', url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=2000', description: 'Luxurious master bedroom suite' },
        { id: 'bathroom', label: 'Bathroom', url: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=2000', description: 'Spa-inspired ensuite bathroom' },
        { id: 'exterior', label: 'Exterior', url: 'https://images.unsplash.com/photo-1613490905146-24876378eeb0?q=80&w=2000', description: 'Property exterior with landscaped gardens' },
    ],
    2: [
        { id: 'living', label: 'Living Room', url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=2000', description: 'Open-plan living space' },
        { id: 'kitchen', label: 'Kitchen', url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=2000', description: 'Sleek modern kitchen' },
        { id: 'bedroom', label: 'Bedroom', url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2000', description: 'Cozy bedroom with city views' },
        { id: 'view', label: 'City View', url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2000', description: 'Stunning downtown skyline view' },
    ],
    3: [
        { id: 'living', label: 'Living Room', url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2000', description: 'Bright family living room' },
        { id: 'kitchen', label: 'Kitchen', url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=2000', description: 'Family kitchen with breakfast bar' },
        { id: 'garden', label: 'Garden', url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2000', description: 'Spacious backyard garden' },
        { id: 'bedroom', label: 'Bedroom', url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=2000', description: 'Primary bedroom suite' },
    ]
};

// Default tour for unknown IDs
const defaultTour = [
    { id: 'living', label: 'Living Room', url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000', description: 'Spacious living room' },
    { id: 'kitchen', label: 'Kitchen', url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=2000', description: 'Modern kitchen' },
    { id: 'bedroom', label: 'Bedroom', url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=2000', description: 'Master bedroom' },
];

const VirtualTour = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const images = tourImages[id] || defaultTour;
    const [currentIndex, setCurrentIndex] = useState(0);
    const [zoom, setZoom] = useState(1);
    const [dragStart, setDragStart] = useState(null);
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const [isFullscreen, setIsFullscreen] = useState(false);

    const current = images[currentIndex];

    const handleMouseDown = (e) => {
        setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
    };

    const handleMouseMove = (e) => {
        if (!dragStart) return;
        setOffset({
            x: e.clientX - dragStart.x,
            y: e.clientY - dragStart.y,
        });
    };

    const handleMouseUp = () => setDragStart(null);

    const resetView = () => {
        setZoom(1);
        setOffset({ x: 0, y: 0 });
    };

    const toggleFullscreen = () => setIsFullscreen(!isFullscreen);

    return (
        <div className="container animate-fade-in" style={{ padding: '2rem', maxWidth: '1400px' }}>
            <button
                onClick={() => navigate(-1)}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', marginBottom: '1.5rem', fontWeight: 500 }}
            >
                <ArrowLeft size={20} /> Back to property
            </button>

            <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📸 Virtual Property Tour</h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Explore every room — drag to pan, scroll to zoom</p>

            {/* Main Viewer */}
            <div style={{
                position: isFullscreen ? 'fixed' : 'relative',
                top: isFullscreen ? 0 : 'auto',
                left: isFullscreen ? 0 : 'auto',
                width: isFullscreen ? '100vw' : '100%',
                height: isFullscreen ? '100vh' : '550px',
                zIndex: isFullscreen ? 9999 : 1,
                borderRadius: isFullscreen ? 0 : 'var(--radius-xl)',
                overflow: 'hidden',
                background: '#0F172A',
                boxShadow: 'var(--shadow-xl)',
                cursor: dragStart ? 'grabbing' : 'grab',
                userSelect: 'none',
            }}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onWheel={(e) => {
                    e.preventDefault();
                    setZoom(prev => Math.max(1, Math.min(3, prev + (e.deltaY > 0 ? -0.1 : 0.1))));
                }}
            >
                <img
                    src={current.url}
                    alt={current.label}
                    draggable={false}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transform: `scale(${zoom}) translate(${offset.x / zoom}px, ${offset.y / zoom}px)`,
                        transition: dragStart ? 'none' : 'transform 0.2s ease',
                    }}
                />

                {/* Room Label Overlay */}
                <div style={{
                    position: 'absolute', bottom: '2rem', left: '2rem',
                    background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(10px)',
                    color: 'white', padding: '1rem 1.5rem', borderRadius: '1rem',
                }}>
                    <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>{current.label}</div>
                    <div style={{ fontSize: '0.875rem', opacity: 0.8 }}>{current.description}</div>
                </div>

                {/* Zoom Controls */}
                <div style={{
                    position: 'absolute', top: '1rem', right: '1rem',
                    display: 'flex', flexDirection: 'column', gap: '0.5rem',
                }}>
                    <button onClick={(e) => { e.stopPropagation(); setZoom(prev => Math.min(3, prev + 0.3)); }}
                        style={{ background: 'rgba(255,255,255,0.9)', border: 'none', padding: '0.75rem', borderRadius: '0.5rem', cursor: 'pointer' }}>
                        <ZoomIn size={20} />
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); setZoom(prev => Math.max(1, prev - 0.3)); }}
                        style={{ background: 'rgba(255,255,255,0.9)', border: 'none', padding: '0.75rem', borderRadius: '0.5rem', cursor: 'pointer' }}>
                        <ZoomOut size={20} />
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); resetView(); }}
                        style={{ background: 'rgba(255,255,255,0.9)', border: 'none', padding: '0.75rem', borderRadius: '0.5rem', cursor: 'pointer' }}>
                        <RotateCcw size={20} />
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); toggleFullscreen(); }}
                        style={{ background: 'rgba(255,255,255,0.9)', border: 'none', padding: '0.75rem', borderRadius: '0.5rem', cursor: 'pointer' }}>
                        <Maximize2 size={20} />
                    </button>
                </div>

                {/* Navigation Arrows */}
                <button onClick={(e) => { e.stopPropagation(); resetView(); setCurrentIndex(prev => Math.max(0, prev - 1)); }}
                    disabled={currentIndex === 0}
                    style={{
                        position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)',
                        background: 'rgba(255,255,255,0.9)', border: 'none', fontSize: '1.5rem',
                        padding: '1rem', borderRadius: '50%', cursor: 'pointer',
                        opacity: currentIndex === 0 ? 0.3 : 1,
                    }}>◀</button>
                <button onClick={(e) => { e.stopPropagation(); resetView(); setCurrentIndex(prev => Math.min(images.length - 1, prev + 1)); }}
                    disabled={currentIndex === images.length - 1}
                    style={{
                        position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)',
                        background: 'rgba(255,255,255,0.9)', border: 'none', fontSize: '1.5rem',
                        padding: '1rem', borderRadius: '50%', cursor: 'pointer',
                        opacity: currentIndex === images.length - 1 ? 0.3 : 1,
                    }}>▶</button>
            </div>

            {/* Thumbnail Strip */}
            <div style={{
                display: 'flex', gap: '1rem', marginTop: '1.5rem', overflowX: 'auto',
                padding: '0.5rem 0',
            }}>
                {images.map((img, i) => (
                    <div
                        key={img.id}
                        onClick={() => { setCurrentIndex(i); resetView(); }}
                        style={{
                            minWidth: '140px', height: '90px', borderRadius: '0.75rem',
                            overflow: 'hidden', cursor: 'pointer', position: 'relative',
                            border: i === currentIndex ? '3px solid var(--primary)' : '3px solid transparent',
                            opacity: i === currentIndex ? 1 : 0.6,
                            transition: 'all 0.3s ease',
                        }}
                    >
                        <img src={img.url} alt={img.label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <div style={{
                            position: 'absolute', bottom: 0, left: 0, right: 0,
                            background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                            color: 'white', padding: '0.25rem 0.5rem', fontSize: '0.75rem',
                            fontWeight: 600,
                        }}>{img.label}</div>
                    </div>
                ))}
            </div>

            {/* Tour Info */}
            <div style={{
                marginTop: '2rem', background: 'linear-gradient(135deg, #0F172A, #1E293B)',
                padding: '2rem', borderRadius: 'var(--radius-xl)', color: 'white',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem',
            }}>
                <div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>🏠 Interactive Virtual Tour</div>
                    <div style={{ opacity: 0.7, fontSize: '0.9rem' }}>Drag to pan • Scroll to zoom • Click thumbnails to switch rooms • Press fullscreen for immersive view</div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <span style={{ background: 'rgba(255,255,255,0.15)', padding: '0.5rem 1rem', borderRadius: '999px', fontSize: '0.875rem' }}>
                        Room {currentIndex + 1} of {images.length}
                    </span>
                    <span style={{ background: 'rgba(79,70,229,0.5)', padding: '0.5rem 1rem', borderRadius: '999px', fontSize: '0.875rem' }}>
                        Zoom: {Math.round(zoom * 100)}%
                    </span>
                </div>
            </div>
        </div>
    );
};

export default VirtualTour;
