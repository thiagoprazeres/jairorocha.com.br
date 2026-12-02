const pagina = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Site em manutenção | Jairo Rocha Imóveis</title>
  <style>
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f6f5f1; color: #242820; font: 1rem/1.6 system-ui, sans-serif; }
    main { box-sizing: border-box; width: min(100% - 2rem, 34rem); padding: clamp(1.5rem, 7vw, 3rem); background: #fff; border: 1px solid #dedfd7; border-radius: 1rem; }
    h1 { margin: .35rem 0 .75rem; font-size: clamp(1.75rem, 6vw, 2.5rem); line-height: 1.15; }
    p { margin: 0; }
    .marca { color: #456242; font-weight: 700; }
  </style>
</head>
<body>
  <main>
    <p class="marca">Jairo Rocha Imóveis</p>
    <h1>Site em manutenção</h1>
    <p>Estamos realizando manutenção no portal. Por favor, volte mais tarde.</p>
  </main>
</body>
</html>`;

export default function manutencao(request: Request): Response {
  return new Response(request.method === 'HEAD' ? null : pagina, {
    status: 503,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export const config = {
  path: '/*',
  excludedPath: ['/api/imoveis', '/api/imoveis/*', '/catalogo-versao.txt'],
};
