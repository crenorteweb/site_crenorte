export type SiteContent = {
  id: string;
  revisao: number;
  imagens: { nome: string; mime: string; url: string }[];
  banners: { desktop: string; mobile: string; ordem: number; ativo: boolean; link: string; inicio: string; fim: string }[];
  videos: { titulo: string; url: string }[];
  unidades: { nome: string; endereco: string; municipio: string; uf: string; telefone: string }[];
};

const record = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const text = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0;
const https = (v: unknown): v is string => {
  try { return text(v) && new URL(v).protocol === 'https:'; } catch { return false; }
};
const list = (v: unknown): v is unknown[] => Array.isArray(v) && v.length <= 100;

// Publicações inválidas nunca substituem o conteúdo já exibido.
export function parseSiteContent(value: unknown): SiteContent | null {
  if (!record(value) || !text(value.id) || !/^[a-f0-9-]{36}$/i.test(value.id) || !Number.isSafeInteger(value.revisao) || Number(value.revisao) < 1) return null;
  const { imagens, banners, videos, unidades } = value;
  if (!list(imagens) || !list(banners) || !list(videos) || !list(unidades)) return null;
  const prefix = `/conteudo/${value.id}/`;
  if (!imagens.every(i => record(i) && text(i.nome) && /^[a-zA-Z0-9_-]+\.(png|jpg)$/.test(i.nome) && ['image/png', 'image/jpeg'].includes(String(i.mime)) && i.url === prefix + i.nome)) return null;
  const names = new Set(imagens.map(i => (i as Record<string, unknown>).nome));
  if (!banners.every(b => record(b) && names.has(b.desktop) && names.has(b.mobile) && Number.isSafeInteger(b.ordem) && Number(b.ordem) >= 0 && typeof b.ativo === 'boolean' && https(b.link) && text(b.inicio) && text(b.fim) && Number.isFinite(Date.parse(b.inicio)) && Date.parse(b.fim) > Date.parse(b.inicio))) return null;
  if (!videos.every(v => record(v) && text(v.titulo) && https(v.url) && ['youtube.com','www.youtube.com','youtu.be','instagram.com','www.instagram.com'].includes(new URL(v.url).hostname))) return null;
  if (!unidades.every(u => record(u) && ['nome','endereco','municipio','telefone'].every(k => text(u[k])) && typeof u.uf === 'string' && /^(AC|AL|AP|AM|BA|CE|DF|ES|GO|MA|MT|MS|MG|PA|PB|PR|PE|PI|RJ|RN|RS|RO|RR|SC|SP|SE|TO)$/.test(u.uf.toUpperCase()))) return null;
  return value as SiteContent;
}

export function activeBanners(content: SiteContent, now: number) {
  const images = new Map(content.imagens.map(i => [i.nome, i.url]));
  return content.banners.filter(b => b.ativo && Date.parse(b.inicio) <= now && now < Date.parse(b.fim))
    .sort((a, b) => a.ordem - b.ordem)
    .map(b => ({ image: images.get(b.desktop)!, imageMobile: images.get(b.mobile)!, title: 'Crenorte', link: b.link }));
}

export function youtubeId(url: string): string | null {
  try {
    const u = new URL(url);
    if (!['youtube.com','www.youtube.com','youtu.be'].includes(u.hostname)) return null;
    const id = u.hostname === 'youtu.be' ? u.pathname.slice(1) : u.searchParams.get('v') ?? u.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1];
    return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
  } catch { return null; }
}
