-- THIS Trigger to automatically create copilot_analytics and business_details 
-- when a new copilot_config is inserted

-- Drop existing trigger if it exists (to avoid conflicts)
DROP TRIGGER IF EXISTS trigger_create_copilot_related_records ON copilot_config;

-- Drop existing function if it exists (to avoid conflicts)
DROP FUNCTION IF EXISTS create_copilot_related_records();

-- Function to handle the trigger logic
CREATE OR REPLACE FUNCTION create_copilot_related_records()
RETURNS TRIGGER AS $$
BEGIN
    -- Insert into copilot_analytics table
    INSERT INTO copilot_analytics (copilot_id, messages_number, business_id)
    VALUES (NEW.id, 0, NEW.business_id);
    
    -- Insert into business_details table
    INSERT INTO business_details (
        business_id,
        copilot_id,
        name,
        identity,
        domain,
        email,
        address,
        faq
    )
    VALUES (
        NEW.business_id,
        NEW.id,
        NEW.name,
        NULL, -- identity - can be set later
        NULL, -- domain - can be set later  
        NULL, -- email - can be set later
        NULL, -- address - can be set later
        NULL  -- faq - can be set later
    );
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create the trigger
CREATE TRIGGER trigger_create_copilot_related_records
    AFTER INSERT ON copilot_config
    FOR EACH ROW
    EXECUTE FUNCTION create_copilot_related_records();

-- Optional: Add comments for documentation
COMMENT ON FUNCTION create_copilot_related_records() IS 'Automatically creates copilot_analytics and business_details records when a new copilot_config is inserted';
COMMENT ON TRIGGER trigger_create_copilot_related_records ON copilot_config IS 'Trigger that fires after inserting a new copilot_config to create related analytics and business details records';
