-- ============================================================
-- TRIGGER : Update workspace_usage when user's plan_id changes
-- ============================================================

DROP TRIGGER IF EXISTS trigger_update_workspace_usage_on_profile_plan_change ON public.profile;
DROP FUNCTION IF EXISTS update_workspace_usage_on_profile_plan_change();

CREATE OR REPLACE FUNCTION update_workspace_usage_on_profile_plan_change()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  IF OLD.plan_id IS DISTINCT FROM NEW.plan_id THEN
    UPDATE public.workspace_usage AS wu
    SET
      plan_id = NEW.plan_id,                                
      messages_limit = p.messages_limit,                    
      knowledge_base_size_limit = p.knowledge_base_size,    
      copilots_limit = p.copilots_limit                     
    FROM public.plans AS p
    WHERE wu.author_id = NEW.id          -- link user's workspace
      AND p.id = NEW.plan_id;     
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER trigger_update_workspace_usage_on_profile_plan_change
AFTER UPDATE OF plan_id ON public.profile
FOR EACH ROW
EXECUTE FUNCTION update_workspace_usage_on_profile_plan_change();
