import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseSiteContent, activeBanners, youtubeId } from '../lib/site-content.ts';

const id = 'f0685acd-2631-40ad-b52c-b2ff96108c66';
const snapshot = () => ({
  id, revisao: 1,
  imagens: [{ nome: 'banner.png', mime: 'image/png', url: `/conteudo/${id}/banner.png` }],
  banners: [{ desktop: 'banner.png', mobile: 'banner.png', ordem: 0, ativo: true,
    link: 'https://crenorte.com.br', inicio: '2026-01-01T00:00:00Z', fim: '2027-01-01T00:00:00Z' }],
  videos: [{ titulo: 'Podcast', url: 'https://www.youtube.com/watch?v=sAQuE_ew9vs' }],
  unidades: [{ nome: 'Unidade', endereco: 'Rua', municipio: 'Belém', uf: 'PA', telefone: '123' }],
});

test('aceita snapshot completo e respeita agendamento, ordem e dispositivo dos banners', () => {
  const value = snapshot();
  value.banners.push({ ...value.banners[0], ordem: 1, link: 'https://crenorte.com.br/segunda' });
  value.banners.reverse();
  const content = parseSiteContent(value);
  assert.ok(content);
  const banners = activeBanners(content, Date.parse('2026-01-01T00:00:00Z'));
  assert.equal(banners.length, 2);
  assert.equal(banners[0].link, 'https://crenorte.com.br');
  assert.equal(banners[0].imageMobile, `/conteudo/${id}/banner.png`);
  assert.equal(activeBanners(content, Date.parse('2027-01-01T00:00:00Z')).length, 0);
  value.banners.forEach(b => { b.ativo = false; });
  assert.equal(activeBanners(content, Date.parse('2026-06-01')).length, 0);
});

test('rejeita respostas HTML, snapshots parciais, caminhos e links inseguros', () => {
  for (const invalid of ['<!doctype html>', {}, { ...snapshot(), unidades: undefined },
    { ...snapshot(), imagens: [{ nome: '../x.png', mime: 'image/png', url: '//outro.test/x.png' }] },
    { ...snapshot(), banners: [{ ...snapshot().banners[0], link: 'javascript:alert(1)' }] },
    { ...snapshot(), banners: [{ ...snapshot().banners[0], desktop: 'ausente.png' }] },
    { ...snapshot(), videos: [{ titulo: 'Falso', url: 'https://youtube.com.outro.test/watch?v=sAQuE_ew9vs' }] },
    { ...snapshot(), unidades: [{ ...snapshot().unidades[0], uf: 'XX' }] }]) {
    assert.equal(parseSiteContent(invalid), null);
  }
});

test('listas vazias são publicação válida e URLs YouTube viram embeds de ID validado', () => {
  assert.ok(parseSiteContent({ ...snapshot(), banners: [], imagens: [], videos: [], unidades: [] }));
  for (const url of ['https://youtu.be/sAQuE_ew9vs', 'https://www.youtube.com/watch?v=sAQuE_ew9vs',
    'https://youtube.com/shorts/sAQuE_ew9vs', 'https://youtube.com/embed/sAQuE_ew9vs']) {
    assert.equal(youtubeId(url), 'sAQuE_ew9vs');
  }
  assert.equal(youtubeId('https://instagram.com/reel/123'), null);
  assert.equal(youtubeId('https://youtube.com/watch?v=invalid'), null);
});
