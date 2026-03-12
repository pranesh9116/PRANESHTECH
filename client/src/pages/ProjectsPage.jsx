import React from 'react';
import PortfolioSection from '../components/PortfolioSection';
import TestimonialsSection from '../components/TestimonialsSection';

export default function ProjectsPage() {
    return (
        <main className="bg-dark-900 pt-16">
            <PortfolioSection />
            <TestimonialsSection />
        </main>
    );
}
