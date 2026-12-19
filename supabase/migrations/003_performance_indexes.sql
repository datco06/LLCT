-- Support the organizer dashboard's filtered, newest-first data queries.
create index if not exists sessions_contest_started_idx
  on public.sessions (contest_id, started_at desc);

create index if not exists results_contest_ended_idx
  on public.results (contest_id, ended_at desc);

create index if not exists violation_logs_contest_time_idx
  on public.violation_logs (contest_id, server_time desc);

create index if not exists candidates_created_student_idx
  on public.candidates (created_at, student_id);
