-- Apply this migration before deploying the updated homepage enquiry form.
alter table public.enquiries alter column email drop not null;
alter table public.enquiries add column if not exists consent_whatsapp boolean not null default false;
alter table public.enquiries add column if not exists age smallint;
alter table public.enquiries add column if not exists guardian_name text;
alter table public.enquiries add column if not exists guardian_phone text;
alter table public.enquiries add column if not exists guardian_consent boolean not null default false;

alter table public.enquiries drop constraint if exists enquiries_age_check;
alter table public.enquiries add constraint enquiries_age_check
  check (age is null or age between 1 and 100);
