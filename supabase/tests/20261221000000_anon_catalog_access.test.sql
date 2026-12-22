begin;

select plan(4);

set local role anon;

select lives_ok('select * from public.plans', 'anon can read plans');
select lives_ok('select * from public.courses', 'anon can read courses');
select lives_ok(
  'select * from public.course_sections',
  'anon can read course sections'
);
select lives_ok('select * from public.lessons', 'anon can read lessons');

select * from finish();

rollback;
