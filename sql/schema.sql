-- GROKROUTER — Decision log
CREATE TABLE decisions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    task_hash TEXT,
    priority TEXT,
    chosen_route TEXT,
    cost_index NUMERIC,
    latency_ms INT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_decisions_time ON decisions(created_at DESC);
