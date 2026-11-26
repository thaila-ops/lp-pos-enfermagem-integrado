import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { appendFile, mkdir, readFile } from 'node:fs/promises';
from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(
    import.meta.url)), '..');

function loadLocalEnv() {
    try {
        const content = readFileSync(resolve(root, '.env'), 'utf8');
        for (const line of content.split(/\r?\n/)) {
            const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
            if (match && process.env[match[1]] === undefined) {
                process.env[match[1]] = match[2].replace(/^(["'])(.*)\1$/, '$2');
            }
        }
    } catch (error) {
        if (error.code !== 'ENOENT') throw error;
    }
}

loadLocalEnv();

const port = Number(process.env.PORT || 3001);
const allowedOrigins = new Set(
    (process.env.CORS_ORIGINS || 'http://localhost:3000')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
);
const courses = new Map([
    ['enfermagem-urgencia-emergencia', 'Pós-graduação em Enfermagem em Urgência e Emergência'],
]);
const maxBodyBytes = 16 * 1024;
const localLeadsPath = resolve(root, 'data', 'leads.ndjson');

function send(response, status, body, origin) {
    response.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
        ...(origin ? {
            'Access-Control-Allow-Origin': origin,
            'Vary': 'Origin',
        } : {}),
    });
    response.end(JSON.stringify(body));
}

async function readJson(request) {
    let size = 0;
    const chunks = [];
    for await (const chunk of request) {
        size += chunk.length;
        if (size > maxBodyBytes) throw Object.assign(new Error('Payload muito grande.'), { status: 413 });
        chunks.push(chunk);
    }
    try {
        return JSON.parse(Buffer.concat(chunks).toString('utf8'));
    } catch {
        throw Object.assign(new Error('JSON inválido.'), { status: 400 });
    }
}

function validateLead(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) return 'Dados inválidos.';
    const name = typeof data.nome === 'string' ? data.nome.trim() : '';
    const email = typeof data.email === 'string' ? data.email.trim() : '';
    const phone = typeof data.whatsapp === 'string' ? data.whatsapp.trim() : '';
    if (name.length < 2 || name.length > 150) return 'Informe um nome válido.';
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Informe um e-mail válido.';
    if (phone.length > 20 || phone.replace(/\D/g, '').length < 10) return 'Informe um telefone válido.';
    if (!['Sim', 'Não', 'Graduando'].includes(data.graduacao)) return 'Informe sua situação de graduação.';
    if (data.consentimento !== true) return 'O consentimento para contato é necessário.';
    if (!courses.has(data.cursoSlug)) return 'Curso não habilitado para esta integração.';
    for (const key of['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) {
        if (data[key] !== undefined && (typeof data[key] !== 'string' || data[key].length > 300)) {
            return 'Dados de campanha inválidos.';
        }
    }
    if (data.pagina !== undefined && (typeof data.pagina !== 'string' || data.pagina.length > 2000)) {
        return 'Endereço da página inválido.';
    }
    return null;
}

async function saveLocally(data) {
    await mkdir(resolve(root, 'data'), { recursive: true });
    const record = {
        recebidoEm: new Date().toISOString(),
        cursoSlug: data.cursoSlug,
        curso: courses.get(data.cursoSlug),
        nome: data.nome.trim(),
        email: data.email.trim(),
        whatsapp: data.whatsapp.trim(),
        graduacao: data.graduacao,
        consentimento: data.consentimento,
        pagina: typeof data.pagina === 'string' ? data.pagina.slice(0, 2000) : '',
        utm_source: data.utm_source || '',
        utm_medium: data.utm_medium || '',
        utm_campaign: data.utm_campaign || '',
        utm_content: data.utm_content || '',
        utm_term: data.utm_term || '',
    };
    await appendFile(localLeadsPath, `${JSON.stringify(record)}\n`, { encoding: 'utf8', flag: 'a' });
}

function isLoopbackRequest(request) {
    const address = request.socket.remoteAddress || '';
    return address === '127.0.0.1' || address === '::1' || address === '::ffff:127.0.0.1';
}

async function readLocalLeads() {
    try {
        const contents = await readFile(localLeadsPath, 'utf8');
        return contents.split(/\r?\n/).filter(Boolean).map((line) => JSON.parse(line)).reverse();
    } catch (error) {
        if (error.code === 'ENOENT') return [];
        throw error;
    }
}

async function forwardToRubeus(data) {
    const baseUrl = process.env.RUBEUS_API_BASE;
    const token = process.env.RUBEUS_TOKEN;
    const originCode = process.env.RUBEUS_ORIGIN;
    const eventType = process.env.RUBEUS_EVENT_TYPE;
    const courseCode = process.env.RUBEUS_COURSE_CODE;
    const offerCode = process.env.RUBEUS_OFFER_CODE;
    if (!baseUrl || !token || !originCode || !eventType || !courseCode || !offerCode) {
        throw new Error('Integração Rubeus habilitada sem configuração completa.');
    }

    const endpoint = new URL('/api/Contato/cadastro', baseUrl);
    const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(10000),
        body: JSON.stringify({
            nome: data.nome.trim(),
            emailPrincipal: data.email.trim(),
            telefonePrincipal: data.whatsapp.trim(),
            origem: Number(originCode),
            token,
            evento: {
                tipo: Number(eventType),
                codCurso: courseCode,
                codOferta: offerCode,
            },
        }),
    });

    const responseText = await response.text();
    let result;
    try {
        result = JSON.parse(responseText);
    } catch {
        throw new Error('Resposta inválida recebida da API Rubeus.');
    }
    if (!response.ok || result ? .success === false || result ? .resultado ? .success === false) {
        throw new Error('A API Rubeus não confirmou o cadastro.');
    }
}

