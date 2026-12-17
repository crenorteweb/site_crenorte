"use client";

import { createContext, useContext, useEffect, useState } from 'react';
import { parseSiteContent, type SiteContent } from '@/lib/site-content';

const ContentContext = createContext<{ content: SiteContent | null; now: number }>({ content: null, now: 0 });
export const useSiteContent = () => useContext(ContentContext);

export function SiteContentProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<{ content: SiteContent | null; now: number }>({ content: null, now: 0 });
  useEffect(() => {
    const controller = new AbortController();
    let disposed = false;
    async function refresh() {
      try {
        const endpoint = process.env.NEXT_PUBLIC_SITE_CONTENT_URL || '/conteudo-atual';
        const response = await fetch(endpoint, { cache: 'no-store', signal: AbortSignal.any([controller.signal, AbortSignal.timeout(10000)]) });
        if (!response.ok) return;
        const content = parseSiteContent(await response.json());
        if (content) content.imagens = content.imagens.map(image => ({ ...image, url: new URL(image.url, new URL(endpoint, window.location.href)).href }));
        if (content && !disposed) setState(previous => ({
          content: !previous.content || content.revisao >= previous.content.revisao ? content : previous.content,
          now: Date.now(),
        }));
      } catch { /* Preserva a última versão válida durante indisponibilidade. */ }
    }
    void refresh();
    const poll = setInterval(() => { void refresh(); }, 30000);
    const clock = setInterval(() => setState(previous => ({ ...previous, now: Date.now() })), 1000);
    return () => { disposed = true; controller.abort(); clearInterval(poll); clearInterval(clock); };
  }, []);
  return <ContentContext.Provider value={state}>{children}</ContentContext.Provider>;
}
