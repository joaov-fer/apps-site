CREATE TABLE licencas (
  chave TEXT PRIMARY KEY,
  produto TEXT NOT NULL,
  pedido TEXT NOT NULL UNIQUE,
  sessao TEXT NOT NULL UNIQUE,
  pagamento TEXT NOT NULL,
  email TEXT,
  criada_em TEXT NOT NULL,
  revogada_em TEXT
);

CREATE INDEX licencas_por_pagamento ON licencas (pagamento);

CREATE TABLE ativacoes (
  chave TEXT NOT NULL REFERENCES licencas (chave),
  dispositivo TEXT NOT NULL,
  criada_em TEXT NOT NULL,
  removida_em TEXT,
  PRIMARY KEY (chave, dispositivo)
);
