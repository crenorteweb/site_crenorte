# Publicação de conteúdo pelo Node.js

O frontend consulta /conteudo-atual ou o endpoint configurado em NEXT_PUBLIC_SITE_CONTENT_URL, a cada 30 segundos. Preserva a última versão válida em falhas e os dados originais antes da primeira publicação. Arrays vazios removem o conteúdo correspondente. As imagens relativas são resolvidas usando a origem do endpoint.

A publicação agora é recebida pela API Node.js na VPS, sem arquivos PHP no site. Configurar no build:

NEXT_PUBLIC_SITE_CONTENT_URL=https://dev.site-api.crenorte.org.br/conteudo-atual

Banners respeitam ordem, período, ativo, link e imagem por dispositivo. Vídeos são separados entre YouTube e Instagram. Unidades exibem endereço, município e telefone, agrupadas por UF. Nenhuma credencial é enviada ao navegador.

Executar npm ci, npm run test:content e npm run build; publicar out/ na hospedagem do frontend. A VPS permite leitura CORS pelo domínio institucional. A publicação da API não modifica o DNS nem os arquivos do site externo.
