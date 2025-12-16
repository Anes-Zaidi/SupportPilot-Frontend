-- ============================================================
-- TRIGGERS : Keep workspace_usage in sync with plan changes
-- 1) When a workspace's plan_id changes (workspace_usage table)
-- 2) When a plan record itself is updated (plans table)
-- ============================================================

-- Clean up old objects
DROP TRIGGER IF EXISTS trigger_update_workspace_usage_on_plan_id_change ON public.workspace_usage;
DROP FUNCTION IF EXISTS update_workspace_usage_on_plan_id_change();
DROP TRIGGER IF EXISTS trigger_update_workspace_usage_on_plan_update ON public.plans;
DROP FUNCTION IF EXISTS update_workspace_usage_on_plan_update();

-- Helper to apply plan fields to workspace_usage
CREATE OR REPLACE FUNCTION apply_plan_to_workspace_usage(target_plan_id INT)
RETURNS void
LANGUAGE plpgsql
AS $$
BEGIN
  UPDATE public.workspace_usage AS wu
  SET
    plan_id = p.id,
    plan_name = p.name,
    messages_limit = p.messages_limit,
    knowledge_base_size_limit = p.knowledge_base_size,
    copilots_limit = p.copilots_limit,
    actions_limit = p.actions_limit
  FROM public.plans AS p
  WHERE p.id = target_plan_id
    AND wu.plan_id = p.id;  -- update all workspaces on this plan
END;
$$;

-- Trigger: when workspace_usage.plan_id changes
CREATE OR REPLACE FUNCTION update_workspace_usage_on_plan_id_change()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
  plan_record RECORD;
BEGIN
  IF OLD.plan_id IS DISTINCT FROM NEW.plan_id THEN
    -- fetch limits from the new plan
    SELECT 
      messages_limit,
      knowledge_base_size,
      copilots_limit,
      actions_limit,
      name
    INTO plan_record
    FROM public.plans
    WHERE id = NEW.plan_id;
    
    -- update the current row with new plan limits
    IF plan_record IS NOT NULL THEN
      NEW.plan_name := plan_record.name;
      NEW.messages_limit := plan_record.messages_limit;
      NEW.knowledge_base_size_limit := plan_record.knowledge_base_size;
      NEW.copilots_limit := plan_record.copilots_limit;
      NEW.actions_limit := plan_record.actions_limit;
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER trigger_update_workspace_usage_on_plan_id_change
BEFORE UPDATE OF plan_id ON public.workspace_usage
FOR EACH ROW
EXECUTE FUNCTION update_workspace_usage_on_plan_id_change();

-- Trigger: when a plan's limits change, propagate to all workspaces on that plan
CREATE OR REPLACE FUNCTION update_workspace_usage_on_plan_update()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  -- Only run when plan attributes that affect limits change
  IF TG_OP = 'UPDATE' THEN
    IF NEW.messages_limit IS DISTINCT FROM OLD.messages_limit
       OR NEW.knowledge_base_size IS DISTINCT FROM OLD.knowledge_base_size
       OR NEW.copilots_limit IS DISTINCT FROM OLD.copilots_limit
       OR NEW.actions_limit IS DISTINCT FROM OLD.actions_limit
       OR NEW.name IS DISTINCT FROM OLD.name THEN
         PERFORM apply_plan_to_workspace_usage(NEW.id);
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER trigger_update_workspace_usage_on_plan_update
AFTER UPDATE ON public.plans
FOR EACH ROW
EXECUTE FUNCTION update_workspace_usage_on_plan_update();
