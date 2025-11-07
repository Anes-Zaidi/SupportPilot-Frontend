-- ============================================================
-- TRIGGER : Create workspace_usage automatically
-- ============================================================

DROP TRIGGER IF EXISTS trigger_create_workspace_usage ON public.profile;
DROP FUNCTION IF EXISTS create_workspace_usage();


CREATE OR REPLACE FUNCTION create_workspace_usage()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO public.workspace_usage (
    id, plan_id, messages, messages_limit, copilots_number, copilots_limit,
    knowledge_base_size, knowledge_base_size_limit, channels, plan_expiration
  )
  SELECT
    NEW.id,
    NEW.plan_id,
    0,
    p.messages_limit,
    0,
    p.copilots_limit,
    0,
    p.knowledge_base_size,
    p.channels,
    CURRENT_DATE + INTERVAL '1 month'
  FROM public.plans p
  WHERE p.id = NEW.plan_id;

  RETURN NEW;
END;
$$;

CREATE TRIGGER trigger_create_workspace_usage_on_profile_insert
AFTER INSERT ON public.business -- TODO: Change this to from business to  workspace 
FOR EACH ROW
EXECUTE FUNCTION create_workspace_usage();
