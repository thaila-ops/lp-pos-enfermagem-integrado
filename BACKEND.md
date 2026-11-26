# Backend de captação das landing pages

O servidor Node recebe os formulários em `POST /api/contatos`. A configuração atual reconhece a LP de Enfermagem em Urgência e Emergência; novas páginas devem ser incluídas na lista `courses` em `server/index.mjs`.

## Desenvolvimento local

1. Copie `.env.example` para `.env` (não inclua `.env` no Git).
2. Em um terminal, execute `npm run dev:api`.
3. Em outro, execute `npm run dev` e abra `http://localhost:3000`.

O proxy do Vite encaminha `/api` para o servidor local. Por padrão, o backend valida os dados e salva cada envio em `data/leads.ndjson`, uma linha JSON por cadastro. Esse arquivo fica dentro da pasta do projeto e está excluído do Git. O modo local não envia dados ao CRM.

Para consultar os envios, abra `data/leads.ndjson` com um editor de texto. Cada linha é um cadastro independente. O arquivo contém dados pessoais; use apenas dados fictícios, não compartilhe o arquivo e apague-o ao terminar os testes. A pasta e o arquivo são criados no primeiro envio válido.

O painel de consulta fica em `http://localhost:3000/leads.html`. Ele mostra os registros recebidos pela LP e atualiza a lista automaticamente. A consulta do backend é limitada ao próprio computador e fica indisponível quando a integração com o Rubeus está ativada.

## Rubeus

A integração permanece desligada até a instituição confirmar a URL-base, o canal e token, o tipo de evento, o código do curso e o código da oferta. Esses valores ficam em variáveis de ambiente do servidor, nunca no frontend. A API documenta `origem` e `token` no corpo JSON do cadastro; os códigos do evento/oferta vinculam o lead ao curso. Quando `RUBEUS_ENABLED=true`, os envios seguem ao CRM e não são acrescentados ao arquivo local.

Após as confirmações, configure as variáveis correspondentes no ambiente do servidor. Só então altere `RUBEUS_ENABLED` para `true`. Não use dados reais nos testes locais.

Para outras LPs, adicione um identificador e o nome do curso ao mapa `courses`. Cada landing page deve enviar o identificador aprovado, que o backend valida antes de encaminhar o lead.
