
import {
  ClipboardCheck,
  Activity,
  Brain,
  UsersRound,
} from 'lucide-react';

const subjects = [
  {
    icon: ClipboardCheck,
    title: 'Atendimento ao paciente crítico e protocolos assistenciais',
  },
  {
    icon: Activity,
    title: 'Simulação realística e treinamento de habilidades',
  },
  {
    icon: Brain,
    title: 'Raciocínio clínico e tomada de decisão',
  },
  {
    icon: UsersRound,
    title: 'Comunicação, liderança e trabalho multiprofissional',
  },
];

function Curriculum() {
  return (
    <section
      id="matriz-curricular"
      className="w-full py-20 lg:py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-10">

        {/* Apresentação */}
        <div className="max-w-3xl mx-auto text-center reveal-on-scroll space-y-4">

          <span className="text-integrado-vibrant text-xs font-bold uppercase tracking-widest">
            Eixos de formação
          </span>

          <h2
            className="text-3xl lg:text-4xl text-integrado-dark font-bold reveal-on-scroll"
            style={{ transitionDelay: '120ms' }}
          >
            Conhecimentos essenciais para atuar em urgência e emergência
          </h2>

          <p
            className="text-lg text-gray-600 leading-relaxed reveal-on-scroll"
            style={{ transitionDelay: '220ms' }}
          >
            Uma formação que integra protocolos atualizados, prática
            assistencial e desenvolvimento de competências para a tomada
            de decisão em situações críticas.
          </p>

        </div>

        {/* Eixos de formação */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto">

          {subjects.map((subject, index) => {
            const Icon = subject.icon;

            return (
              <article
                key={subject.title}
                className="
                  reveal-on-scroll card-hover group
                  relative overflow-hidden
                  flex items-center gap-4
                  bg-integrado-lavender/40
                  p-5 rounded-xl
                  border border-integrado-lilac-light/60
                  transition-all duration-500
                  hover:bg-integrado-lavender/70
                  hover:border-integrado-vibrant/40
                  hover:shadow-xl
                "
                style={{
                  transitionDelay: `${index * 120}ms`,
                }}
              >

                {/* Número */}
                <span className="
                  relative shrink-0
                  w-10 h-10 rounded-xl
                  flex items-center justify-center
                  bg-white
                  text-sm font-extrabold
                  text-integrado-lilac-intense
                  shadow-sm
                  transition-all duration-500
                  group-hover:bg-integrado-primary
                  group-hover:text-white
                  group-hover:scale-110
                ">
                  {String(index + 1).padStart(2, '0')}
                </span>

                {/* Conteúdo */}
                <div className="relative flex-1">
                  <h3 className="
                    text-base font-semibold
                    text-integrado-dark
                    transition-colors duration-300
                    group-hover:text-integrado-primary
                  ">
                    {subject.title}
                  </h3>
                </div>

                {/* Ícone */}
                <div className="
                  relative shrink-0
                  text-integrado-vibrant/60
                  transition-all duration-500
                  group-hover:text-integrado-primary
                  group-hover:scale-110
                  group-hover:-translate-y-1
                ">
                  <Icon size={23} strokeWidth={1.8} />
                </div>

                {/* Linha inferior */}
                <div className="
                  absolute bottom-0 left-0
                  w-0 h-1
                  bg-integrado-vibrant
                  transition-all duration-500
                  group-hover:w-full
                " />

              </article>
            );
          })}

        </div>

        {/* Chamada para inscrição */}
        <div className="reveal-on-scroll text-center space-y-4">

          <p className="text-gray-600">
            Quer conhecer mais sobre os conteúdos e a organização do curso?
            Fale com nossa equipe.
          </p>

          <a
      href="https://wa.me/554435182501?text=Olá! Gostaria de saber mais sobre a Pós-graduação em Enfermagem em Urgência e Emergência."
      target="_blank"
      rel="noopener noreferrer"
      className="
        shimmer-button button-interactive
        inline-flex items-center justify-center
        bg-integrado-deep text-white
        font-bold px-6 py-4 rounded-lg
        hover:opacity-90
        transition-all duration-300
        shadow-md hover:shadow-xl
      "
    >
      Fale com nossa equipe
</a>

        </div>

      </div>
    </section>
  );
}

export default Curriculum;
