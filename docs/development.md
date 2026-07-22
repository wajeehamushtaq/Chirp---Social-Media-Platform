# Developer Setup

## Requirements

- Node.js 20+
- pnpm 9+

## Install

pnpm install

## Build

pnpm build

## Run Tests

pnpm test

## Development

pnpm dev

## Database

Generate migrations:

pnpm db:generate

Apply migrations:

pnpm db:migrate

Seed database:

pnpm db:seed

## Before Pull Request

Run:

pnpm lint
pnpm typecheck
pnpm test
pnpm build