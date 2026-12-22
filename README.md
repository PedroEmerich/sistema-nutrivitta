# Sistema Nutrivitta — protótipo

Sistema de pedidos por **tablet na mesa** para o restaurante Nutrivitta (Mogi das Cruzes).
O cardápio completo (comidas, sucos, drinks e vinhos) veio dos PDFs do restaurante.

## ▶ Apresentação (sem instalar nada)

**https://pedroemerich.github.io/sistema-nutrivitta/demo.html**

As 4 telas aparecem juntas e conversam entre si. Pedido feito no tablet aparece na cozinha e no caixa na hora.
- **🧭 Roteiro:** 7 passos guiados. Cada passo tem um botão que faz a ação sozinho.
- **👥 Clientes simulados:** mesas chegam, pedem, pedem sobremesa, chamam garçom, pedem conta.
- **🧑‍🍳 Equipe simulada:** cozinha começa e termina pratos, garçom entrega, caixa fecha contas.
- **⤢** amplia uma tela. **↗** abre a tela sozinha em outra aba. **↺ Recomeçar** volta ao início.

Funciona em notebook, tablet ou celular. Os dados ficam no próprio navegador.

## Telas

| Tela | Endereço | Para quem |
|---|---|---|
| Início | `/` | escolhe a tela |
| Tablet da mesa | `/mesa.html?mesa=5` | cliente: cardápio com foto, pedido, chamar garçom, pedir conta |
| Cozinha | `/cozinha.html` | cozinha e bar juntos: foto do prato, número grande, botão 🔊 que **fala o pedido** |
| Caixa / Balcão | `/caixa.html` | mapa das mesas, chamados, prontos p/ levar, fechar conta, pedido no balcão |
| Gestão | `/gestao.html` | dono: faturamento, mais vendidos, tempo de cozinha, cardápio, preços, fotos |

### Cozinha com voz (para quem não lê)
- Ao abrir, toque no botão verde grande para **ligar o som**.
- Pedido novo chega → toca campainha e a voz lê: *"Pedido para Mesa 5. Dois, Salmão Grelhado. Molho de espinafre. Atenção! Sem cebola."*
- Botão azul 🔊 em cada pedido lê de novo. Tocar em um prato lê só aquele prato.
- Uma lista só, do pedido mais antigo para o mais novo. Um botão só: ✅ **PRONTO**. Tocou, o pedido sai da tela.
- 🕘 **Histórico** mostra os pedidos já feitos hoje (dá para ouvir de novo ou voltar um pedido para a tela).
- Borda do cartão: laranja = atenção (12 min), vermelho = atrasado (20 min).
- A voz usa a voz em português do próprio aparelho (Chrome/Android funcionam bem).

## Como rodar

Precisa só do [Node.js](https://nodejs.org) (sem instalar pacotes).

```bash
npm start          # ou: node server.js
```

O terminal mostra o endereço na rede (ex.: `http://192.168.0.10:3000`).
Tablets, TV da cozinha e caixa precisam estar no **mesmo Wi‑Fi** e abrir esse endereço.
Os dados ficam em `data/db.json`.

**Sem servidor?** Os arquivos do site ficam na raiz, então funciona direto no GitHub Pages
(Settings → Pages → *Deploy from a branch* → `main` / `(root)`).
Aí o sistema entra em *modo demonstração*: funciona entre abas do mesmo navegador
(bom para apresentar num notebook só).

## Fotos dos pratos
Por enquanto cada prato aparece com um desenho (emoji). Em **Gestão → Cardápio**,
toque na foto do item e envie uma foto real — ela aparece na hora no tablet e na cozinha.

## Para virar produto (próximos passos)
- Login/PIN para caixa e gestão; travar o tablet em modo quiosque.
- Banco de dados de verdade e backup na nuvem.
- Emissão de NFC-e e integração com maquininha/Pix.
- Impressora térmica na cozinha/bar.


## ☁️ Vários aparelhos pela internet (Google Planilhas)

Sem servidor: o site fica no GitHub Pages e os dados numa planilha do Google com Apps Script.
Passo a passo em [`apps-script/COMO-INSTALAR.md`](apps-script/COMO-INSTALAR.md). Depois é só colar a URL em `js/config.js`.
