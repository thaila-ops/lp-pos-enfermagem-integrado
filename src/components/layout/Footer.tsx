import logoIntegrado from '../../assets/PosIntegrado.png';

const Footer = ({ onOpenInscricao }: { onOpenInscricao: () => void }) => {
    return (
        <footer className="bg-integrado-deep text-white">
            <div className="max-w-7xl mx-auto px-6 py-12">

                <div className="flex flex-col md:flex-row justify-between gap-12">



                    <div className="flex flex-col items-start gap-4">
                        <a href="#" className="inline-flex items-center">
                            <img
                                src={logoIntegrado}
                                alt="Pós Integrado"
                                className="h-24 md:h-32 w-auto object-contain"
                            />
                        </a>

                        <p className="text-sm text-white/75">
                            Centro Universitário Integrado
                        </p>
                    </div>



                    <div>
                        <h3 className="font-semibold text-lg mb-5">
                            Navegação
                        </h3>

                        <nav className="flex flex-col gap-3 text-sm text-white/70">
                            <a href="#curso" className="hover:text-white transition-colors">
                                O curso
                            </a>

                            <a href="#diferenciais" className="hover:text-white transition-colors">
                                Diferenciais
                            </a>

                            <a href="#competencias" className="hover:text-white transition-colors">
                                Competências
                            </a>

                            <a href="#publico-alvo" className="hover:text-white transition-colors">
                                Público-alvo
                            </a>

                            <a href="#matriz-curricular" className="hover:text-white transition-colors">
                                Matriz curricular
                            </a>

                            <a href="#corpo-docente" className="hover:text-white transition-colors">
                                Professores
                            </a>

                            <a href="#faq" className="hover:text-white transition-colors">
                                Perguntas frequentes
                            </a>

                            <a
                                href="#inscricao"
                                onClick={(event) => {
                                    event.preventDefault();
                                    onOpenInscricao();
                                }}
                                className="hover:text-white transition-colors"
                            >
                                Quero saber mais
                            </a>
                        </nav>
                    </div>

                </div>

                {/* Direitos autorais */}
                <div className="border-t border-white/20 mt-10 pt-6">
                    <p className="text-xs text-white/60">
                        © {new Date().getFullYear()} Centro Universitário Integrado.
                        Todos os direitos reservados.
                    </p>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
