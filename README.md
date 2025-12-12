# qutrix-chart-data-app

A small NestJS service that provides chart data for the Qutrix project.

## Overview

This repository contains a NestJS API which serves and manages chart data. It includes a `chart-data` module with controller, service, DTOs and schema definitions.

## Features

- Simple REST endpoints to create, read, update, and delete chart data
- DTO validation and schema definitions under `src/chart-data`
- Unit and e2e tests scaffolded by the NestJS starter

## Project setup

Install dependencies:

```bash
npm install
```

Run the application (development):

```bash
npm run start:dev
```

Run the application (production):

```bash
npm run start:prod
```

Run tests:

```bash
# unit tests
npm run test

# e2e tests
npm run test:e2e

# coverage
npm run test:cov
```

## API

See `docs/api-routes.md` for documented routes and example requests.

## Development notes

- Source: `src/`
- Chart data module: `src/chart-data/`
- Controller: `src/chart-data/chart-data.controller.ts`
- Service: `src/chart-data/chart-data.service.ts`
- DTOs: `src/chart-data/dto/`

If you add or modify schemas or DTOs, update the tests in `test/` accordingly.

## Contributing

Open a PR with a clear description and tests for any new behavior.

