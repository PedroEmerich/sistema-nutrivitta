# Nuvem com Google Planilhas (vários aparelhos ao mesmo tempo)

O site continua no GitHub Pages. A "nuvem" é uma planilha do Google com um Apps Script.
Tablet da mesa, cozinha, caixa e gestão — cada um num aparelho — veem os mesmos pedidos.

## 1. Criar a planilha e o script (uma vez, ~5 min)
1. Abra https://sheets.new (planilha nova). Dê um nome, ex.: **Nutrivitta - Nuvem**.
2. Menu **Extensões → Apps Script**.
3. Apague o código que aparece e cole **todo** o arquivo [`Codigo.gs`](Codigo.gs)
   (no GitHub, abra o arquivo → botão **Raw** → Ctrl+A, Ctrl+C).
4. Clique em 💾 **Salvar**.
5. No topo, escolha a função **instalar** e clique em **▶ Executar**.
   O Google pede autorização: **Revisar permissões → sua conta → Avançado → Acessar (não seguro) → Permitir**.
   (É o seu próprio script; o aviso aparece porque ele não é verificado pelo Google.)
6. **Implantar → Nova implantação** → engrenagem ⚙️ → **App da Web**:
   - Executar como: **Eu**
   - Quem pode acessar: **Qualquer pessoa**
   - **Implantar** → copie o **URL do app da Web** (termina em `/exec`).

## 2. Ligar o site na nuvem
Escolha um jeito:
- **Para todos (recomendado):** cole a URL em [`js/config.js`](../js/config.js):
  `window.NV_NUVEM = "https://script.google.com/macros/s/.../exec";` → commit → push.
- **Só em alguns aparelhos:** abra uma vez em cada aparelho
  `https://pedroemerich.github.io/sistema-nutrivitta/?nuvem=COLE_A_URL` (o aparelho guarda).
  Para desligar nesse aparelho: `?nuvem=off`.

Na página inicial aparece **🟢 Conectado na nuvem**.

## 3. No dia a dia
- A aba **estado** da planilha guarda os dados do sistema (não mexa).
- A aba **pedidos** mostra os últimos pedidos, só para olhar.
- Zerar a demonstração: **Gestão → Configurações → Restaurar demonstração**.
- Mudou o código (`js/logic.js`, `js/menu.js` ou `apps-script/backend.js`)?
  Rode `node tools/build-apps-script.js`, cole o novo `Codigo.gs` no Apps Script e faça
  **Implantar → Gerenciar implantações → ✏️ → Versão: Nova versão → Implantar** (a URL continua a mesma).

## Limites (bom para demonstração e restaurante pequeno)
- Pedido chega nas outras telas em ~2 a 5 segundos (as telas perguntam a cada 2 s).
- Conta Google grátis tem limites diários de uso do Apps Script; para um dia de demonstração sobra.
- Para produção com muito movimento, o caminho é Supabase (tempo real) ou um servidor próprio.
