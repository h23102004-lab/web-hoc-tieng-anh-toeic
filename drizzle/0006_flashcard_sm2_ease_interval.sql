ALTER TABLE flashcard_state ADD COLUMN ease REAL NOT NULL DEFAULT 2.5;
--> statement-breakpoint
ALTER TABLE flashcard_state ADD COLUMN interval_days INTEGER NOT NULL DEFAULT 1;
