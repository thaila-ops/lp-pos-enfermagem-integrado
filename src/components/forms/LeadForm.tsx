
import { useState } from 'react';

function LeadForm({ id = 'inscricao' }: { id?: string }) {
  const [form, setForm] = useState({
    nome: '',
    email: '',
    whatsapp: '',
    graduacao: '',
    consentimento: false,
  });

  const [feedback, setFeedback] = useState('');
  const [enviando, setEnviando] = useState(false);

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value, type } = event.target;

    setForm((current) => ({
      ...current,
      [name]:
        type === 'checkbox'
          ? (event.target as HTMLInputElement).checked
          : value,
    }));

    setFeedback('');
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!form.consentimento) {
      setFeedback('É necessário autorizar o contato para continuar.');
      return;
    }

    setEnviando(true);
    setFeedback('');

    try {
      const query = new URLSearchParams(window.location.search);
      const utm = Object.fromEntries(
        ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']
          .map((key) => [key, query.get(key) ?? ''])
      );

      const response = await fetch('/api/contatos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'same-origin',
        cache: 'no-store',
        body: JSON.stringify({
          ...form,
          cursoSlug: 'enfermagem-urgencia-emergencia',
          pagina: window.location.href,
          ...utm,
        }),
      });

      if (!response.ok) {
        throw new Error('Não foi possível enviar seus dados.');
      }

      const result = await response.json();

      setForm({
        nome: '',
        email: '',
        whatsapp: '',
        graduacao: '',
        consentimento: false,
      });

      setFeedback(
        result.mode === 'local'
          ? 'Cadastro salvo localmente para desenvolvimento. Nenhum dado foi enviado ao CRM.'
          : 'Recebemos seu interesse! Nossa equipe entrará em contato.'
      );
    } catch {
      setFeedback(
        'Não foi possível enviar seus dados neste momento. Tente novamente mais tarde.'
      );
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div
      id={id}
      className="bg-white text-integrado-dark rounded-2xl shadow-2xl border border-integrado-lilac-light/60 p-6 lg:p-8"
    >
      <div className="space-y-3 mb-7">
        <span className="text-integrado-vibrant text-xs font-bold uppercase tracking-widest">
          Fale com nossa equipe
        </span>

        <h2 className="text-2xl lg:text-3xl font-extrabold">
          Dê o próximo passo na sua carreira
        </h2>

        <p className="text-sm text-gray-600 leading-relaxed">
          Preencha seus dados para receber informações sobre a
          Pós-graduação em Enfermagem em Urgência e Emergência.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label htmlFor="nome" className="block text-sm font-semibold mb-2">
            Nome completo
          </label>
          <input
            id="nome"
            name="nome"
            type="text"
            autoComplete="name"
            value={form.nome}
            onChange={handleChange}
            placeholder="Seu nome e sobrenome"
            required
            maxLength={150}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-integrado-lilac-intense transition"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold mb-2">
            E-mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Seu melhor e-mail"
            required
            maxLength={254}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-integrado-lilac-intense transition"
          />
        </div>

        <div>
          <label htmlFor="whatsapp" className="block text-sm font-semibold mb-2">
            WhatsApp
          </label>
          <input
            id="whatsapp"
            name="whatsapp"
            type="tel"
            autoComplete="tel"
            value={form.whatsapp}
            onChange={handleChange}
            placeholder="(00) 00000-0000"
            required
            maxLength={20}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-integrado-lilac-intense transition"
          />
        </div>

        <div>
          <label htmlFor="graduacao" className="block text-sm font-semibold mb-2">
            Qual é sua situação em relação à graduação em Enfermagem?
          </label>
          <select
            id="graduacao"
            name="graduacao"
            value={form.graduacao}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm bg-white outline-none focus:ring-2 focus:ring-integrado-lilac-intense transition"
          >
            <option value="">Selecione sua formação</option>
            <option value="Sim">Já sou graduado(a) em Enfermagem</option>
            <option value="Graduando">Estou cursando Enfermagem</option>
            <option value="Não">Não sou graduado(a) em Enfermagem</option>
          </select>
        </div>

        <label className="flex items-start gap-3 text-xs text-gray-600 leading-relaxed">
          <input
            type="checkbox"
            name="consentimento"
            checked={form.consentimento}
            onChange={handleChange}
            required
            className="mt-1 accent-integrado-primary"
          />

          <span>
            Autorizo o Grupo Integrado a entrar em contato por e-mail e
            WhatsApp sobre cursos. Posso cancelar a qualquer momento.
          </span>
        </label>

        <button
          type="submit"
          disabled={enviando}
          className="shimmer-button button-interactive w-full bg-integrado-primary text-white font-bold px-6 py-4 rounded-lg hover:bg-integrado-vibrant disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
        >
          {enviando ? 'Enviando...' : 'Quero receber informações'}
        </button>

        <p className="text-xs text-center text-gray-500 leading-relaxed">
          Seus dados estão seguros e serão tratados conforme a{' '}
          <a
            href="https://www.grupointegrado.br/politicas-de-privacidade"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold hover:text-integrado-primary transition-colors"
          >
            Política de Privacidade
          </a>.
        </p>

        {feedback && (
          <p
            role="status"
            aria-live="polite"
            className="bg-integrado-lavender text-integrado-deep rounded-lg p-4 text-sm leading-relaxed"
          >
            {feedback}
          </p>
        )}

      </form>
    </div>
  );
}

export default LeadForm;
