
import {
  BookOpen,
  HeartPulse,
  Activity,
  UsersRound,
  CheckCircle2,
} from 'lucide-react';

const differentials = [
  {
    icon: BookOpen,
    title: 'Conhecimento e Atualização Profissional',
    description:
      'Aprofundamento científico e atualização de conhecimentos para acompanhar as exigências da assistência em saúde.',
    highlight: 'Conhecimento que fortalece a atuação',
  },
  {
    icon: HeartPulse,
    title: 'Aprendizagem Experiencial',
    description:
      'Vivências práticas, simulações e atividades que aproximam o aprendizado dos desafios encontrados na rotina profissional.',
    highlight: 'Aprender fazendo',
  },
  {
    icon: Activity,
    title: 'Segurança e Tomada de Decisão',
    description:
      'Desenvolvimento do pensamento crítico, agilidade e confiança para lidar com situações que exigem respostas rápidas e assertivas.',
    highlight: 'Mais preparo para situações desafiadoras',
  },
  {
    icon: UsersRound,
    title: 'Cuidado Integrado e Humanizado',
    description:
      'Valorização da comunicação, colaboração multiprofissional e cuidado centrado nas necessidades do paciente.',
    highlight: 'Assistência com qualidade e humanização',
  },
];

function Differentials() {
  return (
    <section
      id="diferenciais"
      className="relative overflow-hidden bg-integrado-deep text-white py-20 lg:py-24"
    >
      {/* Iluminação ambiente */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-integrado-vibrant/20 blur-3xl pointer-events-none animate-orb-1" />

      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-integrado-lilac-intense/15 blur-3xl pointer-events-none animate-orb-2" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-integrado-primary/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">

        {/* Título */}
        <div className="max-w-3xl mx-auto text-center mb-14 reveal-on-scroll">

          <span className="text-integrado-lilac-light text-xs font-bold uppercase tracking-widest">
            Por que escolher esta formação?
          </span>

          <h2
            className="text-3xl lg:text-4xl font-bold mt-4 mb-5 reveal-on-scroll"
            style={{ transitionDelay: '120ms' }}
          >
            Prepare-se para os desafios da Enfermagem em Urgência e Emergência
          </h2>

          <p
            className="text-white/75 text-lg leading-relaxed reveal-on-scroll"
            style={{ transitionDelay: '220ms' }}
          >
            Uma formação que integra conhecimento científico, prática
            assistencial e desenvolvimento de habilidades para atuar
            com segurança em situações críticas.
          </p>

        </div>

        {/* Quatro diferenciais */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">

          {differentials.map((item, index) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="
                  card-hover reveal-on-scroll group
                  relative overflow-hidden
                  h-full min-h-[350px]
                  flex flex-col justify-between gap-6
                  p-6 rounded-2xl
                  bg-white/10 backdrop-blur-md
                  border border-white/15
                  transition-all duration-500 ease-out
                  hover:border-integrado-lilac-light/50
                  hover:bg-white/[0.16]
                  hover:shadow-2xl
                "
                style={{
                  transitionDelay: `${index * 120}ms`,
                }}
              >

                {/* Iluminação interna */}
                <div className="
                  absolute -top-20 -right-20
                  w-44 h-44 rounded-full
                  bg-integrado-lilac-intense/20
                  blur-3xl
                  opacity-0
                  group-hover:opacity-100
                  transition-opacity duration-700
                  pointer-events-none
                " />

                <div className="relative space-y-4">

                  {/* Ícone */}
                  <div className="
                    w-14 h-14 rounded-2xl
                    bg-integrado-vibrant/50
                    border border-white/15
                    flex items-center justify-center
                    text-integrado-lilac-light
                    transition-all duration-500
                    group-hover:scale-110
                    group-hover:-translate-y-1
                    group-hover:bg-integrado-vibrant/70
                    group-hover:shadow-lg
                  ">
                    <Icon
                      size={28}
                      strokeWidth={1.8}
                      className="transition-transform duration-500 group-hover:rotate-3"
                    />
                  </div>

                  <h3 className="
                    text-lg font-bold leading-snug
                    transition-colors duration-300
                    group-hover:text-integrado-lilac-light
                  ">
                    {item.title}
                  </h3>

                  <p className="text-sm text-white/75 leading-relaxed">
                    {item.description}
                  </p>

                </div>

                {/* Destaque final */}
                <div className="
                  relative flex items-start gap-2
                  text-integrado-lilac-light
                  text-sm font-semibold
                  transition-transform duration-300
                  group-hover:translate-x-1
                ">
                  <CheckCircle2
                    size={17}
                    className="shrink-0 mt-0.5"
                  />
                  <span>{item.highlight}</span>
                </div>

                {/* Linha inferior animada */}
                <div className="
                  absolute bottom-0 left-0
                  w-0 h-1
                  bg-integrado-lilac-intense
                  transition-all duration-500
                  group-hover:w-full
                " />

              </article>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Differentials;
