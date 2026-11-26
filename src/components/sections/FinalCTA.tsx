
function FinalCTA({ onOpenInscricao }: { onOpenInscricao: () => void }) {
  return (
    <section className="ambient-pulse relative overflow-hidden bg-integrado-deep text-white py-20 lg:py-28">

      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-integrado-vibrant/20 blur-3xl pointer-events-none" />

      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-integrado-lilac-intense/20 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-12 text-center space-y-8 reveal-on-scroll">

        <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest text-integrado-lilac-light">
          Sua próxima etapa começa aqui
        </span>

        <h2 className="text-3xl lg:text-5xl font-extrabold leading-tight">
          Esteja preparado para fazer a diferença nos momentos que mais exigem de você.
        </h2>

        <p className="text-lg text-white/75 max-w-2xl mx-auto leading-relaxed">
          Aprimore seu raciocínio clínico, fortaleça suas habilidades
          e desenvolva mais segurança para atuar em situações de urgência
          e emergência. Invista em uma formação que integra conhecimento,
          prática e cuidado humanizado.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">

          <a
            href="#inscricao"
            onClick={(event) => {
              event.preventDefault();
              onOpenInscricao();
            }}
            className="shimmer-button w-full sm:w-auto inline-flex items-center justify-center bg-integrado-lilac-light text-integrado-deep font-bold px-8 py-4 rounded-lg hover:opacity-90 transition"
          >
            Quero saber mais sobre o curso
          </a>

          <a
            href="#faq"
            className="w-full sm:w-auto inline-flex items-center justify-center border border-white/30 text-white font-semibold px-8 py-4 rounded-lg hover:bg-white/10 transition"
          >
            Consultar dúvidas frequentes
          </a>

        </div>

      </div>
    </section>
  );
}

export default FinalCTA;
