CREATE TABLE todos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  due_day TEXT,
  due_time TEXT,
  priority TEXT NOT NULL DEFAULT 'normal',
  link_view TEXT NOT NULL DEFAULT '',
  link_id TEXT NOT NULL DEFAULT '',
  link_label TEXT NOT NULL DEFAULT '',
  done INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  done_at INTEGER
);
