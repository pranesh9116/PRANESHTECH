import React from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const plans = [
    {
        name: 'Starter',
        price: 'Free',
        period: 'forever',
        desc: 'Perfect for individuals and small experiments.',
        color: '#7a7a9a',
        features: [
            '5 Projects',
            '3 Team Members',
            '1 GB Storage',
            'Community Support',
            'Basic Analytics',
        ],
        cta: 'Get Started',
        highlight: false,
    },
    {
        name: 'Pro',
        price: '$29',
        period: 'per month',
        desc: 'For growing teams that need more power.',
        color: '#6c63ff',
        features: [
            'Unlimited Projects',
            '25 Team Members',
            '50 GB Storage',
            'Priority Support',
            'Advanced Analytics',
            'Custom Domains',
            'API Access',
        ],
        cta: 'Start Free Trial',
        highlight: true,
    },
    {
        name: 'Enterprise',
        price: 'Custom',
        period: 'contact us',
        desc: 'For large organisations with custom needs.',
        color: '#00e5ff',
        features: [
            'Unlimited Everything',
            'Dedicated Account Manager',
            'SLA Guarantee',
            'Custom Integrations',
            'SSO & Advanced Auth',
            'On-premise Option',
            'Audit Logs',
        ],
        cta: 'Contact Sales',
        highlight: false,
    },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } } };

export default function PricingPage() {
    return (
        <section style={{ paddingTop: '7rem' }}>
            <div className="s-container">
                <motion.div
                    initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <div className="s-badge mb-4 mx-auto" style={{ width: 'fit-content' }}>
                        <Zap size={12} /> Pricing
                    </div>
                    <h1 className="s-display font-bold text-5xl text-white mb-4">
                        Simple, <span className="s-gradient-text">transparent</span> pricing
                    </h1>
                    <p className="text-lg max-w-xl mx-auto" style={{ color: '#7a7a9a' }}>
                        Choose the plan that works best for you. Upgrade or downgrade at any time.
                    </p>
                </motion.div>

                <motion.div
                    variants={container} initial="hidden" animate="show"
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start"
                >
                    {plans.map((plan) => (
                        <motion.div key={plan.name} variants={item}>
                            <div
                                className="s-card p-8 flex flex-col h-full relative overflow-hidden"
                                style={plan.highlight ? {
                                    borderColor: 'rgba(108,99,255,0.5)',
                                    background: 'rgba(108,99,255,0.06)',
                                    boxShadow: '0 0 60px rgba(108,99,255,0.12)',
                                } : {}}
                            >
                                {plan.highlight && (
                                    <div className="absolute top-0 left-0 right-0 h-0.5"
                                        style={{ background: 'linear-gradient(90deg,#6c63ff,#e040fb)' }} />
                                )}
                                {plan.highlight && (
                                    <div className="absolute top-6 right-6 s-badge" style={{ fontSize: '0.7rem' }}>
                                        Most Popular
                                    </div>
                                )}

                                <h3 className="text-lg font-semibold text-white mb-1">{plan.name}</h3>
                                <p className="text-sm mb-6" style={{ color: '#7a7a9a' }}>{plan.desc}</p>

                                <div className="mb-8">
                                    <span className="s-display font-bold text-4xl" style={{ color: plan.color }}>
                                        {plan.price}
                                    </span>
                                    <span className="text-sm ml-2" style={{ color: '#7a7a9a' }}>/ {plan.period}</span>
                                </div>

                                <ul className="space-y-3 mb-10 flex-1">
                                    {plan.features.map((f) => (
                                        <li key={f} className="flex items-start gap-3 text-sm" style={{ color: '#c0c0d0' }}>
                                            <Check size={16} style={{ color: plan.color, flexShrink: 0, marginTop: 2 }} />
                                            {f}
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    to="/stitch/contact"
                                    className={plan.highlight ? 's-btn-primary justify-center' : 's-btn-outline justify-center'}
                                >
                                    {plan.cta} <ArrowRight size={16} />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* FAQ teaser */}
                <motion.div
                    initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                    viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-center mt-20"
                >
                    <p className="text-sm" style={{ color: '#7a7a9a' }}>
                        Have questions?{' '}
                        <Link to="/stitch/contact" className="font-medium transition-colors duration-200"
                            style={{ color: '#6c63ff' }}
                            onMouseEnter={e => e.target.style.color = '#e040fb'}
                            onMouseLeave={e => e.target.style.color = '#6c63ff'}
                        >
                            Talk to our team →
                        </Link>
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
