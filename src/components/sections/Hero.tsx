
import LeadForm from '../forms/LeadForm';
import HeroBanner from '../../assets/HeroBanner.png';

function Hero() {
    return (
        <section className="ambient-pulse relative isolate overflow-hidden bg-integrado-deep text-white py-16 lg:py-24">

            {/* Imagem de fundo */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center"
                style={{
                    backgroundImage: `url(${HeroBanner})`,
                }}
            />

            {/* Degradê principal */}
            <div
                className="absolute inset-0 z-0 pointer-events-none"
                style={{
                    background: `
                        linear-gradient(
                            90deg,
                            rgba(34, 10, 68, 0.94) 0%,
                            rgba(64, 0, 114, 0.82) 28%,
                            rgba(75, 14, 143, 0.62) 48%,
                            rgba(89, 18, 172, 0.34) 68%,
                            rgba(151, 104, 242, 0.12) 85%,
                            rgba(151, 104, 242, 0.04) 100%
                        ),
                        linear-gradient(
                            135deg,
                            rgba(89, 18, 172, 0.20) 0%,
                            transparent 48%,
                            rgba(151, 104, 242, 0.16) 100%
                        )
                    `,
                    backdropFilter: 'blur(3px)',
                    WebkitBackdropFilter: 'blur(3px)',
                }}
            />

            {/* Camada de profundidade */}
            <div
                className="absolute inset-y-0 left-0 z-0 w-[65%] pointer-events-none"
                style={{
                    background: `
                        linear-gradient(
                            90deg,
                            rgba(34, 10, 68, 0.38) 0%,
                            rgba(64, 0, 114, 0.22) 55%,
                            transparent 100%
                        )
                    `,
                    filter: 'blur(35px)',
                    maskImage: 'linear-gradient(to right, black 0%, black 35%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to right, black 0%, black 35%, transparent 100%)',
                }}
            />

            {/* Elementos de luz e profundidade */}
            <div className="absolute -top-32 -left-32 z-0 w-96 h-96 rounded-full bg-integrado-vibrant/20 blur-3xl pointer-events-none animate-orb-1" />

            <div className="absolute bottom-0 left-1/3 z-0 w-80 h-80 rounded-full bg-integrado-primary/20 blur-3xl pointer-events-none animate-orb-2" />

            <div className="absolute bottom-0 right-1/4 z-0 w-80 h-80 rounded-full bg-integrado-primary/40 blur-3xl pointer-events-none animate-orb-1" />

            {/* Conteúdo */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

                    {/* Conteúdo principal */}
                    <div className="lg:col-span-7 space-y-6 reveal-on-scroll">

                        <span
                            className="inline-flex bg-integrado-vibrant px-4 py-2 rounded-full text-xs font-bold tracking-wider reveal-on-scroll"
                            style={{ transitionDelay: '100ms' }}
                        >
                            PÓS-GRADUAÇÃO LATO SENSU
                        </span>

                        <h1
                            className="text-4xl lg:text-6xl font-extrabold leading-tight reveal-on-scroll"
                            style={{ transitionDelay: '200ms' }}
                        >
                            Enfermagem em
                            <span className="text-integrado-lilac-intense">
                                {' '} Urgência e Emergencia
                            </span>
                        </h1>

                        <h3
                            className="text-1xl lg:text-2xl font-extrabold leading-tight reveal-on-scroll"
                            style={{ transitionDelay: '200ms' }}
                        >

                            Esteja preparado para decidir quando cada segundo importa.                             
                         </h3>
                        <p
                            className="text-lg text-white/80 leading-relaxed max-w-2xl reveal-on-scroll"
                            style={{ transitionDelay: '300ms' }}
                        >
                          Desenvolva competências clínicas, raciocínio e segurança para atuar em situações críticas.
                           Especialize-se em Urgência e Emergência com uma formação que integra conhecimento e prática profissiona
                        </p>

                        {/* Indicadores */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">

                            <div
                                className="card-hover reveal-on-scroll bg-white/10 border border-white/20 rounded-xl p-4 backdrop-blur-sm transition-all duration-300 hover:bg-white/15 hover:border-white/40"
                                style={{ transitionDelay: '100ms' }}
                            >
                                <p className="font-semibold text-sm"> 12 Meses</p>
                                <p className="text-xs text-white/60 mt-1">Duração</p>
                            </div>

                            <div
                                className="card-hover reveal-on-scroll bg-white/10 border border-white/20 rounded-xl p-4 backdrop-blur-sm transition-all duration-300 hover:bg-white/15 hover:border-white/40"
                                style={{ transitionDelay: '200ms' }}
                            >
                                <p className="font-semibold text-sm">Presencial</p>
                                <p className="text-xs text-white/60 mt-1">Modalidade</p>
                            </div>

                            <div
                                className="card-hover reveal-on-scroll bg-white/10 border border-white/20 rounded-xl p-4 backdrop-blur-sm transition-all duration-300 hover:bg-white/15 hover:border-white/40"
                                style={{ transitionDelay: '300ms' }}
                            >
                                <p className="font-semibold text-sm">Teoria e prática</p>
                                <p className="text-xs text-white/60 mt-1">
                                    Laboratórios e simulações realísticas
                                </p>
                            </div>

                        </div>

                        {/* Chamada para inscrição */}
                        <p
                            className="text-sm text-white/75 leading-relaxed pt-2 reveal-on-scroll"
                            style={{ transitionDelay: '400ms' }}
                        >
                            Dê o próximo passo na sua carreira. Amplie seu preparo profissional para os desafios da urgência e emergência.
                        </p>

                    </div>

                    {/* Formulário de interesse */}
                    <div
                        className="lg:col-span-5 reveal-on-scroll"
                        style={{ transitionDelay: '250ms' }}
                    >
                        <LeadForm />
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Hero;
