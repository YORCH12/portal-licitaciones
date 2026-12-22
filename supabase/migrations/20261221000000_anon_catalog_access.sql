-- anon no puede ejecutar private.is_admin(), y las politicas de catalogo que
-- tambien le aplicaban fallaban con "permission denied". Se separan: anon solo
-- ve lo publico, authenticated conserva la regla con excepcion de admin.
alter policy plans_select on public.plans to authenticated;
create policy plans_select_anon on public.plans for select to anon
  using (is_active);

alter policy courses_select on public.courses to authenticated;
create policy courses_select_anon on public.courses for select to anon
  using (status = 'published');

alter policy sections_select on public.course_sections to authenticated;
create policy sections_select_anon on public.course_sections for select to anon
  using (exists (
    select 1 from public.courses c
    where c.id = course_id and c.status = 'published'
  ));

alter policy lessons_select on public.lessons to authenticated;
create policy lessons_select_anon on public.lessons for select to anon
  using (status = 'published' and exists (
    select 1 from public.courses c
    where c.id = course_id and c.status = 'published'
  ));
