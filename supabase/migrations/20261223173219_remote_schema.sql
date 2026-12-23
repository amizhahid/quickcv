SET local check_function_bodies = off;

CREATE TABLE "public"."cvs" (
  "id"         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "user_id"    uuid                     NOT NULL,
  "slug"       text                     NOT NULL,
  "title"      text                     NOT NULL,
  "template"   text                     NOT NULL DEFAULT 'professional'::text,
  "accent"     text                     NOT NULL DEFAULT '#1e3a5f'::text,
  "data"       jsonb                    NOT NULL,
  "is_public"  boolean                  NOT NULL DEFAULT true,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at" timestamp with time zone NOT NULL DEFAULT now(),
  "views"      integer                  NOT NULL DEFAULT 0,
  CONSTRAINT "cvs_pkey" PRIMARY KEY (id),
  CONSTRAINT "cvs_slug_key" UNIQUE (slug)
);

ALTER TABLE "public"."cvs"
  ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.increment_cv_views (
  p_slug text
)
  RETURNS void
  LANGUAGE plpgsql
  SECURITY DEFINER
  SET search_path TO 'public'
  AS $function$
                                        begin
                                          update public.cvs
                                            set views = coalesce(views, 0) + 1
                                              where slug = p_slug and is_public;
                                              end;
                                              $function$;

CREATE OR REPLACE FUNCTION public.rls_auto_enable()
  RETURNS event_trigger
  LANGUAGE plpgsql
  SECURITY DEFINER
  SET search_path TO 'pg_catalog', 'pg_temp'
  AS $function$
DECLARE
  cmd record;
BEGIN
  FOR cmd IN
    SELECT *
    FROM pg_event_trigger_ddl_commands()
    WHERE command_tag IN ('CREATE TABLE', 'CREATE TABLE AS', 'SELECT INTO')
      AND object_type IN ('table','partitioned table')
  LOOP
     IF cmd.schema_name IS NOT NULL AND cmd.schema_name IN ('public') AND cmd.schema_name NOT IN ('pg_catalog','information_schema') AND cmd.schema_name NOT LIKE 'pg_toast%' AND cmd.schema_name NOT LIKE 'pg_temp%' THEN
      BEGIN
        EXECUTE format('alter table if exists %s enable row level security', cmd.object_identity);
        RAISE LOG 'rls_auto_enable: enabled RLS on %', cmd.object_identity;
      EXCEPTION
        WHEN OTHERS THEN
          RAISE LOG 'rls_auto_enable: failed to enable RLS on %', cmd.object_identity;
          RAISE;
      END;
     ELSE
        RAISE LOG 'rls_auto_enable: skip % (either system schema or not in enforced list: %.)', cmd.object_identity, cmd.schema_name;
     END IF;
  END LOOP;
END;
$function$;

ALTER TABLE "public"."cvs"
  ADD CONSTRAINT "cvs_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;

CREATE POLICY "cvs owner delete" ON "public"."cvs"
  FOR DELETE
  TO PUBLIC
  USING ((auth.uid() = user_id));

CREATE POLICY "cvs owner insert" ON "public"."cvs"
  FOR INSERT
  TO PUBLIC
  WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "cvs owner update" ON "public"."cvs"
  FOR UPDATE
  TO PUBLIC
  USING ((auth.uid() = user_id))
  WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "cvs read public or own" ON "public"."cvs"
  FOR SELECT
  TO PUBLIC
  USING ((is_public OR (auth.uid() = user_id)));

CREATE EVENT TRIGGER "ensure_rls"
  ON ddl_command_end
  WHEN TAG IN ('CREATE TABLE', 'CREATE TABLE AS', 'SELECT INTO')
  EXECUTE FUNCTION "public"."rls_auto_enable"();

GRANT EXECUTE ON FUNCTION "public"."increment_cv_views"(text) TO PUBLIC, "anon", "authenticated";

REVOKE ALL ON FUNCTION "public"."increment_cv_views"(text) FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."increment_cv_views"(text) TO "postgres";

GRANT EXECUTE ON FUNCTION "public"."increment_cv_views"(text) TO "service_role";

GRANT EXECUTE ON FUNCTION "public"."rls_auto_enable"() TO PUBLIC, "anon", "authenticated";

REVOKE ALL ON FUNCTION "public"."rls_auto_enable"() FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."rls_auto_enable"() TO "postgres";

GRANT EXECUTE ON FUNCTION "public"."rls_auto_enable"() TO "service_role";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."cvs" TO "anon", "authenticated";

REVOKE ALL ON TABLE "public"."cvs" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."cvs" TO "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."cvs" TO "service_role";

