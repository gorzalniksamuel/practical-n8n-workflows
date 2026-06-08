CREATE TABLE IF NOT EXISTS policy_chunks (
  doc_id text NOT NULL,
  source text NOT NULL,
  source_url text NOT NULL DEFAULT '',
  chunk_index integer NOT NULL,
  chunk_text text NOT NULL,
  indexed_at timestamptz NOT NULL DEFAULT now(),
  search_vector tsvector GENERATED ALWAYS AS (
    to_tsvector('english', coalesce(source, '') || ' ' || coalesce(chunk_text, ''))
  ) STORED,
  PRIMARY KEY (doc_id, chunk_index)
);

CREATE INDEX IF NOT EXISTS policy_chunks_search_idx
  ON policy_chunks USING gin (search_vector);

CREATE TABLE IF NOT EXISTS policy_question_log (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  asked_at timestamptz NOT NULL,
  question text NOT NULL,
  answer text NOT NULL,
  matched_sources jsonb NOT NULL DEFAULT '[]'::jsonb
);

CREATE INDEX IF NOT EXISTS policy_question_log_asked_at_idx
  ON policy_question_log (asked_at DESC);
