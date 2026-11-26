
import {
  Clock3,
  BookOpen,
  Stethoscope,
  GraduationCap,
} from 'lucide-react';

const metrics = [
  {
    icon: Clock3,
    value: '360 horas',
    label: 'Carga horária',
    description: 'Total da formação',
  },
  {
    icon: BookOpen,
    value: '13 disciplinas',
    label: 'Matriz curricular',
    description: 'Conteúdos especializados',
  },
  {
    icon: Stethoscope,
    value: 'Práticas',
    label: 'Prática clínica',
    description: 'Práticas em hospital de Simulação realística aplicada a emergências',
  },
  {
    icon: GraduationCap,
    value: 'Estágio  ',
    label: 'Pós-graduação',
    description: 'Estágio supervisionado Aplicado nas UBS ',
  },
];

function CourseMetrics() {
  return (
    <section className="relative z-20 bg-white py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">

          {metrics.map((metric, index) => {
            const Icon = metric.icon;

            return (
              <article
                key={metric.label}
                className="
                  card-hover
                  reveal-on-scroll
                  group
                  relative
                  overflow-hidden
                  bg-integrado-lavender/40
                  border border-integrado-lilac-light/60
                  rounded-2xl
                  p-5 lg:p-7
                  text-center
                  transition-all duration-500 ease-out
                  hover:bg-integrado-lavender/70
                  hover:border-integrado-vibrant/40
                  hover:shadow-xl
                "
                style={{
                  transitionDelay: `${index * 120}ms`,
                }}
              >
                {/* Brilho decorativo no fundo */}
                <div
                  className="
                    absolute -top-12 -right-12
                    w-28 h-28
                    rounded-full
                    bg-integrado-lilac-intense/10
                    blur-2xl
                    opacity-0
                    group-hover:opacity-100
                    transition-opacity duration-500
                    pointer-events-none
                  "
                />

                {/* Ícone */}
                <div
                  className="
                    relative
                    w-12 h-12
                    mx-auto mb-4
                    rounded-xl
                    bg-white
                    flex items-center justify-center
                    text-integrado-primary
                    shadow-sm
                    transition-all duration-500
                    group-hover:scale-110
                    group-hover:-translate-y-1
                    group-hover:shadow-md
                    group-hover:bg-white
                  "
                >
                  <Icon
                    size={25}
                    strokeWidth={1.8}
                    className="transition-transform duration-500 group-hover:rotate-3"
                  />
                </div>

                {/* Indicador principal */}
                <p className="
                  relative
                  text-xl lg:text-2xl
                  font-extrabold
                  text-integrado-primary
                  transition-colors duration-300
                  group-hover:text-integrado-vibrant
                ">
                  {metric.value}
                </p>

                <h3 className="relative text-sm lg:text-base font-bold text-integrado-dark mt-2">
                  {metric.label}
                </h3>

                <p className="relative text-xs lg:text-sm text-gray-600 mt-2 leading-relaxed">
                  {metric.description}
                </p>

                {/* Linha decorativa */}
                <div
                  className="
                    absolute bottom-0 left-1/2
                    w-0 h-1
                    -translate-x-1/2
                    rounded-full
                    bg-integrado-vibrant
                    transition-all duration-500
                    group-hover:w-1/2
                  "
                />

              </article>
            );
          })}

        </div>
      </div>
    </section>
  );
}

export default CourseMetrics;
