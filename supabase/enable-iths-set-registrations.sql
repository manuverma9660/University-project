-- Run in Supabase Dashboard > SQL Editor for an existing project.
-- Allows the enquiry API to store ITHS-SET registrations in public.enquiries.
begin;

alter table public.enquiries
  drop constraint if exists enquiries_form_type_check;

alter table public.enquiries
  add constraint enquiries_form_type_check
  check (form_type in ('contact', 'admissions', 'iths_set'));

commit;
