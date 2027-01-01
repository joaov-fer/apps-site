CREATE TABLE visitas (
  dia TEXT NOT NULL,
  acao TEXT NOT NULL,
  pagina TEXT NOT NULL,
  origem TEXT NOT NULL,
  pais TEXT NOT NULL,
  quantidade INTEGER NOT NULL,
  PRIMARY KEY (dia, acao, pagina, origem, pais)
) WITHOUT ROWID;
