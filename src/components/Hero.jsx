import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section
            id="home"
            style={{
                height: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
                paddingTop: '80px', // Offset for fixed header
            }}
        >
            {/* Background Elements */}
            <div
                style={{
                    position: 'absolute',
                    top: '0',
                    left: '0',
                    width: '100%',
                    height: '100%',
                    background: 'radial-gradient(circle at 50% 50%, rgba(157, 0, 255, 0.15) 0%, rgba(10, 14, 23, 0) 70%)',
                    zIndex: '-1',
                }}
            />
            <div
                style={{
                    position: 'absolute',
                    top: '20%',
                    right: '-10%',
                    width: '500px',
                    height: '500px',
                    background: 'var(--accent-cyan)',
                    filter: 'blur(150px)',
                    opacity: '0.1',
                    borderRadius: '50%',
                    zIndex: '-1',
                }}
            />

            <div className="container" style={{ textAlign: 'center', zIndex: '1' }}>
                <h1
                    style={{
                        fontSize: 'clamp(2.5rem, 8vw, 5rem)',
                        fontWeight: '800',
                        lineHeight: '1.1',
                        marginBottom: '1.5rem',
                        letterSpacing: '-0.02em',
                    }}
                >
                    Empowering the Future with <br />
                    <span className="gradient-text">AI & RPA Solutions</span>
                </h1>

                <p
                    style={{
                        fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                        color: 'var(--text-secondary)',
                        maxWidth: '600px',
                        margin: '0 auto 2.5rem',
                    }}
                >
                    Cepheus delivers cutting-edge software services, intelligent automation, and artificial intelligence to transform your business operations.
                </p>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <a href="#contact" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                        Get Started <ArrowRight size={20} />
                    </a>
                    <a
                        href="#services"
                        style={{
                            padding: '0.8rem 2rem',
                            borderRadius: '2rem',
                            border: '1px solid var(--glass-border)',
                            color: 'var(--text-primary)',
                            fontWeight: '600',
                            textTransform: 'uppercase',
                            letterSpacing: '1px',
                        }}
                    >
                        Learn More
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
