# Intermediário do AcoustID (Cloudflare Worker)

Guarda a chave do AcoustID fora do site. O navegador manda só a impressão digital da música; o Worker consulta o AcoustID com a chave secreta e devolve a resposta. Só aceita pedidos de tocador.officina404.com.br.

1. Crie uma conta grátis em https://dash.cloudflare.com/sign-up
2. Workers & Pages → Create → Create Worker → nome `tocador-acoustid` → Deploy
3. Edit code → apague tudo, cole `acoustid-worker.js` → Deploy
4. Settings → Variables and Secrets → Add → tipo **Secret**, nome `ACOUSTID_KEY`, valor = sua chave de aplicativo → Deploy
5. Copie o endereço do Worker (algo como `https://tocador-acoustid.SEU-USUARIO.workers.dev`) e coloque em `ACOUSTID_PROXY` no `index.html`.

O plano grátis aguenta 100 mil pedidos por dia.
