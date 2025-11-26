import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" style={{ padding: '8rem 0', background: 'var(--bg-secondary)' }}>
            <div className="container">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '4rem',
                    alignItems: 'center'
                }}>
                    <div>
                        <h2 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '1.5rem' }}>Let's Build the Future Together</h2>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1.1rem' }}>
                            Ready to transform your business? Reach out to us for a consultation on how our AI and RPA solutions can help you achieve your goals.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ background: 'rgba(0, 243, 255, 0.1)', padding: '0.8rem', borderRadius: '50%', color: 'var(--accent-cyan)' }}>
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <h4 style={{ fontWeight: '600' }}>Email Us</h4>
                                    <p style={{ color: 'var(--text-secondary)' }}>contact@cepheus.tech</p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ background: 'rgba(157, 0, 255, 0.1)', padding: '0.8rem', borderRadius: '50%', color: 'var(--accent-purple)' }}>
                                    <Phone size={20} />
                                </div>
                                <div>
                                    <h4 style={{ fontWeight: '600' }}>Call Us</h4>
                                    <p style={{ color: 'var(--text-secondary)' }}>+1 (555) 123-4567</p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ background: 'rgba(255, 0, 170, 0.1)', padding: '0.8rem', borderRadius: '50%', color: '#ff00aa' }}>
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <h4 style={{ fontWeight: '600' }}>Visit Us</h4>
                                    <p style={{ color: 'var(--text-secondary)' }}>123 Innovation Dr, Tech City, TC 90210</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <form className="glass-panel" style={{ padding: '3rem' }}>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '2rem' }}>Send us a message</h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Name</label>
                                <input
                                    type="text"
                                    style={{
                                        width: '100%',
                                        padding: '1rem',
                                        background: 'rgba(255,255,255,0.05)',
                                        border: '1px solid var(--glass-border)',
                                        borderRadius: '0.5rem',
                                        color: 'white',
                                        outline: 'none'
                                    }}
                                    placeholder="John Doe"
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Email</label>
                                <input
                                    type="email"
                                    style={{
                                        width: '100%',
                                        padding: '1rem',
                                        background: 'rgba(255,255,255,0.05)',
                                        border: '1px solid var(--glass-border)',
                                        borderRadius: '0.5rem',
                                        color: 'white',
                                        outline: 'none'
                                    }}
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Message</label>
                                <textarea
                                    rows="4"
                                    style={{
                                        width: '100%',
                                        padding: '1rem',
                                        background: 'rgba(255,255,255,0.05)',
                                        border: '1px solid var(--glass-border)',
                                        borderRadius: '0.5rem',
                                        color: 'white',
                                        outline: 'none',
                                        resize: 'none'
                                    }}
                                    placeholder="Tell us about your project..."
                                />
                            </div>

                            <button type="button" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                                Send Message
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
