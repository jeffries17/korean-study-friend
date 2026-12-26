-- Course tables. Additive only: existing cards, concepts and logs are untouched.

CREATE TABLE IF NOT EXISTS word_practice (
  user_id         text   NOT NULL,
  word_id         text   NOT NULL,
  stage           integer NOT NULL DEFAULT 0,
  due_date        bigint NOT NULL,
  first_practiced bigint NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, word_id)
);

CREATE TABLE IF NOT EXISTS study_log (
  user_id text    NOT NULL,
  date    text    NOT NULL,
  kind    text    NOT NULL,
  count   integer NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, date, kind)
);
