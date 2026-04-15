# Ecomm Microfrontend

A microfrontend e-commerce basic app built with Webpack Module Federation. It consists of 3 independent apps:

| App         | Port | Description                               |
| ----------- | ---- | ----------------------------------------- |
| `container` | 8080 | Host app that composes all microfrontends |
| `products`  | 8081 | Displays a list of products               |
| `cart`      | 8082 | Displays cart item count                  |

## Getting Started

Each app must be installed and started independently.

### Install dependencies

```bash
cd products && npm install
cd ../cart && npm install
cd ../container && npm install
```

### Start all apps

Open 3 separate terminals:

```bash
# Terminal 1
cd products && npm start

# Terminal 2
cd cart && npm start

# Terminal 3
cd container && npm start
```

Then open [http://localhost:8080](http://localhost:8080) in your browser.

> All 3 apps must be running before opening the container, otherwise Module Federation will fail to load the remotes.

## Project Structure

```
ecomm/
├── container/        # Host app (port 8080)
│   ├── src/
│   │   ├── index.js
│   │   └── bootstrap.js
│   └── webpack.config.js
├── products/         # Products microfrontend (port 8081)
│   ├── src/
│   │   ├── index.js
│   │   └── bootstrap.js
│   └── webpack.config.js
└── cart/             # Cart microfrontend (port 8082)
    ├── src/
    │   ├── index.js
    │   └── bootstrap.js
    └── webpack.config.js
```

## Tech Stack

- Webpack 5 Module Federation
- webpack-dev-server
- faker.js

## How Module Federation Works

- `products` and `cart` each expose a `mount` function via their `remoteEntry.js`
- `container` loads both remotes at runtime and calls `mount(el)` to render each microfrontend into a target DOM element
- Each app can run standalone (on its own port) or be composed inside the container

## Exposed Modules

| App        | Exposed As       | File                 |
| ---------- | ---------------- | -------------------- |
| `products` | `products/index` | `./src/bootstrap.js` |
| `cart`     | `cart/cartShow`  | `./src/bootstrap.js` |

## Shared Dependencies

- `faker` is shared between `products` and `cart` to avoid loading it twice

## Notes

- The `index.js` in each app uses a dynamic `import("./bootstrap")` to create an async boundary required by Module Federation
- The `bootstrap.js` in each app checks for a local dev DOM element so the app can run independently without the container

## Troubleshooting

- `fn is not a function` — One or more remote apps are not running. Make sure all 3 apps are started before opening the container.
- `Cannot read properties of undefined (reading 'call')` — Missing async boundary. Ensure `index.js` uses `import("./bootstrap")` instead of importing directly.
- `mount is not a function` — The exposed file does not export a `mount` function. Check `bootstrap.js` in the relevant app.
