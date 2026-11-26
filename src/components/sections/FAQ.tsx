import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const questions = [
  {
    question: 'O curso é reconhecido pelo MEC?',
    answer:
      'A pós-graduação é uma formação lato sensu, ofertada conforme as normas educacionais vigentes. O Centro Universitário Integrado é responsável pela oferta e certificação do curso. Para informações específicas sobre a regularidade e a certificação desta turma, consulte nossa equipe.',
  },
  {
    question: 'Qual é a duração e a modalidade do curso?',
    answer:
      'A formação tem duração prevista de 18 a 24 meses e é realizada na modalidade presencial, combinando aulas teóricas, atividades práticas em laboratório e simulações realísticas.',
  },
  {
    question: 'Como funciona a parte prática da especialização?',
    answer:
      'A formação inclui atividades em laboratório, simulações realísticas, treinamentos de habilidades e discussão de casos. Essas experiências permitem exercitar condutas, desenvolver o raciocínio clínico e receber feedback durante o processo de aprendizagem.',
  },
  {
    question: 'Quais áreas de atuação são abordadas na formação?',
    answer:
      'O curso prepara profissionais para lidar com situações de urgência e emergência em diferentes cenários assistenciais, como pronto-socorro, pronto atendimento, unidades de terapia intensiva e atendimento pré-hospitalar.',
  },
  {
    question: 'O curso aborda protocolos e tecnologias utilizados na assistência?',
    answer:
      'Sim. A proposta contempla protocolos assistenciais atualizados, simulações realísticas de alta fidelidade e ferramentas digitais como apoio à decisão clínica, à monitorização e à organização das condutas.',
  },
  {
    question: 'A especialização é indicada para quem está começando na área?',
    answer:
      'A formação também pode ser interessante para profissionais recém-graduados que desejam iniciar sua trajetória com conhecimentos especializados, assim como para profissionais que já atuam em serviços de urgência e emergência e buscam atualização.',
  },
  {
    question: 'Quais são as formas de pagamento e opções de bolsa?',
    answer:
      'As condições de pagamento, parcelamento e disponibilidade de bolsas devem ser consultadas com a equipe comercial. Entre em contato para conhecer as condições vigentes para esta turma.',
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="relative w-full py-20 lg:py-24 bg-integrado-lavender/40 overflow-hidden"
    >
      {/* Elementos decorativos */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-integrado-lilac-light/30 rounded-full blur-3xl pointer-events-none" />

      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-integrado-lilac-light/30 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-12 space-y-12">

        {/* Cabeçalho */}
        <div className="text-center space-y-4">
          <span className="text-integrado-vibrant text-xs font-bold uppercase tracking-widest">
            Esclareça suas dúvidas
          </span>

          <h2 className="text-3xl lg:text-4xl text-integrado-dark font-bold">
            Perguntas Frequentes
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Saiba mais sobre a especialização, a experiência prática
            e as possibilidades de atuação em urgência e emergência.
          </p>
        </div>

        {/* Perguntas */}
        <div className="flex flex-col gap-4">

          {questions.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <article
                key={item.question}
                className={`
                  group relative
                  bg-white rounded-2xl
                  border overflow-hidden
                  transition-colors duration-300
                  ${
                    isOpen
                      ? 'border-integrado-vibrant/40 shadow-md'
                      : 'border-integrado-lilac-light/60 shadow-sm'
                  }
                `}
              >

                {/* Pergunta */}
                <button
                  type="button"
                  id={`faq-question-${index}`}
                  onClick={() =>
                    setOpenIndex((current) =>
                      current === index ? null : index
                    )
                  }
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  className={`
                    w-full p-5 lg:p-6
                    text-left
                    flex items-center justify-between gap-4
                    transition-colors duration-300
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-inset
                    focus-visible:ring-integrado-vibrant
                    ${
                      isOpen
                        ? 'bg-integrado-lavender/20'
                        : 'hover:bg-integrado-lavender/10'
                    }
                  `}
                >
                  <span
                    className={`
                      font-bold transition-colors duration-300
                      ${
                        isOpen
                          ? 'text-integrado-vibrant'
                          : 'text-integrado-dark'
                      }
                    `}
                  >
                    {item.question}
                  </span>

                  {/* Seta */}
                  <span
                    className={`
                      shrink-0 w-9 h-9 rounded-full
                      flex items-center justify-center
                      transition-all duration-300
                      ${
                        isOpen
                          ? 'bg-integrado-vibrant text-white rotate-180'
                          : 'bg-integrado-lavender/50 text-integrado-vibrant'
                      }
                    `}
                  >
                    <ChevronDown size={20} />
                  </span>

                </button>

                {/* Resposta */}
                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  hidden={!isOpen}
                >
                  <p className="
                    px-5 lg:px-6
                    pb-6 pt-2
                    text-sm text-gray-600
                    leading-relaxed
                  ">
                    {item.answer}
                  </p>
                </div>

                {/* Linha decorativa */}
                <div
                  className={`
                    h-0.5 bg-gradient-to-r
                    from-integrado-primary
                    via-integrado-vibrant
                    to-integrado-lilac
                    transition-all duration-500
                    ${
                      isOpen
                        ? 'w-full opacity-100'
                        : 'w-0 opacity-0'
                    }
                  `}
                />

              </article>
            );
          })}

        </div>

        {/* Chamada para contato */}
        <div className="text-center">

          <p className="text-sm text-gray-600 mb-4">
            Ainda tem dúvidas sobre a especialização?
          </p>

          <a
            href={`https://wa.me/554435182501?text=${encodeURIComponent(
              'Olá! Gostaria de saber mais sobre a Pós-graduação em Enfermagem em Urgência e Emergência.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center justify-center
              shimmer-button button-interactive
              bg-integrado-primary
              text-white font-bold
              px-6 py-3 rounded-lg
              hover:bg-integrado-vibrant
              transition-all duration-300
              shadow-md hover:shadow-lg
            "
          >
            Fale com nossa equipe
          </a>

        </div>

      </div>
    </section>
  );
}

export default FAQ;