const server = createServer(async(request, response) => {
    const requestOrigin = request.headers.origin;
    const allowedOrigin = requestOrigin && allowedOrigins.has(requestOrigin) ? requestOrigin : null;

    if (requestOrigin && !allowedOrigin) {
        send(response, 403, { error: 'Origem não autorizada.' });
        return;
    }
    if (request.method === 'OPTIONS' && request.url === '/api/contatos') {
        response.writeHead(204, {
            ...(allowedOrigin ? { 'Access-Control-Allow-Origin': allowedOrigin, 'Vary': 'Origin' } : {}),
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Max-Age': '600',
        });
        response.end();
        return;
    }
    if (request.method === 'GET' && request.url === '/api/health') {
        send(response, 200, { status: 'ok', mode: process.env.RUBEUS_ENABLED === 'true' ? 'rubeus' : 'local' }, allowedOrigin);
        return;
    }
    if (request.method === 'GET' && request.url === '/api/leads') {
        if (process.env.RUBEUS_ENABLED === 'true' || !isLoopbackRequest(request)) {
            send(response, 403, { error: 'Consulta disponível somente no ambiente local de desenvolvimento.' }, allowedOrigin);
            return;
        }
        try {
            send(response, 200, { leads: await readLocalLeads() }, allowedOrigin);
        } catch {
            send(response, 500, { error: 'Não foi possível ler os cadastros locais.' }, allowedOrigin);
        }
        return;
    }
    if (request.method !== 'POST' || request.url !== '/api/contatos') {
        send(response, 404, { error: 'Rota não encontrada.' }, allowedOrigin);
        return;
    }
    if (!String(request.headers['content-type'] || '').includes('application/json')) {
        send(response, 415, { error: 'Envie os dados em JSON.' }, allowedOrigin);
        return;
    }

    try {
        const data = await readJson(request);
        const validationError = validateLead(data);
        if (validationError) {
            send(response, 400, { error: validationError }, allowedOrigin);
            return;
        }

        if (process.env.RUBEUS_ENABLED === 'true') {
            await forwardToRubeus(data);
            send(response, 200, { success: true, mode: 'rubeus' }, allowedOrigin);
        } else {
            await saveLocally(data);
            send(response, 202, { success: true, mode: 'local' }, allowedOrigin);
        }
    } catch (error) {
        const status = error.status || 502;
        if (status !== 400 && status !== 413) {
            console.error('Falha no processamento do lead:', error.message);
        }
        send(response, status, { error: status === 502 ? 'Não foi possível encaminhar o cadastro.' : error.message }, allowedOrigin);
    }
});

server.listen(port, () => {
    console.log(`API de leads disponível na porta ${port} (modo ${process.env.RUBEUS_ENABLED === 'true' ? 'Rubeus' : 'armazenamento local'}).`);
});