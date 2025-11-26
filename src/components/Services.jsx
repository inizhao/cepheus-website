import React from 'react';
import { Code, Bot, Brain, ArrowRight } from 'lucide-react';

const services = [
    {
        icon: <Code size={40} />,
        title: 'Software Services',
        description: 'Custom software development tailored to your business needs. We build scalable, secure, and high-performance applications.',
        color: '#00f3ff'
    },
    {
        icon: <Bot size={40} />,
        title: 'RPA Solutions',
        description: 'Automate repetitive tasks and streamline workflows with our Robot Process Automation strategies. Increase efficiency and reduce errors.',
        color: '#9d00ff'
    },
    {
        icon: <Brain size={40} />,
        title: 'AI Integration',
        description: 'Leverage the power of Artificial Intelligence to gain insights, predict trends, and enhance decision-making processes.',
        color: '#ff00aa'
    }
];

const Services = () => {
    return (
        <section id="services" style={{ padding: '8rem 0', position: 'relative' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '1rem' }}>Our Expertise</h2>
                    <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                        We combine technical excellence with innovative thinking to deliver solutions that drive growth.
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="glass-panel"
                            style={{
                                padding: '2.5rem',
                                transition: 'transform 0.3s ease',
                                cursor: 'pointer',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'flex-start',
                                gap: '1.5rem'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <div style={{
                                color: service.color,
                                background: `rgba(255,255,255,0.05)`,
                                padding: '1rem',
                                borderRadius: '1rem'
                            }}>
                                {service.icon}
                            </div>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: '600' }}>{service.title}</h3>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>{service.description}</p>
                            <a href="#" style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                color: service.color,
                                fontWeight: '600',
                                marginTop: 'auto'
                            }}>
                                Learn more <ArrowRight size={16} />
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
