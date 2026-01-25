-- Revert data/seed_collection from pg

BEGIN;

-- Delete chunks for documents in this collection
DELETE FROM rag.chunk
WHERE document_id IN (
  SELECT d.id FROM rag.document d
  JOIN rag.collection c ON c.id = d.collection_id
  WHERE c.name = '____collectionName____'
);

-- Delete documents in this collection
DELETE FROM rag.document
WHERE collection_id IN (
  SELECT id FROM rag.collection WHERE name = '____collectionName____'
);

-- Delete collection_model links
DELETE FROM rag.collection_model
WHERE collection_id IN (
  SELECT id FROM rag.collection WHERE name = '____collectionName____'
);

-- Delete the collection
DELETE FROM rag.collection WHERE name = '____collectionName____';

COMMIT;
