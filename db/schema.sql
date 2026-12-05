PRAGMA foreign_keys = ON;

CREATE TABLE users (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  nickname      TEXT NOT NULL UNIQUE,
  email         TEXT NOT NULL UNIQUE,
  password_hash TEXT,
  steam_id      TEXT UNIQUE,
  role          TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user','moderator','admin')),
  avatar_color  TEXT NOT NULL DEFAULT '#6b7280',
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  CHECK (password_hash IS NOT NULL OR steam_id IS NOT NULL)
);

CREATE TABLE game_versions (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  version_code TEXT NOT NULL UNIQUE,
  title        TEXT NOT NULL,
  released_at  TEXT NOT NULL,
  summary      TEXT NOT NULL,
  source_url   TEXT
);

CREATE TABLE heroes (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  slug            TEXT NOT NULL UNIQUE,
  name_ru         TEXT NOT NULL,
  name_en         TEXT NOT NULL UNIQUE,
  role            TEXT NOT NULL,
  description     TEXT NOT NULL,
  lore            TEXT NOT NULL,
  image           TEXT NOT NULL,
  health          INTEGER NOT NULL CHECK (health > 0),
  game_version_id INTEGER NOT NULL REFERENCES game_versions(id) ON DELETE RESTRICT,
  verified_at     TEXT NOT NULL
);

CREATE TABLE abilities (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  hero_id     INTEGER NOT NULL REFERENCES heroes(id) ON DELETE CASCADE,
  slot        INTEGER NOT NULL CHECK (slot BETWEEN 1 AND 4),
  name_ru     TEXT NOT NULL,
  name_en     TEXT NOT NULL,
  image       TEXT NOT NULL,
  description TEXT,
  UNIQUE (hero_id, slot)
);

CREATE TABLE items (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  slug            TEXT NOT NULL UNIQUE,
  name_ru         TEXT NOT NULL,
  name_en         TEXT NOT NULL UNIQUE,
  category        TEXT NOT NULL CHECK (category IN ('weapon','vitality','spirit')),
  cost            INTEGER NOT NULL CHECK (cost IN (800,1600,3200,6400,9999)),
  description     TEXT NOT NULL,
  tier            INTEGER NOT NULL,
  image           TEXT NOT NULL,
  stats_json      TEXT NOT NULL,
  game_version_id INTEGER NOT NULL REFERENCES game_versions(id) ON DELETE RESTRICT,
  verified_at     TEXT NOT NULL
);

CREATE TABLE glossary_terms (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  slug       TEXT NOT NULL UNIQUE,
  term_ru    TEXT NOT NULL UNIQUE,
  term_en    TEXT NOT NULL,
  definition TEXT NOT NULL
);

CREATE TABLE update_changes (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  version_id  INTEGER NOT NULL REFERENCES game_versions(id) ON DELETE CASCADE,
  hero_id     INTEGER REFERENCES heroes(id) ON DELETE CASCADE,
  item_id     INTEGER REFERENCES items(id) ON DELETE CASCADE,
  change_type TEXT NOT NULL CHECK (change_type IN ('buff','nerf','change','new')),
  description TEXT NOT NULL,
  CHECK ((hero_id IS NOT NULL) + (item_id IS NOT NULL) = 1)
);

CREATE TABLE builds (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  hero_id         INTEGER NOT NULL REFERENCES heroes(id) ON DELETE CASCADE,
  game_version_id INTEGER NOT NULL REFERENCES game_versions(id) ON DELETE RESTRICT,
  author_id       INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title           TEXT NOT NULL,
  description     TEXT NOT NULL,
  ability_order   TEXT NOT NULL DEFAULT '',
  status          TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','outdated')),
  verified_at     TEXT NOT NULL,
  created_at      TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE build_items (
  build_id INTEGER NOT NULL REFERENCES builds(id) ON DELETE CASCADE,
  item_id  INTEGER NOT NULL REFERENCES items(id) ON DELETE RESTRICT,
  stage    TEXT NOT NULL CHECK (stage IN ('early','mid','late')),
  position INTEGER NOT NULL CHECK (position > 0),
  PRIMARY KEY (build_id, item_id),
  UNIQUE (build_id, position)
);

CREATE TABLE build_reviews (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  build_id   INTEGER NOT NULL REFERENCES builds(id) ON DELETE CASCADE,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  rating     INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  body       TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (build_id, user_id)
);

CREATE TABLE edits (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  author_id       INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  hero_id         INTEGER REFERENCES heroes(id) ON DELETE CASCADE,
  item_id         INTEGER REFERENCES items(id) ON DELETE CASCADE,
  term_id         INTEGER REFERENCES glossary_terms(id) ON DELETE CASCADE,
  old_text        TEXT NOT NULL,
  new_text        TEXT NOT NULL,
  status          TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
  moderator_id    INTEGER REFERENCES users(id) ON DELETE SET NULL,
  decision_reason TEXT,
  created_at      TEXT NOT NULL DEFAULT (datetime('now')),
  decided_at      TEXT,
  CHECK ((hero_id IS NOT NULL) + (item_id IS NOT NULL) + (term_id IS NOT NULL) = 1),
  CHECK (status = 'pending'
         OR (moderator_id IS NOT NULL AND decision_reason IS NOT NULL AND decided_at IS NOT NULL))
);

CREATE TABLE revisions (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  hero_id    INTEGER REFERENCES heroes(id) ON DELETE CASCADE,
  item_id    INTEGER REFERENCES items(id) ON DELETE CASCADE,
  term_id    INTEGER REFERENCES glossary_terms(id) ON DELETE CASCADE,
  body       TEXT NOT NULL,
  edit_id    INTEGER UNIQUE REFERENCES edits(id) ON DELETE SET NULL,
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  CHECK ((hero_id IS NOT NULL) + (item_id IS NOT NULL) + (term_id IS NOT NULL) = 1)
);

CREATE TABLE favorites (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id       INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  hero_id       INTEGER REFERENCES heroes(id) ON DELETE CASCADE,
  item_id       INTEGER REFERENCES items(id) ON DELETE CASCADE,
  is_subscribed INTEGER NOT NULL DEFAULT 0 CHECK (is_subscribed IN (0,1)),
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  CHECK ((hero_id IS NOT NULL) + (item_id IS NOT NULL) = 1),
  UNIQUE (user_id, hero_id),
  UNIQUE (user_id, item_id)
);

CREATE INDEX idx_changes_version ON update_changes(version_id);
CREATE INDEX idx_builds_hero     ON builds(hero_id);
CREATE INDEX idx_reviews_build   ON build_reviews(build_id);
CREATE INDEX idx_edits_status    ON edits(status);