import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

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

    return (
        <div className="min-h-screen bg-white flex flex-col">
            <Header />

            <main className="flex-grow">
                <Hero />
                <CourseMetrics />
                <CoursePresentation />
                <Differentials />
                <Competencies />
                <Curriculum />
                <TargetAudience />
                <FAQ />
                <FinalCTA />
            </main>

            <Footer />
        </div>
    );
}

export default App;
