import React from 'react';
import ServicesSection from '../components/ServicesSection';
import TechSection from '../components/TechSection';

export default function ServicesPage() {
    return (
        <main className="bg-dark-900 pt-16">
            <ServicesSection />
            <TechSection />
        </main>
    );
}
