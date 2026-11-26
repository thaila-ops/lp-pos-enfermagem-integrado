import EquipeEnfer from '../../assets/EquipeEnfer.png';

function Competencies() {
  return (
    <section
      id="competencias"
      className="w-full py-20 lg:py-24 bg-integrado-lavender/40"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Apresentação */}
        <div className="max-w-3xl mb-10 reveal-on-scroll">

          <span className="text-integrado-vibrant text-xs font-bold uppercase tracking-widest">
            Conhecimentos e competências
          </span>

          <h2
            className="text-3xl lg:text-4xl font-bold text-integrado-dark mt-4 mb-4 reveal-on-scroll"
            style={{ transitionDelay: '120ms' }}
          >
            Desenvolva competências para atuar em situações críticas
          </h2>

          <p
            className="text-gray-600 text-lg leading-relaxed reveal-on-scroll"
            style={{ transitionDelay: '220ms' }}
          >
            Conheça alguns dos principais conhecimentos e habilidades
            trabalhados ao longo da formação.
          </p>

        </div>

        {/* Foto em destaque */}
<div
  className="
    group relative
    rounded-3xl overflow-hidden
    bg-integrado-deep shadow-lg
    hover:shadow-2xl
    transition-shadow duration-500
  "
>
          <div className="grid grid-cols-1 lg:grid-cols-5">

            {/* Imagem */}
            <div className="
              lg:col-span-3
              image-zoom-container
              min-h-[260px] lg:min-h-[360px]
              overflow-hidden
            ">

              <img
                src={EquipeEnfer}
                alt="Profissionais de enfermagem em atividade de formação"
                className="
                  image-zoom
                  w-full h-full min-h-[260px] lg:min-h-[360px]
                  object-cover
                  transition-transform duration-700
                  group-hover:scale-105
                "
                loading="lazy"
              />

            </div>

            {/* Texto */}
            <div className="
              lg:col-span-2
              relative overflow-hidden
              flex flex-col justify-center
              p-7 lg:p-10 text-white
            ">

              <div className="
                absolute -top-20 -right-20
                w-52 h-52 rounded-full
                bg-integrado-vibrant/20
                blur-3xl
                pointer-events-none
                transition-opacity duration-700
                group-hover:opacity-100
              " />

              <div className="relative z-10">

                <span className="text-integrado-lilac-light text-xs font-bold uppercase tracking-widest">
                  Formação em enfermagem
                </span>

                <h3 className="text-2xl lg:text-3xl font-bold mt-4 leading-tight">
                  Conhecimento, prática e preparo para decisões que fazem a diferença.
                </h3>

                <p className="text-sm text-white/75 mt-4 leading-relaxed">
                  Uma formação que integra fundamentos científicos,
                  simulação realística e desenvolvimento de habilidades
                  para a assistência em urgência e emergência.
                </p>

                <div className="
                  mt-6 w-12 h-1 rounded-full
                  bg-integrado-lilac-intense
                  transition-all duration-500
                  group-hover:w-20
                " />

              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Competencies;