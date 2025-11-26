import React from 'react';
import { Cpu, Github, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={{ padding: '4rem 0 2rem', borderTop: '1px solid var(--glass-border)' }}>
            <div className="container">
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '2rem',
                    marginBottom: '3rem'
                }}>
                    <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-primary)' }}>
                        <Cpu size={32} color="var(--accent-cyan)" />
                        <span style={{ letterSpacing: '1px' }}>CEPHEUS</span>
                    </a>

                    <div style={{ display: 'flex', gap: '2rem' }}>
                        <a href="#" style={{ color: 'var(--text-secondary)' }}><Github size={24} /></a>
                        <a href="#" style={{ color: 'var(--text-secondary)' }}><Twitter size={24} /></a>
                        <a href="#" style={{ color: 'var(--text-secondary)' }}><Linkedin size={24} /></a>
                    </div>
                </div>

                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderTop: '1px solid var(--glass-border)',
                    paddingTop: '2rem',
                    flexWrap: 'wrap',
                    gap: '1rem',
                    color: 'var(--text-secondary)',
                    fontSize: '0.9rem'
                }}>
                    <p>&copy; {new Date().getFullYear()} Cepheus Technologies. All rights reserved.</p>
                    <div style={{ display: 'flex', gap: '2rem' }}>
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
