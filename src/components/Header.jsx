import React, { useState, useEffect } from 'react';
import { Menu, X, Cpu } from 'lucide-react';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'Services', href: '#services' },
        { name: 'About', href: '#about' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[rgba(10,14,23,0.9)] backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'
                }`}
            style={{
                backgroundColor: isScrolled ? 'rgba(10, 14, 23, 0.9)' : 'transparent',
                backdropFilter: isScrolled ? 'blur(10px)' : 'none',
                padding: isScrolled ? '1rem 0' : '1.5rem 0',
                transition: 'all 0.3s ease',
                boxShadow: isScrolled ? '0 4px 20px rgba(0,0,0,0.5)' : 'none'
            }}
        >
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative' }}>
                <a href="#" className="logo" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-primary)' }}>
                    <Cpu size={32} color="var(--accent-cyan)" />
                    <span style={{ letterSpacing: '1px' }}>CEPHEUS</span>
                </a>

                {/* Desktop Nav */}
                <nav className="desktop-nav" style={{ display: 'none' }}>
                    <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none' }}>
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    style={{
                                        fontSize: '0.9rem',
                                        fontWeight: '500',
                                        textTransform: 'uppercase',
                                        letterSpacing: '1px',
                                        color: 'var(--text-primary)',
                                        opacity: 0.8,
                                    }}
                                    onMouseEnter={(e) => (e.target.style.opacity = '1', e.target.style.color = 'var(--accent-cyan)')}
                                    onMouseLeave={(e) => (e.target.style.opacity = '0.8', e.target.style.color = 'var(--text-primary)')}
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className="mobile-toggle"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    style={{ color: 'var(--text-primary)', display: 'block', zIndex: 60 }} // Ensure high z-index
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Nav */}
            {isMobileMenuOpen && (
                <div
                    className="mobile-nav"
                    style={{
                        position: 'absolute',
                        top: '100%',
                        left: '0',
                        width: '100%',
                        background: 'rgba(10, 14, 23, 0.98)',
                        backdropFilter: 'blur(10px)',
                        padding: '2rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1.5rem',
                        borderBottom: '1px solid var(--glass-border)',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                        zIndex: 55
                    }}
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            style={{
                                fontSize: '1.2rem',
                                fontWeight: '600',
                                color: 'var(--text-primary)',
                                textAlign: 'center',
                                padding: '0.5rem',
                                borderBottom: '1px solid rgba(255,255,255,0.05)'
                            }}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>
            )}

            <style>{`
        @media (min-width: 768px) {
          .desktop-nav { display: block !important; }
          .mobile-toggle { display: none !important; }
        }
      `}</style>
        </header>
    );
};

export default Header;
