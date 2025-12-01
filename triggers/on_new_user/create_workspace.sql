-- Fix the trigger by recreating the function
-- This will replace the old cached version

-- Drop the existing function first
DROP FUNCTION IF EXISTS auto_create_business_for_profile() cascade;

-- TODO Change business to workspace 
CREATE OR REPLACE FUNCTION auto_create_business_for_profile()
RETURNS TRIGGER AS $$
DECLARE
    business_name TEXT;
BEGIN
    -- Validate that we have a profile ID (for UUID type, only check for NULL)
    IF NEW.id IS NULL THEN
        RAISE EXCEPTION 'Profile ID cannot be null';
    END IF;
    
    -- Determine business name from profile
    business_name := CASE 
    WHEN COALESCE(TRIM(NEW.name), '') != '' THEN TRIM(NEW.name) || '''s workspace'
    ELSE 'My Business'
    END;

    
    -- Insert the new business record (6 columns = 6 values)
    INSERT INTO public.business (
        author_id,
        name,
        created_at,
        plan_id
    ) VALUES (
        NEW.id,                    -- 1: Link to the profile
        business_name,             -- 2: Use profile name or default
        COALESCE(NEW.created_at, NOW()), -- 6: Use profile creation time or current time
        NEW.plan_id
    );
    
    -- Log the business creation (optional)
    RAISE NOTICE 'Created business "%" for profile "%"', business_name, NEW.id;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Drop existing trigger if it exists
DROP TRIGGER IF EXISTS trigger_auto_create_business ON public.profile;

-- Create the trigger
CREATE TRIGGER trigger_auto_create_business
    AFTER INSERT ON public.profile
    FOR EACH ROW
    EXECUTE FUNCTION auto_create_business_for_profile();
