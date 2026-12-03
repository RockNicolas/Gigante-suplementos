# Gigante-suplementos

Front-end da loja virtual da **Gigante Suplementos** (Fortaleza). É uma demonstração para aprovação: dá para navegar, filtrar, abrir produtos, montar o carrinho e percorrer o checkout, mas **nada é vendido, enviado ou cobrado**. Não há back-end nem painel administrativo.

## Como rodar

Precisa do Node.js 20.9 ou mais novo.

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

Outros comandos:

```bash
npm run build   # gera a versão de produção
npm run start   # serve a versão gerada
npm run lint
```

## Páginas

| Endereço | Conteúdo |
| --- | --- |
| `/` | Home: banner, objetivos, mais vendidos, combo, roupas fitness, ofertas, categorias, marcas, avaliações e loja física |
| `/loja` | Catálogo com busca, filtros e ordenação. Os filtros ficam na URL, ex.: `/loja?cat=Creatina` |
| `/produto/[id]` | Galeria, sabores, quantidade, cálculo de frete e abas de informação |
| `/checkout` | Dados, entrega e pagamento |
| `/checkout/confirmado` | Confirmação com pedido fictício |

## Estrutura

```
src/
  app/          páginas e estilos globais
  components/   layout, home, loja, produto, checkout e peças de interface
  context/      carrinho
  data/         products.ts (catálogo) e store.ts (dados e textos da loja)
  lib/          preços, filtros, máscaras e armazenamento no navegador
public/img/     fotos dos produtos, do Instagram e das roupas (gfit/)
```

Preços, produtos, contatos e textos são editados em `src/data/products.ts` e `src/data/store.ts`.

Feito com Next.js (App Router), React, TypeScript e Tailwind CSS.

## O que é só visual

Os pontos de integração estão marcados no código com `// TODO: integrar`.

- **Pedido e pagamento:** o pedido é fictício; o QR Code Pix é um desenho e não pode ser pago; os campos de cartão não enviam nada.
- **Carrinho:** fica salvo só no navegador de quem acessa.
- **Frete e CEP:** só diferencia CEP de Fortaleza dos demais; não consulta nenhum serviço.
- **Cupom, favoritos, "Minha conta" e páginas institucionais:** sem funcionamento.
- **Catálogo e estoque:** são listas fixas no código.

## A confirmar com a loja antes de publicar

- Nomes, preços, sabores e disponibilidade dos produtos.
- Textos de exemplo da página de produto, marcados na tela com `[CONFIRMAR]`.
- Chamada "Até 18% OFF" do banner: o maior desconto calculado pelo catálogo é de 22% (coqueteleira) e, entre os suplementos, 13% (glutamina).
- Data de encerramento das ofertas (hoje configurada como 31/12/2026).
- Desconto de 10% no combo, 5% no Pix e parcelamento em 3x.
- Prazos de entrega e de retirada.
- Números de WhatsApp, endereço, horários e números de avaliações do Google.
- Seção de roupas: autorização de imagem das pessoas nas fotos (vieram do Instagram @usegigantefit), nomes dos looks e qual WhatsApp atende roupas. Para a versão final, vale trocar pelas fotos originais, em maior resolução.

O site está configurado para **não aparecer em buscadores** (`robots: noindex` em `src/app/layout.tsx`). Remova isso quando for publicar a versão final.
