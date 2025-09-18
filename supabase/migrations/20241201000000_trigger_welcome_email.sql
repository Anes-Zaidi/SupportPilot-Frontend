-- Create a function to handle new user signups
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  -- Call the Edge Function to send welcome email (with error handling)
  BEGIN
    PERFORM
      net.http_post(
        url := 'https://trcxsqptndycoibdpcot.supabase.co/functions/v1/send-welcome-email',
        headers := jsonb_build_object(
          'Content-Type', 'application/json',
          'Authorization', 'Bearer ' || current_setting('app.settings.service_role_key', true)
        ),
        body := jsonb_build_object(
          'user', jsonb_build_object(
            'id', NEW.id,
            'email', NEW.email,
            'user_metadata', NEW.raw_user_meta_data
          )
        )
      );
  EXCEPTION
    WHEN OTHERS THEN
      -- Log the error but don't fail the user creation
      RAISE WARNING 'Failed to send welcome email for user %: %', NEW.id, SQLERRM;
  END;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- OLD APPROACH - DISABLED
-- This trigger is now replaced by the profile-based approach in migration 20241201000002
-- DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
-- CREATE TRIGGER on_auth_user_created
--   AFTER INSERT ON auth.users
--   FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Alternative: If you want to trigger on your profile table instead
-- (uncomment the following if you prefer this approach)

-- CREATE OR REPLACE FUNCTION handle_new_profile()
-- RETURNS TRIGGER AS $$
-- BEGIN
--   -- Call the Edge Function to send welcome email
--   PERFORM
--     net.http_post(
--       url := 'https://trcxsqptndycoibdpcot.supabase.co/functions/v1/send-welcome-email',
--       headers := jsonb_build_object(
--         'Content-Type', 'application/json',
--         'Authorization', 'Bearer ' || current_setting('app.settings.service_role_key', true)
--       ),
--       body := jsonb_build_object(
--         'user', jsonb_build_object(
--           'id', NEW.id,
--           'email', NEW.email,
--           'name', NEW.name
--         )
--       )
--     );
--   
--   RETURN NEW;
-- END;
-- $$ LANGUAGE plpgsql SECURITY DEFINER;

-- DROP TRIGGER IF EXISTS on_profile_created ON public.profile;
-- CREATE TRIGGER on_profile_created
--   AFTER INSERT ON public.profile
--   FOR EACH ROW EXECUTE FUNCTION handle_new_profile();
