import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import LeadForm from './components/forms/LeadForm';

import Hero from './components/sections/Hero';
import CoursePresentation from './components/sections/CoursePresentation';
import Differentials from './components/sections/Differentials';
import Competencies from './components/sections/Competencies';
import Curriculum from './components/sections/Curriculum';
import TargetAudience from './components/sections/TargetAudience';
import FAQ from './components/sections/FAQ';
import FinalCTA from './components/sections/FinalCTA';

import CourseMetrics from './components/sections/CourseMetrics';

import useScrollReveal from './hooks/useScrollReveal';

function App() {
    useScrollReveal();
    const [isInscricaoOpen, setIsInscricaoOpen] = useState(false);

    useEffect(() => {
        if (!isInscricaoOpen) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setIsInscricaoOpen(false);
        };
        window.addEventListener('keydown', closeOnEscape);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', closeOnEscape);
        };
    }, [isInscricaoOpen]);

    const openInscricao = () => setIsInscricaoOpen(true);

    return (
        <div className="min-h-screen bg-white flex flex-col">
            <Header onOpenInscricao={openInscricao} />

            <main className="flex-grow">
                <Hero />
                <CourseMetrics />
                <CoursePresentation onOpenInscricao={openInscricao} />
                <Differentials />
                <Competencies />
                <Curriculum />
                <TargetAudience />
                <FAQ />
                <FinalCTA onOpenInscricao={openInscricao} />
            </main>

            <Footer onOpenInscricao={openInscricao} />

            {isInscricaoOpen && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-integrado-deep/75 p-4 backdrop-blur-sm"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) setIsInscricaoOpen(false);
                    }}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label="Formulário de inscrição"
                        className="relative my-auto max-h-[calc(100vh-2rem)] w-full max-w-xl overflow-y-auto rounded-2xl shadow-2xl"
                    >
                        <button
                            type="button"
                            onClick={() => setIsInscricaoOpen(false)}
                            aria-label="Fechar formulário"
                            className="absolute right-3 top-3 z-10 rounded-full bg-integrado-lavender p-2 text-integrado-deep transition hover:bg-integrado-lilac-light"
                        >
                            <X size={20} />
                        </button>
                        <LeadForm id="inscricao-popup" />
                    </div>
                </div>
            )}
        </div>
    );
}

export default App;
