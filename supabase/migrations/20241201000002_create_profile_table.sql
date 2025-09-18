-- The public.profile table already exists, so we don't need to create it
-- Just ensure it has the right structure for our needs
-- The existing table has: id, avatar, beta_access_granted, created_at, email, name, requested_beta_access, updated_at

-- Enable Row Level Security
ALTER TABLE public.profile ENABLE ROW LEVEL SECURITY;

-- Create policies for the profile table
CREATE POLICY "Users can view their own profile" ON public.profile
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON public.profile
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile" ON public.profile
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Create function to handle new user profile creation
CREATE OR REPLACE FUNCTION public.handle_new_user_profile()
RETURNS TRIGGER AS $$
BEGIN
  -- Insert new profile for the user with comprehensive error handling
  BEGIN
    INSERT INTO public.profile (id, email, name, avatar, beta_access_granted, requested_beta_access)
    VALUES (
      NEW.id,
      NEW.email,
      COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
      NEW.raw_user_meta_data->>'avatar_url',
      false,
      false
    );
  EXCEPTION
    WHEN OTHERS THEN
      -- Log the error but don't fail the user creation
      RAISE WARNING 'Failed to create profile for user %: %', NEW.id, SQLERRM;
      -- Continue with user creation even if profile creation fails
  END;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger on auth.users table to create profile
DROP TRIGGER IF EXISTS on_auth_user_created_profile ON auth.users;
CREATE TRIGGER on_auth_user_created_profile
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user_profile();

-- Create function to send welcome email when profile is created
CREATE OR REPLACE FUNCTION public.handle_new_profile_welcome_email()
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
            'user_metadata', jsonb_build_object(
              'full_name', NEW.name,
              'avatar_url', NEW.avatar
            )
          )
        )
      );
  EXCEPTION
    WHEN OTHERS THEN
      -- Log the error but don't fail the profile creation
      RAISE WARNING 'Failed to send welcome email for profile %: %', NEW.id, SQLERRM;
  END;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger on public.profile table to send welcome email
DROP TRIGGER IF EXISTS on_profile_created_welcome_email ON public.profile;
CREATE TRIGGER on_profile_created_welcome_email
  AFTER INSERT ON public.profile
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_profile_welcome_email();

-- Create updated_at trigger for profile table
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profile_updated_at
  BEFORE UPDATE ON public.profile
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
