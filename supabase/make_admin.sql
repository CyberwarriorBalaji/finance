-- Replace 'your-admin-email@gmail.com' with your actual email after signing up in the app
insert into public.profiles (id, email, role)
select id, email, 'admin'
from auth.users
where email = 'your-admin-email@gmail.com'
on conflict (id) do update set role = 'admin';
