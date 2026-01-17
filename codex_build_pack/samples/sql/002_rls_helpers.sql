-- RLS tenant context convention:
-- API/workers must run:  SET app.tenant_id = '<uuid>';
-- Then policies use:     current_setting('app.tenant_id', true)

CREATE OR REPLACE FUNCTION app_tenant_id()
RETURNS uuid
LANGUAGE sql
STABLE
AS $$
  SELECT NULLIF(current_setting('app.tenant_id', true), '')::uuid;
$$;
