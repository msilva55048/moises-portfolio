# Portfólio de Moisés Moreira

Página única que apresenta meu trabalho em desenvolvimento de software: https://moises-portfolio-gamma.vercel.app

O destaque é a plataforma de agendamentos [Mirian Silva Nail Design](https://github.com/msilva55048/mirian-silva-nail-design), com robô de WhatsApp e assistente por voz.

## Tecnologias
React 19, TypeScript, Vinext (Vite) e CSS. Publicado na Vercel.

## Como rodar
```bash
npm install
npm run dev
```

## Pastas
- `app/page.tsx`: conteúdo da página
- `app/site-nav.tsx`: menu
- `public/telas`: telas do projeto, com nomes inventados

## Modo demonstração

`/demo/index.html?perfil=cliente` e `?perfil=adm` abrem as telas do sistema sem cadastro, com dados inventados que ficam só no navegador de quem visita. Nada é enviado ao banco real; WhatsApp, fotos, notificações e a Mirian IA são simulados ou ficam desligados.

Os arquivos de `public/demo/` são gerados a partir do código do site: `bash demo/build.sh /caminho/mirian-silva-nail-design/frontend`
