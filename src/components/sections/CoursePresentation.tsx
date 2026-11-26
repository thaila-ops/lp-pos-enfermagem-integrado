
import EnfermagemImage from '../../assets/Enfermagem.png';

const pillars = [
  {
    number: 'MÓDULO I ',
    title: 'Fundamentos e Gestão ',
    description:
      'Desenvolvimento de conhecimentos fundamentais para a organização da assistência, gestão dos serviços de saúde e compreensão dos protocolos que orientam a atuação em urgência e emergência. ',
    badge: 'Fundamentação e gestão assistencial ',
  },
  {
    number: 'MÓDULO II',
    title: 'Avaliação e Assistência ',
    description:
      'Aprofundamento das competências de avaliação clínica, identificação de sinais de gravidade, classificação de riscos e condução dos primeiros cuidados ao paciente em situações de urgência. ',
    badge: 'Avaliação e tomada de decisão ',
  },
  {
    number: 'MÓDULO III',
    title: 'Assistência Especializada',
    description:
      'Desenvolvimento de competências para a assistência ao paciente em condições críticas, contemplando cuidados especializados, intervenções e atuação em diferentes cenários de urgência e emergência. ',
    badge: 'Qualificação do cuidado especializado ',
  },
  {
    number: 'MÓDULO IV',
    title: ' Prática Integrada',
    description:
      'Integração dos conhecimentos e habilidades desenvolvidos ao longo da formação por meio de atividades práticas, simulações e situações que aproximam o aprendizado dos desafios da assistência real.  ',
    badge: 'Qualificação do cuidado especializado ',
  },
];

function CoursePresentation({ onOpenInscricao }: { onOpenInscricao: () => void }) {
  return (
    <section id="curso" className="w-full py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-16">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Conteúdo da formação */}
          <div className="space-y-6 reveal-on-scroll">

            <span
              className="inline-block bg-integrado-lavender text-integrado-primary px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider"
              style={{ transitionDelay: '100ms' }}
            >
              Sobre a formação
            </span>

            <h2
              className="text-3xl lg:text-4xl font-bold text-integrado-dark reveal-on-scroll"
              style={{ transitionDelay: '180ms' }}
            >
              Conhecimento, prática e segurança para atuar em situações críticas.
            </h2>

            <p
              className="text-gray-600 leading-relaxed reveal-on-scroll"
              style={{ transitionDelay: '260ms' }}
            >
              A Pós-graduação em Enfermagem em Urgência e Emergência
              do Centro Universitário Integrado prepara profissionais
              para atuar com segurança, agilidade e decisão clínica
              em cenários de alta complexidade.
            </p>

            <p
              className="text-gray-600 leading-relaxed reveal-on-scroll"
              style={{ transitionDelay: '340ms' }}
            >
              A formação integra conhecimentos científicos, protocolos
              assistenciais, prática em laboratório e simulações realísticas.
              Também desenvolve competências como raciocínio clínico,
              comunicação, liderança e trabalho multiprofissional.
            </p>

            {/* Botões */}
            <div
              className="flex flex-col sm:flex-row gap-4 pt-2 reveal-on-scroll"
              style={{ transitionDelay: '420ms' }}
            >

              <a
                href="#matriz-curricular"
                className="
                  shimmer-button button-interactive
                  inline-flex items-center justify-center
                  bg-integrado-primary text-white
                  px-6 py-3 rounded-lg font-semibold
                  hover:bg-integrado-vibrant
                  transition-all duration-300
                  shadow-md hover:shadow-lg
                "
              >
                Conhecer a formação
              </a>

              <a
                href="#inscricao"
                onClick={(event) => {
                  event.preventDefault();
                  onOpenInscricao();
                }}
                className="
                  button-interactive
                  inline-flex items-center justify-center
                  bg-integrado-lavender text-integrado-primary
                  px-6 py-3 rounded-lg font-semibold
                  hover:bg-integrado-lilac-light
                  hover:shadow-md
                  transition-all duration-300
                "
              >
                Quero me inscrever
              </a>

            </div>
          </div>

          {/* Imagem de destaque */}
          <div
            className="relative reveal-on-scroll"
            style={{ transitionDelay: '200ms' }}
          >

            <div className="
              image-zoom-container
              aspect-[4/3]
              rounded-3xl overflow-hidden
              shadow-xl hover:shadow-2xl
              border border-integrado-lilac-light
              bg-integrado-deep
              transition-shadow duration-500
            ">

              <img
                src={EnfermagemImage}
                alt="Formação em Enfermagem em Urgência e Emergência"
                className="image-zoom w-full h-full object-cover"
                loading="lazy"
              />

            </div>

            {/* Informação sobreposta */}
            <div className="
              absolute bottom-5 left-5 right-5
              bg-white/95 backdrop-blur-md
              rounded-xl p-4
              shadow-lg
              border border-integrado-lilac-light
              flex items-center gap-3
              transition-all duration-300
              hover:-translate-y-1 hover:shadow-xl
            ">

              <div className="
                w-11 h-11 shrink-0
                rounded-full
                bg-integrado-lavender
                flex items-center justify-center
                text-integrado-primary text-xl
                transition-transform duration-300
                hover:scale-110
              ">
                ✓
              </div>

              <div>
                <h3 className="font-bold text-integrado-dark">
                  Formação prática e presencial
                </h3>

                <p className="text-xs text-gray-600 mt-1">
                  Conhecimento científico, simulação realística e
                  desenvolvimento de habilidades assistenciais.
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* Eixos de formação */}
       {/* Eixos de formação */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">

          {pillars.map((pillar, index) => (
            <article
              key={pillar.number}
              className="
                card-hover reveal-on-scroll group
                relative overflow-hidden
                p-6 rounded-2xl
                border border-integrado-lilac-light
                bg-integrado-lavender/40
                transition-all duration-500
                hover:bg-integrado-lavender/70
                hover:border-integrado-vibrant/40
                hover:shadow-xl
              "
              style={{
                transitionDelay: `${index * 120}ms`,
              }}
            >

              {/* Luz decorativa */}
              <div className="
                absolute -top-16 -right-16
                w-36 h-36 rounded-full
                bg-integrado-lilac-intense/10
                blur-3xl
                opacity-0
                group-hover:opacity-100
                transition-opacity duration-500
                pointer-events-none
              " />

              <span className="
                relative text-xs font-bold tracking-wider
                text-integrado-vibrant
                transition-colors duration-300
                group-hover:text-integrado-primary
              ">
                {pillar.number}
              </span>

              <h3 className="
                relative text-xl font-bold
                text-integrado-dark
                mt-4 mb-3
                transition-colors duration-300
                group-hover:text-integrado-primary
              ">
                {pillar.title}
              </h3>

              <p className="relative text-sm text-gray-600 leading-relaxed">
                {pillar.description}
              </p>

              <span className="
                relative inline-block mt-5
                text-xs font-bold
                text-integrado-primary
                bg-white px-3 py-2 rounded-full
                transition-all duration-300
                group-hover:bg-integrado-primary
                group-hover:text-white
              ">
                {pillar.badge}
              </span>

              {/* Linha inferior animada */}
              <div className="
                absolute bottom-0 left-0
                w-0 h-1
                bg-integrado-vibrant
                transition-all duration-500
                group-hover:w-full
              " />

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default CoursePresentation;
