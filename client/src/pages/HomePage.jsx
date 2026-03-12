import React from 'react';
import HeroSection from '../components/HeroSection';
import StatsSection from '../components/StatsSection';
import TeamSection from '../components/TeamSection';
import TestimonialsSection from '../components/TestimonialsSection';
import ProposalSection from '../components/ProposalSection';

export default function HomePage() {
    return (
        <main className="bg-dark-900">
            <HeroSection />
            <ProposalSection />
            <StatsSection />
            <TeamSection />
            <TestimonialsSection />
        </main>
    );
}
