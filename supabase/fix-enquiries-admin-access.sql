-- Allow the server-side admin dashboard to read and manage enquiry records.
grant select, update, delete on table public.enquiries to service_role;
