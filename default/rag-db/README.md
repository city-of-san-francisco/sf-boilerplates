# ____topic____ RAG Database

____moduleDesc____

## Overview

This is a modular RAG (Retrieval-Augmented Generation) database component designed for lazy loading in browser and mobile applications.

## Architecture

| Tier | Method | Use Case |
|------|--------|----------|
| **Tier 1** | Keyword shards (TF-IDF) | Browser/Mobile - no ML required |
| **Tier 2** | Vector embeddings | Server-side semantic search |

## Installation

```bash
npm install @____username____/____moduleName____
```

## Usage

### Lazy Loading

```javascript
import { RAGLoader } from '@____username____/____moduleName____';

const loader = new RAGLoader();

// Natural language query
const results = await loader.query('your search query here');

// Keyword search with full content
const detailed = await loader.search(['keyword1', 'keyword2'], {
  loadContent: true,
  limit: 5
});
```

### Direct Import

```javascript
import { manifest, signature, urls } from '@____username____/____moduleName____';
import { shouldRoute } from '@____username____/____moduleName____';

if (shouldRoute('your query')) {
  // Use this database
}
```

## Data Pipeline

To populate this database:

1. **Ingest data** from data.sfgov.org using SODA API
2. **Transform** rows into chunks with proper format
3. **Build shards** using TF-IDF keyword extraction
4. **Optional**: Build embeddings with nvidia/llama-embed-nemotron-8b

## Related

- [housing-sample-db](https://github.com/city-of-san-francisco/housing-sample-db) - Example implementation
- [sf-boilerplates](https://github.com/city-of-san-francisco/sf-boilerplates) - Project templates

## License

SF License
