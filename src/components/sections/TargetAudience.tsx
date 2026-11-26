
import Profhoney from '../../assets/Prof.honey.jpeg';

function TargetAudience() {
  return (
    <section
      id="publico-alvo"
      className="w-full py-20 lg:py-24 bg-integrado-lavender/40"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 reveal-on-scroll">
          <span className="text-integrado-vibrant text-xs font-bold uppercase tracking-widest">
            Coordenação acadêmica
          </span>

          <h2 className="text-3xl lg:text-4xl text-integrado-dark font-bold">
            Experiência profissional e conhecimento a serviço da sua formação
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed">
            Uma coordenação que une conhecimento acadêmico, experiência
            em urgência e emergência e atuação estratégica na gestão da saúde.
          </p>
        </div>

        <div className="max-w-5xl mx-auto reveal-on-scroll">
          <article className="bg-white rounded-2xl border border-integrado-lilac-light/60 shadow-sm p-6 md:p-10 grid grid-cols-1 md:grid-cols-5 gap-8 items-stretch">

            {/* Fotografia */}
            <div className="md:col-span-2 flex justify-center md:justify-start md:self-stretch">

              <img
                src={Profhoney}
                alt="Dr. Roney Alan Nogueira, coordenador acadêmico"
                className="w-48 h-56 md:w-[280px] md:h-full md:min-h-[420px] object-cover object-top rounded-xl"
              />

            </div>

            {/* Informações acadêmicas */}
            <div className="md:col-span-3 space-y-5">

              <div className="space-y-2">
                <span className="text-integrado-vibrant text-xs font-bold uppercase tracking-widest">
                  Coordenação Acadêmica
                </span>

                <h3 className="text-2xl font-bold text-integrado-dark">
                  Dr. Roney Alan Nogueira
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  Enfermeiro, consultor e gestor na área da saúde,
                  com trajetória profissional dedicada à gestão de
                  serviços, qualificação da assistência e desenvolvimento
                  de equipes e instituições de saúde.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-bold uppercase tracking-wider text-integrado-dark">
                  Formação acadêmica
                </h4>

                <ul className="space-y-3 text-sm text-gray-600 leading-relaxed">
                  <li>
                    <strong className="text-integrado-dark">Graduação:</strong>
                    {' '}Enfermagem pelo Centro Educacional Integrado (2012).
                  </li>

                  <li>
                    <strong className="text-integrado-dark">Especialização:</strong>
                    {' '}Urgência e Emergência (2016).
                  </li>

                  <li>
                    <strong className="text-integrado-dark">Mestrado:</strong>
                    {' '}Promoção da Saúde pela Unicesumar (2020).
                  </li>

                  <li>
                    <strong className="text-integrado-dark">Doutorado:</strong>
                    {' '}Promoção da Saúde pela Unicesumar (2024).
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-bold uppercase tracking-wider text-integrado-dark">
                  Atuação profissional
                </h4>

                <p className="text-sm text-gray-600 leading-relaxed">
                  Atualmente, é Coordenador de Área dos Cursos da Saúde
                  no Centro Educacional Integrado e Consultor em Saúde
                  na Otimizza Consultoria. Atua no desenvolvimento de
                  projetos, treinamentos e estratégias voltadas à
                  qualificação da assistência, gestão de processos e
                  fortalecimento dos serviços de saúde.
                </p>

                <p className="text-sm text-gray-600 leading-relaxed">
                  Sua experiência em gestão em saúde e urgência e
                  emergência está associada à promoção da qualidade,
                  segurança e eficiência dos serviços, contribuindo
                  para o desenvolvimento das equipes e a melhoria
                  contínua da assistência.
                </p>
              </div>

            </div>
          </article>
        </div>

      </div>
    </section>
  );
}

export default TargetAudience;
