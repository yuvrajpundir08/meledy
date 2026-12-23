-- One row per student per lesson. Changing your mind updates the row.
create table if not exists lesson_feedback (
  visitor_id     uuid        not null, -- random id kept in the student's browser, not tied to a name
  video_id       text        not null, -- YouTube video id
  useful         boolean     not null,
  topic          text        not null, -- what they searched for
  rank           smallint    not null, -- where Meledy placed the lesson, 1 = top
  score          smallint    not null, -- Meledy score at the time, 0-100
  positive_share real,                 -- share of positive comments, null if comments were off
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  primary key (visitor_id, video_id)
);
