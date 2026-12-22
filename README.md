# Object Index

A searchable React and TypeScript catalog with typed product loading, accessible detail dialogs and resilient retry states.

## Run locally

Requires Node.js 26 and npm.

```sh
npm ci
npm test
npm run build
npm run dev
```

The default catalog and illustrations are bundled locally. Set `VITE_PRODUCTS_URL` to an accessible JSON array matching `public/catalog.json`. Prices are integer US cents. The six illustrations correspond to fixture IDs 1 through 6.

The HTTP adapter returns unknown data to a validation boundary. The domain performs pure filtering and sorting. React manages search, empty states and native dialogs. Open a card by keyboard and press Escape to return focus. To check recovery, block the catalog request, reload the page, unblock the request and select Retry.

<!-- fluxo -->
## Fluxo da aplicação

Pesquise Orbit e abra o produto encontrado. O painel mostra a descrição dos fones e pode ser fechado para voltar à lista filtrada.

**1. Catálogo de seis produtos**

![Catálogo de seis produtos](docs/fluxo/1.png)

**2. Detalhe dos fones Orbit**

![Detalhe dos fones Orbit](docs/fluxo/2.png)
<!-- /fluxo -->
