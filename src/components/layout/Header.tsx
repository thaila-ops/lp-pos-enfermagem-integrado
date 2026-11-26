import { useState } from 'react';
import logoIntegrado from '../../assets/logoIntegrado.png';

const navigation = [
    { label: 'O curso', href: '#curso' },
    { label: 'Diferenciais', href: '#diferenciais' },
    { label: 'Competências', href: '#competencias' },
    { label: 'Público-alvo', href: '#publico-alvo' },
    { label: 'Matriz curricular', href: '#matriz-curricular' },
    { label: 'Professores', href: '#corpo-docente' },
    { label: 'FAQ', href: '#faq' },
];

function Header({ onOpenInscricao }: { onOpenInscricao: () => void }) {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-lg border-b border-gray-100">

            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                <a href="#" className="flex items-center">
                    <img
                        src={logoIntegrado}
                        alt="Centro Universitário Integrado"
                        className="h-10 w-auto object-contain"
                    />
                </a>
                <nav className="hidden md:flex items-center gap-6">
                    {navigation.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className="text-sm font-medium text-gray-700 hover:text-integrado-vibrant transition-colors"
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                <a
                    href="#inscricao"
                    onClick={(event) => {
                        event.preventDefault();
                        onOpenInscricao();
                    }}
                    className="hidden md:inline-flex bg-integrado-primary text-white px-5 py-3 rounded-lg text-sm font-semibold hover:bg-integrado-vibrant transition-colors"
                >
                    Inscreva-se
                </a>

                <button
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden text-integrado-dark font-semibold px-3 py-2 rounded-lg hover:bg-integrado-lavender transition-colors"
                    aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                >
                    {menuOpen ? 'Fechar' : 'Menu'}
                </button>

            </div>

            {menuOpen && (
                <nav
                    id="mobile-navigation"
                    className="md:hidden bg-white border-t border-gray-100 shadow-lg px-6 py-5 flex flex-col gap-1"
                >

                    {navigation.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            onClick={() => setMenuOpen(false)}
                            className="text-sm font-medium text-integrado-dark py-3 px-3 rounded-lg hover:bg-integrado-lavender transition-colors"
                        >
                            {item.label}
                        </a>
                    ))}

                    <a
                        href="#inscricao"
                        onClick={(event) => {
                            event.preventDefault();
                            setMenuOpen(false);
                            onOpenInscricao();
                        }}
                        className="mt-3 bg-integrado-primary text-white text-center px-5 py-4 rounded-lg font-semibold hover:bg-integrado-vibrant transition-colors"
                    >
                        Inscreva-se
                    </a>

                </nav>
            )}

        </header>
    );
}

export default Header;
