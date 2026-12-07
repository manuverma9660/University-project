-- Allow applications to select the new Vaishali and Hazaribagh partner campuses.
alter table public.applications
  drop constraint if exists applications_campus_check;

alter table public.applications
  add constraint applications_campus_check
  check (campus in ('bhopal', 'shimla', 'hoshiarpur', 'mohali', 'cvru', 'aisect'));
