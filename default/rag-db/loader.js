/**
 * ____topic____ RAG Database - Lazy Loader
 *
 * Enables fractional loading of RAG database shards from GitHub raw URLs.
 * Designed for browser/mobile clients that need minimal bandwidth.
 *
 * @example
 * ```js
 * import { RAGLoader } from '@____username____/____moduleName____/loader';
 *
 * const loader = new RAGLoader();
 * const results = await loader.search(['keyword1', 'keyword2']);
 * ```
 */

const DEFAULT_BASE_URL = 'https://raw.githubusercontent.com/____username____/____moduleName____/main';

/**
 * Lazy loader for RAG database
 */
export class RAGLoader {
  constructor(options = {}) {
    this.baseUrl = options.baseUrl || DEFAULT_BASE_URL;
    this.cache = new Map();
    this.cacheTimeout = options.cacheTimeout || 15 * 60 * 1000; // 15 minutes
    this.manifest = null;
    this.shardIndex = null;
  }

  /**
   * Fetch with caching
   */
  async fetchWithCache(url) {
    const cached = this.cache.get(url);
    if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
      return cached.data;
    }

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch ${url}: ${response.status}`);
    }

    const data = await response.json();
    this.cache.set(url, { data, timestamp: Date.now() });
    return data;
  }

  /**
   * Load the manifest
   */
  async loadManifest() {
    if (this.manifest) return this.manifest;
    this.manifest = await this.fetchWithCache(`${this.baseUrl}/manifest.json`);
    return this.manifest;
  }

  /**
   * Load the shard index
   */
  async loadShardIndex() {
    if (this.shardIndex) return this.shardIndex;
    this.shardIndex = await this.fetchWithCache(`${this.baseUrl}/shards/_index.json`);
    return this.shardIndex;
  }

  /**
   * Load a keyword shard
   */
  async loadShard(keyword) {
    const safeKeyword = keyword.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (safeKeyword.length < 3) return null;

    try {
      return await this.fetchWithCache(`${this.baseUrl}/shards/${safeKeyword}.json`);
    } catch (e) {
      return null;
    }
  }

  /**
   * Load multiple shards in parallel
   */
  async loadShards(keywords) {
    const promises = keywords.map(kw => this.loadShard(kw));
    const results = await Promise.all(promises);
    return results.filter(Boolean);
  }

  /**
   * Load a chunk file
   */
  async loadChunkFile(chunkFile) {
    return await this.fetchWithCache(`${this.baseUrl}/chunks/${chunkFile}`);
  }

  /**
   * Load a specific chunk by ID
   */
  async loadChunk(chunkId, contentUrl) {
    const [filePath] = contentUrl.split('#');
    const fileName = filePath.replace('chunks/', '');

    const chunkFile = await this.loadChunkFile(fileName);
    return chunkFile.chunks?.[chunkId] || null;
  }

  /**
   * Search for chunks matching keywords (Tier 1 - keyword search)
   */
  async search(keywords, options = {}) {
    const { limit = 10, loadContent = false } = options;

    const shards = await this.loadShards(keywords);

    if (shards.length === 0) {
      return [];
    }

    const chunkScores = new Map();
    const chunkData = new Map();

    for (const shard of shards) {
      for (const chunk of shard.chunks || []) {
        const existing = chunkScores.get(chunk.id) || 0;
        chunkScores.set(chunk.id, existing + chunk.score);

        if (!chunkData.has(chunk.id) || chunk.score > (chunkData.get(chunk.id).score || 0)) {
          chunkData.set(chunk.id, chunk);
        }
      }
    }

    const ranked = Array.from(chunkScores.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([id, score]) => ({
        id,
        score,
        ...chunkData.get(id)
      }));

    if (loadContent) {
      await Promise.all(ranked.map(async (result) => {
        if (result.content_url) {
          const fullChunk = await this.loadChunk(result.id, result.content_url);
          if (fullChunk) {
            result.content = fullChunk.content;
            result.metadata = fullChunk.metadata;
            result.keywords = fullChunk.keywords;
          }
        }
      }));
    }

    return ranked;
  }

  /**
   * Tokenize a query string into keywords
   */
  tokenize(query) {
    const stopWords = new Set([
      'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
      'of', 'with', 'by', 'from', 'as', 'is', 'was', 'are', 'were', 'be',
      'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could',
      'should', 'may', 'might', 'must', 'can', 'this', 'that', 'these',
      'those', 'it', 'its', 'they', 'them', 'their', 'we', 'us', 'our',
      'you', 'your', 'my', 'what', 'how', 'when', 'where', 'why', 'who'
    ]);

    return query
      .toLowerCase()
      .split(/\W+/)
      .filter(word => word.length >= 3 && !stopWords.has(word));
  }

  /**
   * Search using a natural language query
   */
  async query(query, options = {}) {
    const keywords = this.tokenize(query);
    return this.search(keywords, options);
  }

  /**
   * Get database statistics
   */
  async getStats() {
    const manifest = await this.loadManifest();
    const shardIndex = await this.loadShardIndex();

    return {
      totalChunks: manifest.stats?.total_chunks || 0,
      totalShards: shardIndex.total_shards || 0,
      lastSync: manifest.sync?.last_sync || null,
      topic: manifest.topic || {},
      embeddings: manifest.embeddings || {}
    };
  }

  /**
   * Clear the cache
   */
  clearCache() {
    this.cache.clear();
    this.manifest = null;
    this.shardIndex = null;
  }
}

let defaultLoader = null;

export function getLoader(options = {}) {
  if (!defaultLoader) {
    defaultLoader = new RAGLoader(options);
  }
  return defaultLoader;
}

export default RAGLoader;
