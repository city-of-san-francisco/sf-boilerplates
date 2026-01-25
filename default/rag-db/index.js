/**
 * ____topic____ RAG Database
 *
 * A modular database component for RAG applications.
 *
 * @module @____username____/____moduleName____
 */

import { RAGLoader, getLoader } from './loader.js';
import manifest from './manifest.json' with { type: 'json' };
import signature from './signature.json' with { type: 'json' };

export { RAGLoader, getLoader };
export { manifest, signature };

export const NAMESPACE = '____namespace____';
export const SCHEMA_VERSION = '2.0.0';

export function getRawUrl(path) {
  const baseUrl = 'https://raw.githubusercontent.com/____username____/____moduleName____/main';
  return `${baseUrl}/${path}`;
}

export const urls = {
  manifest: getRawUrl('manifest.json'),
  signature: getRawUrl('signature.json'),
  shardIndex: getRawUrl('shards/_index.json'),
  shard: (keyword) => getRawUrl(`shards/${keyword.toLowerCase().replace(/[^a-z0-9]/g, '')}.json`),
  chunk: (fileIndex) => getRawUrl(`chunks/${String(fileIndex).padStart(4, '0')}.json`)
};

export const routingKeywords = signature.routing?.primary_keywords || [];

export function shouldRoute(query) {
  const lowerQuery = query.toLowerCase();
  const allKeywords = [
    ...(signature.routing?.primary_keywords || []),
    ...(signature.routing?.secondary_keywords || [])
  ];

  return allKeywords.some(kw => lowerQuery.includes(kw));
}

export default {
  RAGLoader,
  getLoader,
  manifest,
  signature,
  urls,
  routingKeywords,
  shouldRoute,
  NAMESPACE,
  SCHEMA_VERSION
};
