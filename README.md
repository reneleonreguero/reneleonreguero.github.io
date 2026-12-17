# Site Pessoal & Currículo — René León (`reneleon.com.br`)

Site estático minimalista (HTML, CSS e JavaScript puros — zero dependências de build) desenvolvido para hospedagem gratuita no **GitHub Pages** com domínio próprio.

## Arquivos do projeto

- `index.html` — Estrutura completa do portfólio, currículo e projetos em desenvolvimento.
- `styles.css` — Estilização orientada a listas nos modos **Editorial** (corporativo clássico) e **Terminal** (monocromático/Bloomberg), além de folha de estilo dedicada para impressão/PDF (`@media print`).
- `script.js` — Alternância de idioma (**PT / EN**), alternância de tema, filtro de projetos, detalhes expansíveis, cópia de e-mail e atalhos de teclado (`T`, `L`, `P`).
- `biografia_rene_leon.md` — Biografia consolidada pronta para LinkedIn, propostas e currículo formal.

## Como publicar no GitHub Pages

1. Crie um repositório público no GitHub (ex.: `reneleon.github.io` ou `site-rene-leon`).
2. Na pasta `/home/jamesbond/Documentos/Curriculo`, inicialize o Git e suba os arquivos do site (você pode manter os `.md` de rascunho no `.gitignore` se não quiser expô-los no repositório público):
   ```bash
   git init
   git add index.html styles.css script.js assets/ README.md
   git commit -m "Publica site pessoal e curriculo"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
   git push -u origin main
   ```
3. No GitHub, acesse **Settings → Pages**:
   - Em **Source**, selecione **Deploy from a branch** → branch `main` → pasta `/ (root)` → **Save**.

## Como conectar o domínio próprio (`reneleon.com.br`)

1. No GitHub, em **Settings → Pages → Custom domain**, informe `reneleon.com.br` e clique em **Save** (isso cria automaticamente o arquivo `CNAME` no repositório).
2. No painel DNS do seu registrador (ex.: Registro.br / Cloudflare), adicione os registros **A** apontando para os IPs oficiais do GitHub Pages:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
   - Opcional (`www`): registro **CNAME** de `www` apontando para `SEU_USUARIO.github.io`.
3. Aguarde a propagação DNS e marque **Enforce HTTPS** nas configurações do GitHub Pages.

## Personalizações rápidas antes de publicar

- No arquivo `index.html`, substitua os links de placeholder `https://github.com/` e `https://www.linkedin.com/` pelas suas URLs reais.
- Quando quiser adicionar seu cargo exato na Neon ou o nome oficial do curso/instituição da graduação, basta editar diretamente a seção `#trajetoria` em `index.html` (e a chave correspondente em `script.js` para a versão em inglês).
