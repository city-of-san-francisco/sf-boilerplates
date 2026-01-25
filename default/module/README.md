<p align="center" width="100%">
  <img height="250" src="https://github.com/city-of-san-francisco/.github/blob/main/assets/logo.svg" />
</p>

<p align="center" width="100%">
   <a href="https://github.com/city-of-san-francisco/license"><img height="20" src="https://img.shields.io/badge/license-SF-blue.svg"/></a>
</p>

# ____moduleName____

____moduleDesc____

This is a pgpm module that seeds RAG embeddings into the `____collectionName____` collection.

## Prerequisites

This module requires the RAG schema from `@sf-bot/rag-core`. Before deploying, install the required schemas:

```sh
# Install pgpm dependencies (installs rag-core schema)
pgpm install
```

## Developing

This module was generated with `pgpm init` using the [sf-boilerplates](https://github.com/city-of-san-francisco/sf-boilerplates) templates. For a complete guide on creating and testing database modules, see [Creating Your First Module](https://constructive.io/learn/modular-postgres/creating-first-module).

```sh
# Install npm dependencies
pnpm install

# Install pgpm dependencies (rag-core schema)
pgpm install

# Run tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Deploy to a database
pgpm deploy --database your_db --createdb --yes
```

## Module Structure

This module includes:

- `deploy/data/seed_collection.sql` - Seeds the `____collectionName____` collection with example documents and chunks
- `revert/data/seed_collection.sql` - Removes the seeded data
- `verify/data/seed_collection.sql` - Verifies the collection exists
- `____moduleName____.control` - PostgreSQL extension control file (requires rag-core)
- `pgpm.plan` - Migration plan

## Disclaimer

AS DESCRIBED IN THE LICENSES, THE SOFTWARE IS PROVIDED "AS IS", AT YOUR OWN RISK, AND WITHOUT WARRANTIES OF ANY KIND.

No developer or entity involved in creating this software will be liable for any claims or damages whatsoever associated with your use, inability to use, or your interaction with other users of the code, including any direct, indirect, incidental, special, exemplary, punitive or consequential damages, or loss of profits, cryptocurrencies, tokens, or anything else of value.
