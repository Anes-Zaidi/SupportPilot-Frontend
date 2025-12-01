-- ============================================================
-- TRIGGER : Create profile automatically after user signup
-- ============================================================

-- Create profile creation function
CREATE OR REPLACE FUNCTION public.handle_new_user_profile()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth
AS $$
DECLARE
  default_plan_id INTEGER;
BEGIN
  SELECT id INTO default_plan_id FROM public.plans ORDER BY id LIMIT 1;
  IF default_plan_id IS NULL THEN
    RAISE EXCEPTION 'No plans found. Please seed public.plans first.';
  END IF;

  INSERT INTO public.profile (id, email, name, avatar, plan_id, beta_access_granted, requested_beta_access)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'avatar_url',
    default_plan_id,
    false,
    false
  )
  ON CONFLICT (id) DO NOTHING;
  EXCEPTION
    WHEN OTHERS THEN
      RAISE NOTICE '❌ Failed to insert profile for user %: %', NEW.id, SQLERRM;
      -- Optional: you could log this into a separate table instead of stopping execution

  RETURN NEW;
END;
$$;

-- Attach trigger to auth.users
CREATE OR replace TRIGGER on_auth_user_created_profile
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.handle_new_user_profile();
