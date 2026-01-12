# Inventory Management Frontend

This project is a React-based frontend for an Inventory Management API. It allows users to manage products, warehouses, and stock movements through a user-friendly interface.

## Table of Contents

- [Installation](#installation)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Docker](#docker)
- [Contributing](#contributing)
- [License](#license)

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd inventory-fe
   ```

2. Install the dependencies:
   ```
   npm install
   ```

## Usage

To run the application in development mode, use the following command:
```
npm start
```
This will start the application on `http://localhost:3000`.

### Backend URL

This UI reads `REACT_APP_API_BASE_URL` from `.env`.

- Default in `.env` is `REACT_APP_API_BASE_URL=/api`
- In development, CRA proxies `/api/*` to `http://localhost:5230` via the `proxy` setting in `package.json`.

### Full URLs (what the browser actually calls)

This frontend uses `REACT_APP_API_BASE_URL` (defaults to `/`). That means:

- **Docker Compose / nginx (recommended):** the browser calls `http://localhost:3000//...` and nginx proxies to the API container.
- **CRA dev server:** the browser calls `http://localhost:3000/...` and `src/setupProxy.js` proxies to `REACT_APP_PROXY_TARGET` (defaults to `http://localhost:5230`).

### API Key

The backend uses an API key header (`X-Api-Key`).

- For local development, set `REACT_APP_API_KEY` in `.env`.
- For Docker (nginx), you can pass `API_KEY` at container runtime (recommended).

## API Endpoints

The frontend interacts with the following API endpoints:

- **Products**
  - `GET /products?page=1&pageSize=10`: List products (paginated). Returns `PageResponse<Product>`.
    - Example full URL (Docker Compose): `http://localhost:3000/products?page=1&pageSize=10`
    - Example full URL (direct API): `http://localhost:8080/products?page=1&pageSize=10`
  - `GET /products/{code}`: Get a product by code (if implemented by the backend).
  - `POST /products`: Create a new product.

- **Warehouses**
  - `GET /warehouses?page=1&pageSize=10`: List warehouses (paginated). Returns `PageResponse<Warehouse>`.
    - Example full URL (Docker Compose): `http://localhost:3000/api/warehouses?page=1&pageSize=10`
    - Example full URL (direct API): `http://localhost:8080/warehouses?page=1&pageSize=10`
  - `POST /warehouses`: Create a new warehouse.

- **Stock Management**
  - `POST /stock`: Add initial stock for a product in a warehouse.
  - `GET /stock?productCode={code}`: List stock levels for a specific product.
  - `GET /stock?warehouseCode={code}`: List stock levels for all products in a specific warehouse.

- **Orders (Stock Transfers)**
  - `POST /orders`: Create an order to transfer stock from one warehouse to another.

### Pagination Contracts

The backend pagination shape is:

- `PageRequest`: `page` (>= 1), `pageSize` (1..100)
- `PageResponse<T>`: `{ page, pageSize, total, items }`

The Products UI defaults to **10 per page** and uses `page`/`pageSize` query parameters.

## Docker

To build and run the application in a Docker container, use the following commands:

1. Build the Docker image:
   ```
   docker build -t inventory-fe .
   ```

2. Run the Docker container:
   ```
  docker run --rm -p 3000:80 --name inventory-fe inventory-fe
   ```

### Run Docker UI connected to your .NET backend

Your backend runs at `http://localhost:5230` when started via the `http` profile. If you run the backend in Docker, it commonly listens on port `8080` *inside the container* and you choose which host port to publish it on.

This frontend Docker image serves the React build via nginx and proxies `/api/*` to the backend using the `BACKEND_ORIGIN` environment variable.

- Default: `BACKEND_ORIGIN=http://host.docker.internal:5230`
- Override at runtime if needed.

1. Start your backend locally (or in Docker with port mapping—see below).
2. Build + run the UI:
  ```
  docker build -t inventory-fe .
  docker run --rm -p 3000:80 --name inventory-fe inventory-fe
  ```
3. Open `http://localhost:3000`.

If your backend is running **in Docker** with internal port `8080`, map it to `5230` on the host so the UI default continues to work:

```
docker run --rm -p 5230:8080 --name inventory-backend <your-backend-image>
```

If you *must* publish the backend to host port `8080`, start the UI container like this:

```
docker run --rm -p 3000:80 --name inventory-fe -e BACKEND_ORIGIN=http://host.docker.internal:8080 inventory-fe
```

To include the API key when running the UI container:

```
docker run --rm -p 3000:80 --name inventory-fe \
  -e BACKEND_ORIGIN=http://host.docker.internal:8080 \
  -e API_KEY=dev-api-key-change-me \
  inventory-fe
```

### Recommended: run backend + frontend together (Docker Compose)

If you see intermittent `502 Bad Gateway` from the UI, it usually means the backend container is stopped/exited (nginx can’t connect upstream). Running both with Compose on the same Docker network is the most reliable.

Prereq: your backend image exists locally as `scadtechnicalassessment-api`.

From this folder:

```
docker compose up -d
```

Then open:
- `http://localhost:3000` (UI)
- `http://localhost:8080` (API base; Swagger may be disabled depending on backend build/profile)

Compose file is in [inventory-fe/docker-compose.yml](inventory-fe/docker-compose.yml).

If your backend routes are **not** under `/api`, change `.env` (for example to `REACT_APP_API_BASE_URL=http://localhost:5230`) and rebuild the UI image.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.