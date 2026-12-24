import fs from 'node:fs';
const p = (m, en, raw) => fetch('https://hermanas-amiga.mashauriona.workers.dev/modelo', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ cod: process.env.COD, m, en, raw }) }).then(r => r.json()).catch(e => ({ err: String(e) }));
fs.mkdirSync('/tmp/voces', { recursive: true });
const T = '¡Muy bien! Pon tres cubos rojos y luego buscamos una flor.', G = 'Red flower! Very good!';
const pr = async (n, m, en, raw) => { for (let i = 0; i < 2; i++) { const x = await p(m, en, raw); console.log('VOCES', n, x.ms, x.err || (x.audio ? x.audio.length : JSON.stringify(x).slice(0, 200))); if (x.audio) fs.writeFileSync(`/tmp/voces/${n}.mp3`, Buffer.from(x.audio, 'base64')); } };
await pr('melo_es', '@cf/myshell-ai/melotts', { prompt: T, lang: 'es' }); await pr('melo_en', '@cf/myshell-ai/melotts', { prompt: G, lang: 'en' });
for (const s of ['celeste', 'estrella', 'aquila', 'diana', 'selena', 'carina']) await pr('aura_' + s, '@cf/deepgram/aura-2-es', { text: T, speaker: s }, true);
for (const s of ['luna', 'delia', 'cora']) await pr('auraen_' + s, '@cf/deepgram/aura-2-en', { text: G, speaker: s }, true);
const b = fs.readFileSync('/tmp/v.wav').toString('base64');
for (const [n, m, en, raw] of [['turbo', '@cf/openai/whisper-large-v3-turbo', { audio: b, language: 'es' }], ['turbo_vad', '@cf/openai/whisper-large-v3-turbo', { audio: b, language: 'es', vad_filter: true }], ['nova', '@cf/deepgram/nova-3', { b64: b, language: 'es' }, true], ['nova_multi', '@cf/deepgram/nova-3', { b64: b, language: 'multi' }, true]]) for (let i = 0; i < 3; i++) { const x = await p(m, { ...en }, raw); console.log('OIDO', n, x.ms, x.err || x.text || JSON.stringify(x.j?.results?.channels?.[0]?.alternatives?.[0]?.transcript ?? x).slice(0, 200)); }
