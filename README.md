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
